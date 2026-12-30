"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Search, X } from "lucide-react";
import { rich } from "@/lib/i18n/rich";
import { useTr } from "@/lib/i18n/client";
import { SCRIPTS, toScript, type Script } from "@/lib/panchang/script";
import { Card, useP } from "./shared";

type Item = { id: string; cat: string; kind?: string; title: string; titleDeva: string; deity: string; review: boolean; n: number; src?: string; poet?: string };
type Doc = Item & { author?: string; url?: string; about?: string; ref?: string; fixed?: boolean; source?: string; sections: { t?: string; d: string[]; r?: string[] }[] };
type Index = { source: string; version: string; license: string; items: Item[] };

const FORMS = ["stotra", "ashtakam", "kavacham", "stuti", "ashtottara", "sahasranama", "aarti", "chalisa", "mantra", "sukta", "prayer", "more"] as const;
const PAGE = 90;
const cap = (s: string) => s.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
// One browsing category per text: the form of the hymn.
const formOf = (i: Item) => (i.src === "ws" ? (i.kind === "stotram" ? "stotra" : ["ashtakam", "kavacham", "stuti", "ashtottara", "sahasranama", "sukta"].includes(i.kind ?? "") ? i.kind! : "more") : i.cat);
const initial = (i: Item) => { const c = i.title.replace(/^(Sri|Shri|Shree)\s+/i, "").charAt(0).toUpperCase(); return c >= "A" && c <= "Z" ? c : "#"; };

