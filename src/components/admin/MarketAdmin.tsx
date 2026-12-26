"use client";

import { useCallback, useEffect, useState } from "react";
import { MARKET_CATEGORIES, MARKET_CITIES, type MarketListing } from "@/lib/market";

type Row = MarketListing & { status: string; raw_input?: string | null; source?: string; submitter_email?: string | null; permits_confirmed?: boolean; flag_count?: number; expires_at?: string | null; ai_model?: string | null };
const STATUSES = ["pending", "live", "rejected", "expired"] as const;
const box = { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: 16 } as const;
const inp = { width: "100%", padding: "8px 10px", borderRadius: 8, border: "1px solid var(--border-2)", background: "var(--bg)", color: "var(--text)", fontSize: 13 } as const;
const btn = (bg: string) => ({ padding: "7px 12px", borderRadius: 8, border: "none", background: bg, color: "#fff", fontWeight: 700, fontSize: 12, cursor: "pointer" }) as const;

export default function MarketAdmin({ onPending }: { onPending?: (n: number) => void }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [filter, setFilter] = useState<(typeof STATUSES)[number]>("pending");
  const [busy, setBusy] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  const load = useCallback(async () => {
    const r = await fetch("/api/admin/market");
    if (r.ok) { const d = await r.json(); const all: Row[] = d.listings || []; setRows(all); onPending?.(all.filter((x) => x.status === "pending").length); }
  }, [onPending]);
  useEffect(() => { load(); }, [load]);

  const patch = async (id: string, body: Record<string, unknown>) => {
    setBusy(id);
    const r = await fetch("/api/admin/market", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, ...body }) });
    setBusy(null);
    if (!r.ok) alert((await r.json().catch(() => ({}))).error || "Failed");
    await load();
  };

  const upload = async (id: string, file: File) => {
    setBusy(id);
    const fd = new FormData(); fd.set("action", "upload"); fd.set("photo", file);
    const r = await fetch("/api/admin/market", { method: "POST", body: fd });
    const d = await r.json().catch(() => ({}));
    if (d.url) await patch(id, { image_url: d.url }); else { setBusy(null); alert(d.error || "Upload failed"); }
  };

  const create = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget); fd.set("action", "create");
    setBusy("new");
    const r = await fetch("/api/admin/market", { method: "POST", body: fd });
    setBusy(null);
    if (r.ok) { setAdding(false); setFilter("pending"); load(); } else alert((await r.json().catch(() => ({}))).error || "Failed");
  };

  const shown = rows.filter((r) => r.status === filter);

  return (
    <div>
      <div style={{ marginBottom: 20, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "var(--text)" }}>Apna Market</h2>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--text-3)" }}>The bot drafts every listing. You check it against the original text, add a photo, approve. Live listings expire after 6 months.</p>
        </div>
        <button style={btn("#ea580c")} onClick={() => setAdding((x) => !x)}>{adding ? "Close" : "+ Add from WhatsApp / phone"}</button>
      </div>

      {adding && (
        <form onSubmit={create} style={{ ...box, marginBottom: 20, display: "grid", gap: 10 }}>
          <input name="name" required placeholder="Business / person name" style={inp} />
          <textarea name="text" required minLength={30} rows={5} placeholder="Paste the WhatsApp message or your notes. The bot writes the listing." style={inp} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 10 }}>
            <input name="whatsapp" placeholder="WhatsApp" style={inp} />
            <input name="phone" placeholder="Phone" style={inp} />
            <input name="email" placeholder="Email" style={inp} />
            <input name="website" placeholder="Website" style={inp} />
            <select name="city" style={inp} defaultValue=""><option value="">City</option>{MARKET_CITIES.map((c) => <option key={c}>{c}</option>)}</select>
            <input name="photo" type="file" accept="image/*" style={{ fontSize: 12 }} />
          </div>
          <label style={{ fontSize: 12, color: "var(--text-2)" }}><input type="checkbox" name="consent" required /> The owner agreed to be listed with these contact details</label>
          <button disabled={busy === "new"} style={btn("#16a34a")}>{busy === "new" ? "Bot is drafting…" : "Create draft"}</button>
        </form>
      )}

      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        {STATUSES.map((s) => {
          const n = rows.filter((r) => r.status === s).length;
          return <button key={s} onClick={() => setFilter(s)} style={{ ...btn(filter === s ? "#111827" : "#9ca3af"), textTransform: "capitalize" }}>{s} ({n})</button>;
        })}
      </div>

      {shown.length === 0 && <p style={{ color: "var(--text-3)", fontSize: 14 }}>Nothing here.</p>}
      <div style={{ display: "grid", gap: 16 }}>
        {shown.map((r) => <Card key={r.id} r={r} busy={busy === r.id} patch={patch} upload={upload} />)}
      </div>
    </div>
  );
}

