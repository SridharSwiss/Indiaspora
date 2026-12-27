"use client";

import Link from "next/link";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUp, Loader2, LogOut, Mic, ShieldCheck, Square, ThumbsDown, ThumbsUp, X } from "lucide-react";
import { useTr } from "@/lib/i18n/client";
import { rich } from "@/lib/i18n/rich";
import { BOT, MAX_QUESTION } from "@/lib/chat/bot";
import BotMark from "./BotMark";
import { useVoice } from "./useVoice";

type LinkT = { path: string; href: string; title: string };
type Outcome = "hello" | "answered" | "offtopic" | "notfound" | "error" | "rate_limited" | "stopped";
type Message = { key: string; id?: string | null; role: "user" | "assistant"; content: string; links: LinkT[]; outcome?: Outcome | null; rating?: number | null; hello?: boolean; busy?: "searching" | "writing" };

let n = 0;
const key = () => `m${++n}`;

// **bold**, "- " lists and paragraphs; everything else is shown as plain text
function Text({ text }: { text: string }) {
  const bold = (s: string) => s.split(/(\*\*[^*]+\*\*)/).map((p, i) => (/^\*\*[^*]+\*\*$/.test(p) ? <strong key={i}>{p.slice(2, -2)}</strong> : <Fragment key={i}>{p.replace(/\*\*/g, "")}</Fragment>));
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = () => { if (list.length) { const l = list; out.push(<ul key={out.length}>{l.map((x, i) => <li key={i}>{bold(x)}</li>)}</ul>); list = []; } };
  for (const line of text.split("\n")) {
    const li = line.match(/^\s*(?:[-•*]|\d+[.)])\s+(.*)$/);
    if (li) { list.push(li[1]); continue; }
    flush();
    if (line.trim()) out.push(<p key={out.length}>{bold(line.replace(/^#+\s*/, ""))}</p>);
  }
  flush();
  return <>{out}</>;
}

export default function ChatPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { tr, href, locale } = useTr();
  const pathname = usePathname();
  const [state, setState] = useState<"loading" | "form" | "chat">("loading");
  const [name, setName] = useState(""), [email, setEmail] = useState(""), [consent, setConsent] = useState(false), [company, setCompany] = useState("");
  const [error, setError] = useState<{ field: string; text: string } | null>(null);
  const [starting, setStarting] = useState(false);
  const [msgs, setMsgs] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const panel = useRef<HTMLDivElement>(null), log = useRef<HTMLDivElement>(null), box = useRef<HTMLTextAreaElement>(null), nameBox = useRef<HTMLInputElement>(null);
  const abort = useRef<AbortController | null>(null), stick = useRef(true);
  const path = useMemo(() => pathname.replace(new RegExp(`^/${locale}(?=/|$)`), "") || "/", [pathname, locale]);

  useEffect(() => {
    let off = false;
    fetch("/api/chat").then((r) => r.json()).then((d) => {
      if (off) return;
      if (d.session) { setName(d.session.name); setMsgs((d.messages ?? []).map((m: Omit<Message, "key">) => ({ ...m, key: key() }))); setState("chat"); }
      else { if (d.prefill) { setName(d.prefill.name); setEmail(d.prefill.email); } setState("form"); }
    }).catch(() => { if (!off) setState("form"); });
    return () => { off = true; abort.current?.abort(); };
  }, []);

  useEffect(() => { if (open) (state === "chat" ? box.current : state === "form" ? nameBox.current : panel.current)?.focus({ preventScroll: true }); }, [open, state]);
  useEffect(() => { const l = log.current; if (l && stick.current) l.scrollTop = l.scrollHeight; }, [msgs, open, state]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { e.stopPropagation(); onClose(); return; }
    if (e.key !== "Tab" || !panel.current) return;
    const f = [...panel.current.querySelectorAll<HTMLElement>("button:not(:disabled),a[href],input:not([tabindex='-1']),textarea")].filter((x) => x.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  };

  const begin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setError({ field: "name", text: tr("Please enter your name.") });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) return setError({ field: "email", text: tr("Please enter a valid email address.") });
    if (!consent) return setError({ field: "consent", text: tr("Please tick the box to start the chat.") });
    setError(null); setStarting(true);
    try {
      const r = await fetch("/api/chat", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, consent, company, locale, path }) });
      if (!r.ok) throw new Error();
      setMsgs([]); setState("chat");
    } catch { setError({ field: "form", text: tr("The chat could not be started. Please try again in a moment.") }); }
    setStarting(false);
  };

  const ask = useCallback(async (text: string) => {
    const q = text.trim();
    if (q.length < 2 || busy) return;
    const k = key();
    const set = (f: (m: Message) => Message) => setMsgs((all) => all.map((m) => (m.key === k ? f(m) : m)));
    stick.current = true;
    setDraft(""); setBusy(true);
    if (box.current) box.current.style.height = "";
    setMsgs((all) => [...all, { key: key(), role: "user", content: q, links: [] }, { key: k, role: "assistant", content: "", links: [], busy: "searching" }]);
    const ctl = new AbortController(); abort.current = ctl;
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: q, locale, path }), signal: ctl.signal });
      if (r.status === 401) { setMsgs([]); setState("form"); setDraft(q); setBusy(false); return; }
      if (!r.ok || !r.body) { set((m) => ({ ...m, busy: undefined, outcome: r.status === 429 ? "rate_limited" : "error" })); setBusy(false); return; }
      const reader = r.body.getReader(), dec = new TextDecoder();
      let rest = "", ended = false;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        rest += dec.decode(value, { stream: true });
        const lines = rest.split("\n"); rest = lines.pop() ?? "";
        for (const l of lines) {
          if (!l) continue;
          const d = JSON.parse(l);
          if (d.s === "hello") set((m) => ({ ...m, hello: true, busy: "writing" }));
          else if (d.s) set((m) => ({ ...m, busy: d.s }));
          if (d.links && !d.outcome) set((m) => ({ ...m, links: d.links }));
          if (d.t) set((m) => ({ ...m, busy: undefined, content: m.content + d.t }));
          if (d.outcome) { ended = true; set((m) => ({ ...m, busy: undefined, outcome: d.outcome, links: d.links ?? [], id: d.id })); }
        }
      }
      if (!ended) set((m) => ({ ...m, busy: undefined, outcome: m.content ? "stopped" : "error" }));
    } catch {
      set((m) => ({ ...m, busy: undefined, outcome: ctl.signal.aborted ? "stopped" : m.content ? "stopped" : "error" }));
    }
    setBusy(false);
    if (window.matchMedia("(pointer: fine)").matches) box.current?.focus();
  }, [busy, locale, path, tr]);

  // Voice: the text appears while speaking and is sent after a pause; "Stop listening" leaves it in the box for changes
  const before = useRef("");
  const voice = useVoice(locale, (t) => setDraft(`${before.current}${t}`.slice(0, MAX_QUESTION)), (t) => ask(`${before.current}${t}`.slice(0, MAX_QUESTION)));
  const [voiceInfo, setVoiceInfo] = useState(false);
  const { cancel: cancelVoice } = voice;
  useEffect(() => { const b = box.current; if (b && voice.listening) { b.style.height = "auto"; b.style.height = `${Math.min(b.scrollHeight, 120)}px`; b.scrollTop = b.scrollHeight; } }, [draft, voice.listening]);
  useEffect(() => { if (!open) cancelVoice(); }, [open, cancelVoice]);
  const speak = () => {
    try { localStorage.setItem("indiaspora_voice_ok", "1"); } catch {}
    setVoiceInfo(false); before.current = draft.trim() ? `${draft.trim()} ` : ""; voice.start();
  };
  const mic = () => {
    if (voice.listening) { voice.stop(); box.current?.focus(); return; }
    let known = false;
    try { known = !!localStorage.getItem("indiaspora_voice_ok"); } catch {}
    if (known) speak(); else setVoiceInfo((v) => !v);
  };
  const voiceNote = voice.error === "blocked" ? tr("Microphone access is blocked. Allow it in your browser settings to speak your question.")
    : voice.error === "silent" ? tr("I did not hear anything. Please try again.")
    : voice.error ? tr("Voice input is not available right now. Please type your question.") : null;

  const end = async () => {
    abort.current?.abort(); voice.cancel();
    await fetch("/api/chat", { method: "DELETE" }).catch(() => {});
    setMsgs([]); setConsent(false); setDraft(""); setState("form");
  };
  const rate = (m: Message, rating: number) => {
    setMsgs((all) => all.map((x) => (x.key === m.key ? { ...x, rating } : x)));
    fetch("/api/chat/rate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: m.id, rating }) }).catch(() => {});
  };

  const s = path.split("/")[1];
  const ideas = s === "food" ? [tr("Where can I buy Indian groceries in Zurich?"), tr("Which Indian restaurants are in Geneva?"), tr("Which Swiss products replace Indian ingredients?")]
    : s === "events" || s === "culture" ? [tr("Which Indian events are coming up?"), tr("When is Diwali celebrated in Switzerland?"), tr("How do I submit an event?")]
    : s === "community" || s === "panchang" ? [tr("Which Hindu temples are near Zurich?"), tr("Where do I find the Hanuman Chalisa?"), tr("Which Indian associations can I join?")]
    : s === "living" || s === "business" || s === "guides" ? [tr("How do I renew my Indian passport in Switzerland?"), tr("How does Swiss health insurance work?"), tr("Can my parents visit me from India?")]
    : [tr("Which Indian events are coming up?"), tr("How do I renew my Indian passport in Switzerland?"), tr("Where can I buy Indian groceries in Zurich?"), tr("I have just arrived in Switzerland. Where do I start?")];
  const note = (m: Message) =>
    m.outcome === "answered" && !m.content ? tr("I can find events, shops, restaurants, temples, guides and prayers on Indiaspora, explain them briefly and take you to the page. What are you looking for?")
    : m.outcome === "offtopic" ? m.content ? null : tr("I can only help with what is on Indiaspora: life in Switzerland, events, food, community, culture and travel. What would you like to find?")
    : m.outcome === "notfound" ? m.content ? null : tr("I could not find that on Indiaspora. These pages come closest, or you can ask the community through Seek Advice.")
    : m.outcome === "rate_limited" ? tr("You have asked many questions in a short time. Please try again in an hour.")
    : m.outcome === "error" && m.links.length ? tr("These pages on Indiaspora fit your question best.")
    : m.outcome === "error" ? tr("I could not write an answer just now. Please try again in a moment.")
    : m.outcome === "stopped" && !m.content ? tr("Stopped.") : null;
  const last = msgs[msgs.length - 1];

  return (
    <div ref={panel} className="cb-panel" role="dialog" aria-modal="true" aria-label={tr("Chat with {bot}", { bot: BOT })} hidden={!open} tabIndex={-1} onKeyDown={onKey}>
      <header className="cb-head">
        <span className="cb-mark"><BotMark size={46} /></span>
        <div className="cb-id"><h2>{BOT}</h2><p>{tr("Your bridge between India and Switzerland")}</p></div>
        {state === "chat" && <button type="button" className="cb-icon" onClick={end} aria-label={tr("End chat")} title={tr("End chat")}><LogOut size={18} aria-hidden /></button>}
        <button type="button" className="cb-icon" onClick={onClose} aria-label={tr("Close chat")} title={tr("Close chat")}><X size={20} aria-hidden /></button>
      </header>

      {state === "loading" && <div className="cb-wait"><Loader2 className="cb-spin" size={24} aria-label={tr("Loading")} /></div>}

      {state === "form" && (
        <form className="cb-form" onSubmit={begin} noValidate>
          <h3>{tr("Namaste! What are you looking for?")}</h3>
          <p>{tr("I answer questions about everything on Indiaspora and take you straight to the right page, in your language. Tell me who you are and we can start.")}</p>
          <label htmlFor="cb-name">{tr("Your name")}</label>
          <input ref={nameBox} id="cb-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={80} aria-invalid={error?.field === "name"} aria-describedby={error ? "cb-err" : undefined} />
          <label htmlFor="cb-email">{tr("Your email")}</label>
          <input id="cb-email" type="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" maxLength={160} aria-invalid={error?.field === "email"} aria-describedby={error ? "cb-err" : undefined} />
          <input className="cb-hp" tabIndex={-1} autoComplete="off" aria-hidden value={company} onChange={(e) => setCompany(e.target.value)} name="company" />
          <label className="cb-check" htmlFor="cb-ok">
            <input id="cb-ok" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-invalid={error?.field === "consent"} />
            <span>{rich(tr("I agree that Indiaspora stores my name, email and this chat, and that an AI service in the USA (NVIDIA) processes my questions, without my name or email. <link>Privacy policy</link>"), { link: (c) => <Link href={href("/privacy#assistant")} onClick={onClose}>{c}</Link> })}</span>
          </label>
          {error && <p id="cb-err" className="cb-err" role="alert">{error.text}</p>}
          <button type="submit" className="cb-start" disabled={starting}>{starting ? <Loader2 className="cb-spin" size={18} aria-hidden /> : null}{tr("Start chatting")}</button>
          <p className="cb-safe"><ShieldCheck size={15} aria-hidden /> {tr("No newsletter, no sharing for advertising.")}</p>
        </form>
      )}

      {state === "chat" && (
        <>
          <div ref={log} className="cb-log" role="log" aria-live="polite" aria-busy={busy} onScroll={(e) => { const l = e.currentTarget; stick.current = l.scrollHeight - l.scrollTop - l.clientHeight < 60; }}>
            <div className="cb-msg cb-bot"><p>{tr("Namaste {name}! Ask me anything about Indiaspora and I will show you the page.", { name: name.trim().split(" ")[0] })}</p></div>
            {!msgs.length && <div className="cb-ideas">{ideas.map((i) => <button key={i} type="button" onClick={() => ask(i)}>{i}</button>)}</div>}
            {msgs.map((m) => m.role === "user" ? <div key={m.key} className="cb-msg cb-me"><p>{m.content}</p></div> : (
              <div key={m.key} className="cb-turn">
                <div className="cb-msg cb-bot">
                  {m.busy ? <p className="cb-busy"><span className="cb-dots" aria-hidden><i /><i /><i /></span>{m.busy === "searching" ? tr("Searching Indiaspora…") : tr("Writing the answer…")}</p> : m.content ? <Text text={m.content} /> : null}
                  {note(m) && <p>{note(m)}</p>}
                </div>
                {(m.links.length > 0 || m.outcome === "notfound") && (
                  <ul className="cb-links" aria-label={tr("Pages on Indiaspora")}>
                    {[...m.links, ...(m.outcome === "notfound" ? [{ path: "/advice", href: href("/advice"), title: tr("Seek Advice") }] : [])].map((l) => (
                      <li key={l.path}><Link href={l.href} onClick={() => { if (window.innerWidth < 640) onClose(); }}><span>{l.title}</span><ArrowRight size={17} aria-hidden /></Link></li>
                    ))}
                  </ul>
                )}
                {m.id && m.outcome === "answered" && m.content && (
                  <div className="cb-rate">
                    <button type="button" aria-pressed={m.rating === 1} aria-label={tr("Helpful")} title={tr("Helpful")} onClick={() => rate(m, 1)}><ThumbsUp size={15} aria-hidden /></button>
                    <button type="button" aria-pressed={m.rating === -1} aria-label={tr("Not helpful")} title={tr("Not helpful")} onClick={() => rate(m, -1)}><ThumbsDown size={15} aria-hidden /></button>
                  </div>
                )}
              </div>
            ))}
            {(last?.outcome === "offtopic" || last?.hello) && !busy && <div className="cb-ideas">{ideas.slice(0, 3).map((i) => <button key={i} type="button" onClick={() => ask(i)}>{i}</button>)}</div>}
          </div>
          <form className="cb-ask" onSubmit={(e) => { e.preventDefault(); voice.cancel(); ask(draft); }}>
            {voiceInfo && (
              <div className="cb-voice" role="group" aria-label={tr("Speak your question")}>
                <p>{tr("Your browser turns your speech into text. Many browsers, such as Chrome, Edge or Safari, may send the recording to their own provider for this. Indiaspora receives only the text, never the recording. When you pause, your question is sent.")}</p>
                <button type="button" className="cb-start" onClick={speak}><Mic size={17} aria-hidden />{tr("Start speaking")}</button>
              </div>
            )}
            {voiceNote && <p className="cb-voice-note" role="alert">{voiceNote}</p>}
            <div className={`cb-field${voice.listening ? " cb-listening" : ""}`}>
              <textarea ref={box} rows={1} value={draft} maxLength={MAX_QUESTION} aria-label={tr("Your question")} placeholder={voice.listening ? tr("Listening…") : tr("Ask about Indiaspora…")} readOnly={voice.listening}
                onChange={(e) => { voice.clear(); setDraft(e.target.value); e.target.style.height = "auto"; e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`; }}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); voice.cancel(); ask(draft); } }} />
              {voice.supported && !busy && <button type="button" className="cb-mic" aria-pressed={voice.listening} onClick={mic} aria-label={voice.listening ? tr("Stop listening") : tr("Speak your question")} title={voice.listening ? tr("Stop listening") : tr("Speak your question")}><Mic size={19} aria-hidden /></button>}
              {busy ? <button type="button" onClick={() => abort.current?.abort()} aria-label={tr("Stop")}><Square size={15} fill="currentColor" aria-hidden /></button>
                : <button type="submit" disabled={draft.trim().length < 2} aria-label={tr("Send")}><ArrowUp size={19} aria-hidden /></button>}
            </div>
            <p>{tr("AI can make mistakes. Check important details on the linked page.")}</p>
          </form>
        </>
      )}
    </div>
  );
}