/** mode "stotras": every text except bhajans; mode "bhajans": only bhajans (cat "bhajan"). */
export default function StotraLibrary({ textId, onOpen, mode = "stotras" }: { textId: string | null; onOpen: (id: string | null) => void; mode?: "stotras" | "bhajans" }) {
  const { tr } = useTr();
  const p = useP();
  const [index, setIndex] = useState<Index | null>(null);
  const [failed, setFailed] = useState(false);
  const [form, setForm] = useState<string>("all");
  const [deity, setDeity] = useState("all");
  const [letter, setLetter] = useState("all");
  const [q, setQ] = useState("");
  const [limit, setLimit] = useState(PAGE);
  const [allDeities, setAllDeities] = useState(false);

  useEffect(() => {
    fetch("/devotional/index.json").then((r) => (r.ok ? r.json() : Promise.reject())).then(setIndex).catch(() => setFailed(true));
  }, []);
  useEffect(() => { setLimit(PAGE); }, [form, deity, letter, q]);

  const formLabel: Record<string, string> = {
    all: tr("All"), stotra: tr("Stotras"), ashtakam: tr("Ashtakams"), kavacham: tr("Kavachams"), stuti: tr("Stutis & stavas"), ashtottara: tr("108 names"), sahasranama: tr("1000 names"),
    aarti: tr("Aartis"), chalisa: tr("Chalisas"), mantra: tr("Mantras"), sukta: tr("Vedic suktas"), prayer: tr("Daily prayers"), more: tr("Other hymns"),
  };
  const bhajans = mode === "bhajans";
  const items = useMemo(() => (index?.items ?? []).filter((i) => (bhajans ? i.cat === "bhajan" : i.cat !== "bhajan")).sort((a, b) => a.title.replace(/^(Sri|Shri|Shree)\s+/i, "").localeCompare(b.title.replace(/^(Sri|Shri|Shree)\s+/i, ""))), [index, bhajans]);
  const match = (i: Item, skip?: "form" | "deity" | "letter") => {
    const s = q.trim().toLowerCase();
    return (skip === "form" || form === "all" || formOf(i) === form) && (skip === "deity" || deity === "all" || i.deity === deity) && (skip === "letter" || letter === "all" || initial(i) === letter)
      && (!s || i.title.toLowerCase().includes(s) || i.titleDeva.includes(q.trim()) || i.deity.includes(s) || (i.poet ?? "").toLowerCase().includes(s));
  };
  const count = (list: Item[], key: (i: Item) => string) => list.reduce<Record<string, number>>((m, i) => { const k = key(i); m[k] = (m[k] ?? 0) + 1; return m; }, {});
  // Each row of filters shows how many texts it would give with the other filters as they are.
  const byDeity = useMemo(() => count(items.filter((i) => match(i, "deity")), (i) => i.deity), [items, form, letter, q]); // eslint-disable-line react-hooks/exhaustive-deps
  const byForm = useMemo(() => count(items.filter((i) => match(i, "form")), formOf), [items, deity, letter, q]); // eslint-disable-line react-hooks/exhaustive-deps
  const byLetter = useMemo(() => count(items.filter((i) => match(i, "letter")), initial), [items, form, deity, q]); // eslint-disable-line react-hooks/exhaustive-deps
  const shown = useMemo(() => items.filter((i) => match(i)), [items, form, deity, letter, q]); // eslint-disable-line react-hooks/exhaustive-deps
  const deities = useMemo(() => Object.entries(count(items, (i) => i.deity)).filter(([d]) => d !== "other").sort((a, b) => b[1] - a[1]).map(([d]) => d), [items]);
  const control = { background: "var(--surface)", border: "1px solid var(--border-2)", color: "var(--text)", borderRadius: 12, minHeight: 44 } as const;
  const chip = (on: boolean, empty = false) => ({ minHeight: 40, background: on ? "var(--in)" : "var(--surface)", color: on ? "#fff" : "var(--text-2)", border: `1px solid ${on ? "var(--in)" : "var(--border-2)"}`, opacity: empty && !on ? 0.45 : 1 }) as const;
  const filtered = form !== "all" || deity !== "all" || letter !== "all" || q.trim() !== "";
  const reset = () => { setForm("all"); setDeity("all"); setLetter("all"); setQ(""); };
  const label = (t: string) => <h3 className="text-xs font-bold uppercase mb-2" style={{ letterSpacing: "0.1em", color: "var(--text-3)" }}>{t}</h3>;

  if (textId) return <Reader id={textId} onBack={() => onOpen(null)} />;
  if (failed) return <Card><p className="text-sm" style={{ color: "var(--text-2)" }}>{tr("The text library could not be loaded. Please try again.")}</p></Card>;

  const visible = shown.slice(0, limit);
  const deityList = allDeities ? [...deities, "other"] : deities.slice(0, 11);
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").filter((l) => items.some((i) => initial(i) === l));

  return (
    <div>
      <p className="text-sm mb-4" style={{ color: "var(--text-2)", lineHeight: 1.7, maxWidth: "72ch" }}>
        {bhajans
          ? tr("{n} traditional bhajans by poet-saints such as Meerabai, Tulsidas, Surdas and Kabir, shown in the script you choose. Pick a bhajan to read it.", { n: items.length })
          : tr("{n} texts, each stored once in Devanagari and shown in the script you choose. Search by name, or narrow the list by deity, type or first letter.", { n: items.length || "…" })}
      </p>
      <div className="relative">
        <Search size={18} aria-hidden style={{ position: "absolute", left: 14, top: 15, color: "var(--text-3)" }} />
        <label htmlFor="s-q" className="sr-only">{tr("Search texts")}</label>
        <input id="s-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={bhajans ? tr("Search texts") : tr("Search by name, for example Ganesha, kavacham or अष्टकम्")} className="w-full pl-11 pr-3 text-base" style={{ ...control, minHeight: 48 }} />
      </div>

      <div className="rounded-2xl p-4 sm:p-5 mt-4" style={{ background: "var(--surface)", border: "1px solid var(--border-2)" }}>
        <section aria-label={tr("Deity")}>
          {label(tr("Deity"))}
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setDeity("all")} aria-pressed={deity === "all"} className="px-4 text-sm font-semibold rounded-full" style={chip(deity === "all")}>{tr("All deities")}</button>
            {deityList.map((d) => (
              <button key={d} type="button" onClick={() => setDeity(deity === d ? "all" : d)} aria-pressed={deity === d} className="px-4 text-sm font-semibold rounded-full" style={chip(deity === d, !byDeity[d])}>
                {d === "other" ? tr("Other") : cap(d)}<span className="ml-1.5 font-normal" style={{ opacity: 0.75 }}>{byDeity[d] ?? 0}</span>
              </button>
            ))}
            {deities.length > 11 && <button type="button" onClick={() => setAllDeities((v) => !v)} aria-expanded={allDeities} className="px-3 text-sm font-semibold underline" style={{ minHeight: 40, color: "var(--in)" }}>{allDeities ? tr("Fewer deities") : tr("More deities")}</button>}
          </div>
        </section>
        {!bhajans && <section aria-label={tr("Type")} className="mt-5">
          {label(tr("Type"))}
          <div className="flex flex-wrap gap-2">
            {["all", ...FORMS].filter((c) => c === "all" || items.some((i) => formOf(i) === c)).map((c) => (
              <button key={c} type="button" onClick={() => setForm(form === c ? "all" : c)} aria-pressed={form === c} className="px-4 text-sm font-semibold rounded-full" style={chip(form === c, c !== "all" && !byForm[c])}>
                {formLabel[c]}{c !== "all" && <span className="ml-1.5 font-normal" style={{ opacity: 0.75 }}>{byForm[c] ?? 0}</span>}
              </button>
            ))}
          </div>
        </section>}
        <section aria-label={tr("First letter")} className="mt-5">
          {label(tr("First letter"))}
          <div className="flex flex-wrap gap-1.5">
            {letters.map((l) => (
              <button key={l} type="button" onClick={() => setLetter(letter === l ? "all" : l)} aria-pressed={letter === l} disabled={!byLetter[l] && letter !== l} className="text-sm font-bold rounded-lg"
                style={{ ...chip(letter === l, !byLetter[l]), minWidth: 40, minHeight: 40 }}>{l}</button>
            ))}
          </div>
        </section>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mt-5 mb-3">
        <p className="text-sm font-semibold" role="status" aria-live="polite" style={{ color: "var(--text)" }}>{index ? tr("{n} texts found", { n: shown.length }) : tr("Loading texts…")}</p>
        {filtered && <button type="button" onClick={reset} className="px-4 text-sm font-semibold inline-flex items-center gap-2" style={control}><X size={16} aria-hidden />{tr("Clear filters")}</button>}
      </div>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((i) => (
          <li key={i.id}>
            <button type="button" onClick={() => onOpen(i.id)} className="w-full h-full text-left rounded-xl px-4 py-3 card-hover" style={{ background: "var(--surface)", border: "1px solid var(--border-2)" }}>
              <span className="block text-base font-semibold" style={{ color: "var(--text)", lineHeight: 1.35, overflowWrap: "anywhere" }}>{p.script === "latin" ? i.title : toScript(i.titleDeva, p.script, p.translit)}</span>
              <span className="block text-sm mt-0.5" lang={p.script === "latin" ? "sa" : undefined} style={{ color: "var(--text-2)", overflowWrap: "anywhere" }}>{p.script === "latin" ? i.titleDeva : i.title}</span>
              <span className="block text-xs font-semibold mt-1.5" style={{ color: "var(--in)" }}>{bhajans ? (i.poet ?? tr("Traditional")) : formLabel[formOf(i)]}{i.deity !== "other" ? ` · ${cap(i.deity)}` : ""}</span>
            </button>
          </li>
        ))}
      </ul>
      {shown.length > limit && (
        <div className="text-center mt-5">
          <button type="button" onClick={() => setLimit((n) => n + PAGE)} className="px-6 text-sm font-bold" style={control}>{tr("Show more ({n} left)", { n: shown.length - limit })}</button>
        </div>
      )}
      {index && !shown.length && <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr("No text matches your search.")}</p>}
      {index && bhajans && (
        <p className="text-xs mt-6" style={{ color: "var(--text-3)" }}>
          {tr("Only traditional bhajans that are in the public domain, each checked against a published edition; the source is shown with every text. Other scripts are produced by automatic transliteration.")}
        </p>
      )}
      {index && !bhajans && (
        <p className="text-xs mt-6" style={{ color: "var(--text-3)", lineHeight: 1.6, maxWidth: "80ch" }}>
          {rich(tr("Texts come from the open-source package hindu-devotional-texts (MIT licence), version {v}, and from <link>Sanskrit Wikisource</link> and <link2>Telugu Wikisource</link2> (CC BY-SA 4.0 licence). Other scripts are produced by automatic transliteration.", { v: index.version }),
            { link: (c) => <a href="https://sa.wikisource.org" target="_blank" rel="noopener noreferrer" className="underline">{c}</a>, link2: (c) => <a href="https://te.wikisource.org" target="_blank" rel="noopener noreferrer" className="underline">{c}</a> })}
        </p>
      )}
    </div>
  );
}