function Card({ r, busy, patch, upload }: { r: Row; busy: boolean; patch: (id: string, b: Record<string, unknown>) => Promise<void>; upload: (id: string, f: File) => Promise<void> }) {
  const [f, setF] = useState({ name: r.name, category: r.category, tagline: r.tagline ?? "", description: r.description ?? "", services: (r.services ?? []).join(", "), city: r.city ?? "", areas: r.areas ?? "", languages: (r.languages ?? []).join(", "), price_note: r.price_note ?? "", whatsapp: r.whatsapp ?? "", phone: r.phone ?? "", email: r.email ?? "", website: r.website ?? "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const body = () => ({ ...f, services: f.services.split(",").map((s) => s.trim()).filter(Boolean), languages: f.languages.split(",").map((s) => s.trim()).filter(Boolean) });
  const L = (t: string) => <span style={{ fontSize: 11, fontWeight: 700, color: "var(--text-3)", textTransform: "uppercase" }}>{t}</span>;

  return (
    <div style={{ ...box, opacity: busy ? 0.6 : 1 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", fontSize: 12, color: "var(--text-3)", marginBottom: 10 }}>
        <b style={{ color: "var(--text)" }}>{r.name}</b> · via {r.source} · {new Date(r.created_at).toLocaleDateString()} {r.ai_model ? `· drafted by ${r.ai_model}` : ""}
        {r.permits_confirmed ? " · permits ✔" : " · permits not confirmed"}
        {(r.flag_count ?? 0) > 0 && <span style={{ color: "#dc2626", fontWeight: 700 }}> · {r.flag_count} reports</span>}
        {r.expires_at && ` · expires ${new Date(r.expires_at).toLocaleDateString()}`}
        {r.submitter_email && ` · ${r.submitter_email}`}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 16 }}>
        <div>
          {L("Original text from owner")}
          <pre style={{ whiteSpace: "pre-wrap", fontSize: 13, background: "var(--bg)", padding: 10, borderRadius: 8, maxHeight: 260, overflow: "auto", color: "var(--text-2)", fontFamily: "inherit" }}>{r.raw_input || "—"}</pre>
          {L("Photo")}
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 4 }}>
            {r.image_url ? <img src={r.image_url} alt="" style={{ width: 96, height: 72, objectFit: "cover", borderRadius: 8 }} /> : <span style={{ fontSize: 12, color: "var(--text-3)" }}>No photo</span>}
            <input type="file" accept="image/jpeg,image/png,image/webp" style={{ fontSize: 12 }} onChange={(e) => e.target.files?.[0] && upload(r.id, e.target.files[0])} />
            {r.image_url && <button style={btn("#6b7280")} onClick={() => patch(r.id, { image_url: null })}>Remove</button>}
          </div>
        </div>
        <div style={{ display: "grid", gap: 8 }}>
          {L("Bot draft (edit freely)")}
          <input value={f.name} onChange={set("name")} style={inp} />
          <select value={f.category} onChange={set("category")} style={inp}>{MARKET_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.emoji} {c.label}</option>)}</select>
          <input value={f.tagline} onChange={set("tagline")} placeholder="Tagline" style={inp} />
          <textarea value={f.description} onChange={set("description")} rows={4} placeholder="Description" style={inp} />
          <input value={f.services} onChange={set("services")} placeholder="Services, comma separated" style={inp} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <select value={f.city} onChange={set("city")} style={inp}><option value="">City</option>{MARKET_CITIES.map((c) => <option key={c}>{c}</option>)}</select>
            <input value={f.areas} onChange={set("areas")} placeholder="Areas" style={inp} />
            <input value={f.languages} onChange={set("languages")} placeholder="Languages" style={inp} />
            <input value={f.price_note} onChange={set("price_note")} placeholder="Price note" style={inp} />
            <input value={f.whatsapp} onChange={set("whatsapp")} placeholder="WhatsApp" style={inp} />
            <input value={f.phone} onChange={set("phone")} placeholder="Phone" style={inp} />
            <input value={f.email} onChange={set("email")} placeholder="Email" style={inp} />
            <input value={f.website} onChange={set("website")} placeholder="Website" style={inp} />
          </div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
        <button disabled={busy} style={btn("#2563eb")} onClick={() => patch(r.id, body())}>Save</button>
        {r.status !== "live" && <button disabled={busy} style={btn("#16a34a")} onClick={() => patch(r.id, { ...body(), action: "approve" })}>Save & approve</button>}
        {r.status === "live" && <button disabled={busy} style={btn("#16a34a")} onClick={() => patch(r.id, { action: "renew" })}>Renew 6 months</button>}
        <button disabled={busy} style={btn("#7c3aed")} onClick={() => patch(r.id, { action: "redraft" })}>Re-draft with bot</button>
        {r.status === "live" && <button disabled={busy} style={btn("#6b7280")} onClick={() => patch(r.id, { action: "unpublish" })}>Unpublish</button>}
        {r.status !== "rejected" && <button disabled={busy} style={btn("#dc2626")} onClick={() => patch(r.id, { action: "reject" })}>Reject</button>}
      </div>
    </div>
  );
}
