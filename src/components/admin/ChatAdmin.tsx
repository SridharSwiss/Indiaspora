"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { BOT } from "@/lib/chat/bot";

type M = { id: string; role: "user" | "assistant"; content: string; links: { path: string; title: string }[]; outcome: string | null; rating: number | null; path: string | null; model: string | null; ms: number | null; created_at: string };
type S = { id: string; name: string; email: string; locale: string; start_path: string | null; created_at: string; last_at: string; chat_messages: M[] };
const FILTERS = [["all", "All"], ["notfound", "Not found on site"], ["offtopic", "Off topic"], ["down", "Rated not helpful"], ["error", "Failed"]] as const;
const card = { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: 16 } as const;
const when = (s: string) => new Date(s).toLocaleString("en-GB", { timeZone: "Europe/Zurich", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export default function ChatAdmin() {
  const [rows, setRows] = useState<S[] | null>(null);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number][0]>("all");
  const load = useCallback(async () => {
    const r = await fetch("/api/admin/chat"); const d = await r.json().catch(() => ({}));
    if (r.ok) setRows(d.sessions ?? []); else setError(d.error || "Could not load the chats");
  }, []);
  useEffect(() => { load(); }, [load]);

  const answers = useMemo(() => (rows ?? []).flatMap((s) => s.chat_messages.filter((m) => m.role === "assistant")), [rows]);
  const is = (m: M, f: string) => (f === "down" ? m.rating === -1 : m.outcome === f);
  const shown = (rows ?? []).filter((s) => filter === "all" || s.chat_messages.some((m) => is(m, filter)));
  const times = answers.filter((m) => m.ms && m.outcome === "answered").map((m) => m.ms!).sort((a, b) => a - b);
  const stats: [string, string | number][] = [
    ["Visitors", new Set((rows ?? []).map((s) => s.email)).size], ["Questions", answers.length],
    ["Answered", answers.filter((m) => m.outcome === "answered").length], ["Not found on site", answers.filter((m) => m.outcome === "notfound").length],
    ["Helpful / not", `${answers.filter((m) => m.rating === 1).length} / ${answers.filter((m) => m.rating === -1).length}`], ["Typical answer time", times.length ? `${(times[Math.floor(times.length / 2)] / 1000).toFixed(1)} s` : "–"],
  ];
  const csv = () => {
    const q = (v: string) => `"${(/^[=+\-@]/.test(v) ? "'" + v : v).replace(/"/g, '""')}"`;
    const out = ["Name,Email,Language,First chat,Last message,Questions", ...(rows ?? []).map((s) => [s.name, s.email, s.locale, s.created_at, s.last_at, String(s.chat_messages.filter((m) => m.role === "user").length)].map(q).join(","))].join("\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + out], { type: "text/csv" })); a.download = "assistant-visitors.csv"; a.click(); URL.revokeObjectURL(a.href);
  };
  const remove = async (email: string) => {
    if (!confirm(`Delete all chats of ${email}? This cannot be undone.`)) return;
    const r = await fetch(`/api/admin/chat?email=${encodeURIComponent(email)}`, { method: "DELETE" });
    if (!r.ok) alert("Could not delete the chats"); load();
  };

  if (error) return <p style={{ color: "#DC2626" }}>{error}</p>;
  if (!rows) return <p style={{ color: "var(--text-3)" }}>Loading…</p>;
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "var(--text)" }}>{BOT}, the AI assistant</h2>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--text-3)" }}>Latest 200 chats. &quot;Not found on site&quot; shows what people want that the site does not cover yet. Visitors agreed to the chat only, not to marketing emails.</p>
        </div>
        <button onClick={csv} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid var(--border-2)", background: "transparent", color: "var(--text)", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>Download CSV</button>
      </div>
      <div style={{ ...card, display: "flex", flexWrap: "wrap", gap: "12px 32px" }}>
        {stats.map(([l, v]) => <div key={l}><div style={{ fontSize: 20, fontWeight: 800, color: "var(--text)" }}>{v}</div><div style={{ fontSize: 12, color: "var(--text-3)" }}>{l}</div></div>)}
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {FILTERS.map(([id, l]) => <button key={id} aria-pressed={filter === id} onClick={() => setFilter(id)} style={{ padding: "6px 12px", borderRadius: 999, border: "1px solid var(--border-2)", background: filter === id ? "var(--in-bg)" : "transparent", color: "var(--text)", fontWeight: filter === id ? 700 : 500, fontSize: 13, cursor: "pointer" }}>{l}</button>)}
      </div>
      {!shown.length && <p style={{ color: "var(--text-3)" }}>No chats here yet.</p>}
      {shown.map((s) => (
        <details key={s.id} style={card}>
          <summary style={{ cursor: "pointer", color: "var(--text)", fontSize: 14 }}><strong>{s.name}</strong> · {s.email} · {s.locale} · {when(s.last_at)} · {s.chat_messages.filter((m) => m.role === "user").length} questions</summary>
          <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
            {s.chat_messages.map((m) => (
              <div key={m.id} style={{ paddingLeft: m.role === "user" ? 0 : 16, fontSize: 14, color: "var(--text)", whiteSpace: "pre-wrap" }}>
                <div style={{ fontSize: 12, color: "var(--text-3)" }}>{m.role === "user" ? `Asked on ${m.path || "/"}` : `${BOT} · ${m.outcome}${m.rating ? ` · ${m.rating === 1 ? "helpful" : "not helpful"}` : ""}${m.ms ? ` · ${(m.ms / 1000).toFixed(1)} s` : ""}${m.model ? ` · ${m.model}` : ""}`} · {when(m.created_at)}</div>
                {m.role === "user" ? <strong>{m.content}</strong> : m.content}
                {m.links?.length > 0 && <div style={{ fontSize: 13 }}>{m.links.map((l) => <a key={l.path} href={l.path} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in-hi)", marginRight: 12, textDecoration: "underline" }}>{l.path}</a>)}</div>}
              </div>
            ))}
            <button onClick={() => remove(s.email)} style={{ justifySelf: "start", padding: "6px 12px", borderRadius: 8, border: "1px solid #DC2626", background: "transparent", color: "#DC2626", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Delete this visitor&apos;s chats</button>
          </div>
        </details>
      ))}
    </div>
  );
}