function Reader({ id, onBack }: { id: string; onBack: () => void }) {
  const { tr } = useTr();
  const p = useP();
  const [doc, setDoc] = useState<Doc | null>(null);
  const [failed, setFailed] = useState(false);
  const [size, setSize] = useState(20);
  const top = useRef<HTMLElement>(null);
  // A text opened from far down the list should start at its title, not in the middle.
  useEffect(() => { top.current?.scrollIntoView({ block: "start" }); }, [id]);

  useEffect(() => {
    setDoc(null); setFailed(false);
    if (!/^[a-z0-9-]+$/.test(id)) { setFailed(true); return; }
    fetch(`/devotional/${id}.json`).then((r) => (r.ok ? r.json() : Promise.reject())).then(setDoc).catch(() => setFailed(true));
  }, [id]);

  const control = { background: "var(--surface)", border: "1px solid var(--border-2)", color: "var(--text)", borderRadius: 12, minHeight: 44 } as const;
  const verse = (s: Doc["sections"][number], i: number) =>
    p.script === "latin" && s.r?.[i] ? s.r[i] : toScript(s.d[i], p.script, p.translit);

  return (
    <article ref={top} style={{ scrollMarginTop: 96 }}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <button type="button" onClick={onBack} className="px-4 text-sm font-semibold inline-flex items-center gap-2" style={control}><ArrowLeft size={16} />{tr("All texts")}</button>
        <div className="flex items-center gap-2">
          <label htmlFor="r-script" className="sr-only">{tr("Script")}</label>
          <select id="r-script" value={p.script} onChange={(e) => p.setScript(e.target.value as Script)} className="px-3 text-sm" style={control}>
            {SCRIPTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
          <button type="button" onClick={() => setSize((s) => Math.max(14, s - 2))} className="px-3 font-bold" style={{ ...control, minWidth: 44 }} aria-label={tr("Smaller text")}>A−</button>
          <button type="button" onClick={() => setSize((s) => Math.min(36, s + 2))} className="px-3 font-bold" style={{ ...control, minWidth: 44 }} aria-label={tr("Larger text")}>A+</button>
        </div>
      </div>
      {failed && <Card><p className="text-sm" style={{ color: "var(--text-2)" }}>{tr("This text could not be found.")}</p></Card>}
      {!doc && !failed && <p className="text-sm" role="status" style={{ color: "var(--text-2)" }}>{tr("Loading texts…")}</p>}
      {doc && (
        <div className="rounded-3xl p-5 sm:p-10" style={{ background: "var(--surface)", border: "1px solid var(--border-2)" }}>
          <header className="text-center mb-8">
            <p aria-hidden style={{ color: "var(--in)", fontSize: 28 }}>ॐ</p>
            <h2 className="text-3xl font-bold" style={{ color: "var(--text)", lineHeight: 1.4 }}>{toScript(doc.titleDeva, p.script, p.translit)}</h2>
            <p className="text-sm mt-1" style={{ color: "var(--text-2)" }}>{doc.title}</p>
            {doc.poet && <p className="text-sm mt-1 font-semibold" style={{ color: "var(--in)" }}>{doc.poet}</p>}
            {doc.about && <p className="text-sm mt-4 mx-auto text-left" style={{ color: "var(--text-2)", maxWidth: 620, lineHeight: 1.7 }}>{doc.about}</p>}
            {doc.ref && <p className="text-sm mt-2 font-semibold" style={{ color: "var(--in)" }}>{tr("Found in {source}", { source: doc.ref })}</p>}
          </header>
          {doc.sections.map((s, si) => (
            <section key={si} className="mb-8">
              {s.t && <h3 className="text-xs font-bold uppercase text-center mb-4" style={{ letterSpacing: "0.12em", color: "var(--in)" }}>{s.t}</h3>}
              <div className="space-y-5 mx-auto" style={{ maxWidth: 680 }}>
                {s.d.map((_, i) => (
                  <p key={i} lang={p.script === "latin" ? "sa-Latn" : "sa"} className="text-center" style={{ fontSize: size, lineHeight: 1.9, color: "var(--text)", whiteSpace: "pre-line" }}>{verse(s, i)}</p>
                ))}
              </div>
            </section>
          ))}
          {doc.source && <p className="text-xs text-center mb-2" style={{ color: "var(--text-3)" }}><a href={doc.source} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>{tr("Source of this text")}</a></p>}
          {doc.author && <p className="text-sm text-center mb-3" style={{ color: "var(--text-2)" }}>{tr("Attributed to {name}", { name: toScript(doc.author, p.script, p.translit) })}</p>}
          {doc.src === "ws" && doc.url ? (
            <p className="text-xs text-center mx-auto" style={{ color: "var(--text-3)", lineHeight: 1.6, maxWidth: "64ch" }}>
              {rich(doc.url.includes("te.wikisource.org")
                ? tr("Source: <link>this page on Telugu Wikisource</link>, used under the CC BY-SA 4.0 licence and converted from Telugu script to Devanagari. The text has not been checked against a printed edition, so please compare it with your own book before relying on it.")
                : doc.fixed ? tr("Source: <link>this page on Sanskrit Wikisource</link>, used under the CC BY-SA 4.0 licence. The formatting was changed and a few clear typing errors were corrected. The text has not been checked against a printed edition, so please compare it with your own book before relying on it.")
                : tr("Source: <link>this page on Sanskrit Wikisource</link>, used under the CC BY-SA 4.0 licence. Only the formatting was changed. The text has not been checked against a printed edition, so please compare it with your own book before relying on it."),
                { link: (c) => <a href={doc.url} target="_blank" rel="noopener noreferrer" className="underline">{c}</a> })}
              {doc.fixed && doc.url.includes("te.wikisource.org") ? ` ${tr("A few clear typing errors were corrected.")}` : ""}
            </p>
          ) : doc.review && <p className="text-xs text-center" style={{ color: "var(--text-3)" }}>{tr("The source marks this text as still under review against printed editions.")}</p>}
        </div>
      )}
    </article>
  );
}
