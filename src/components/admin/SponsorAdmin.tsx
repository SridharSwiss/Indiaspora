"use client";

import { useCallback, useEffect, useState } from "react";
import { PLACEMENTS, SLOTS, isRunning, taggedUrl, type Placement, type SponsorCampaign } from "@/lib/sponsorShared";
import type { SponsorReport } from "@/lib/sponsors";

const ALL = Object.keys(PLACEMENTS) as Placement[];
const LANGS = [["en", "English"], ["de", "German"], ["fr", "French"], ["it", "Italian"], ["hi", "Hindi"]] as const;
const card = { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: 18 } as const;
const inp = { display: "block", width: "100%", minHeight: 42, padding: "9px 12px", borderRadius: 9, border: "1px solid var(--border-2)", background: "var(--bg)", color: "var(--text)", fontSize: 14, marginTop: 5 } as const;
const lab = { fontSize: 13, fontWeight: 600, color: "var(--text)" } as const;
const btn = (main = false) => ({ minHeight: 40, padding: "8px 16px", borderRadius: 9, border: main ? "1px solid #2B1D12" : "1px solid var(--border-2)", background: main ? "#2B1D12" : "transparent", color: main ? "#FFF6E6" : "var(--text)", fontWeight: 700, fontSize: 13, cursor: "pointer" }) as const;
const n = (x: number) => x.toLocaleString("de-CH");
const p = (r: number | null) => (r === null ? "–" : `${(r * 100).toFixed(2)}%`);
const blank = (): Partial<SponsorCampaign> => ({ sponsor: "", name: "", slug: "", destination_url: "https://", image_url: null, texts: {}, placements: ["home_banner", "trips_guide", "travel_hub", "newsletter"], starts_on: "", ends_on: "", status: "draft" });

export default function SponsorAdmin() {
  const [list, setList] = useState<SponsorCampaign[] | null>(null);
  const [edit, setEdit] = useState<Partial<SponsorCampaign> | null>(null);
  const [lang, setLang] = useState<string>("en");
  const [open, setOpen] = useState<SponsorCampaign | null>(null);
  const [range, setRange] = useState({ from: "", to: "" });
  const [report, setReport] = useState<SponsorReport | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const r = await fetch("/api/admin/sponsors"); const d = await r.json().catch(() => ({}));
    if (r.ok) setList(d.campaigns); else setMsg(d.error || "Could not load the campaigns");
  }, []);
  useEffect(() => { load(); }, [load]);

  const show = async (c: SponsorCampaign, from = c.starts_on, to = c.ends_on) => {
    setOpen(c); setRange({ from, to }); setReport(null); setMsg("");
    const r = await fetch(`/api/admin/sponsors/report?id=${c.id}&from=${from}&to=${to}`); const d = await r.json().catch(() => ({}));
    if (r.ok) setReport(d); else setMsg(d.error || "Could not load the figures");
  };
  const save = async () => {
    setBusy(true); setMsg("");
    const r = await fetch("/api/admin/sponsors", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(edit) }); const d = await r.json().catch(() => ({}));
    setBusy(false);
    if (!r.ok) return setMsg(d.error || "Could not save");
    setEdit(null); await load(); setMsg("Saved. Changes show on the site within a minute.");
  };
  const upload = async (f: File) => {
    setBusy(true); const fd = new FormData(); fd.set("photo", f);
    const r = await fetch("/api/admin/sponsors", { method: "POST", body: fd }); const d = await r.json().catch(() => ({}));
    setBusy(false); if (d.url) setEdit((e) => ({ ...e!, image_url: d.url })); else setMsg(d.error || "Upload failed");
  };
  const text = (k: "headline" | "text" | "cta") => edit?.texts?.[lang]?.[k] ?? "";
  const setText = (k: "headline" | "text" | "cta", v: string) => setEdit((e) => ({ ...e!, texts: { ...e!.texts, [lang]: { headline: "", text: "", cta: "", ...e!.texts?.[lang], [k]: v } } }));

  if (!list) return <p style={{ color: "var(--text-3)" }}>{msg || "Loading…"}</p>;
  const max = Math.max(1, ...(report?.days.map((d) => d.clicks) ?? [1]));
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "var(--text)" }}>Sponsor campaigns</h2>
          <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--text-3)" }}>Impressions, clicks and opens are anonymous daily totals. Nothing about individual visitors is stored.</p>
        </div>
        <button style={btn(true)} onClick={() => { setEdit(blank()); setOpen(null); setMsg(""); setLang("en"); }}>New campaign</button>
      </div>
      {msg && <p role="status" style={{ ...card, margin: 0, padding: 12, fontSize: 14, color: "var(--text)" }}>{msg}</p>}

      {edit && (
        <div style={{ ...card, display: "grid", gap: 14 }}>
          <div style={{ display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}>
            <label style={lab}>Sponsor<input style={inp} value={edit.sponsor ?? ""} onChange={(e) => setEdit({ ...edit, sponsor: e.target.value })} placeholder="Emirates" /></label>
            <label style={lab}>Campaign name<input style={inp} value={edit.name ?? ""} onChange={(e) => setEdit({ ...edit, name: e.target.value })} placeholder="Emirates Easter 2027" /></label>
            <label style={lab}>Short name for links and tags<input style={inp} value={edit.slug ?? ""} onChange={(e) => setEdit({ ...edit, slug: e.target.value })} placeholder="easter2027" /></label>
            <label style={lab}>Sponsor&apos;s web address<input style={inp} value={edit.destination_url ?? ""} onChange={(e) => setEdit({ ...edit, destination_url: e.target.value })} /></label>
            <label style={lab}>First day<input type="date" style={inp} value={edit.starts_on ?? ""} onChange={(e) => setEdit({ ...edit, starts_on: e.target.value })} /></label>
            <label style={lab}>Last day<input type="date" style={inp} value={edit.ends_on ?? ""} onChange={(e) => setEdit({ ...edit, ends_on: e.target.value })} /></label>
          </div>
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}><legend style={lab}>Placements</legend>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px", marginTop: 6 }}>{ALL.map((x) => <label key={x} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 14, color: "var(--text)" }}><input type="checkbox" checked={!!edit.placements?.includes(x)} onChange={(e) => setEdit({ ...edit, placements: e.target.checked ? [...(edit.placements ?? []), x] : (edit.placements ?? []).filter((y) => y !== x) })} />{PLACEMENTS[x].label}</label>)}</div>
          </fieldset>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{LANGS.map(([l, t]) => <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)} style={{ ...btn(lang === l), minHeight: 34, padding: "5px 12px" }}>{t}{edit.texts?.[l]?.headline ? " ✓" : ""}</button>)}<span style={{ alignSelf: "center", fontSize: 13, color: "var(--text-3)" }}>Languages without a text show English.</span></div>
          <label style={lab}>Headline<input style={inp} maxLength={120} value={text("headline")} onChange={(e) => setText("headline", e.target.value)} /></label>
          <label style={lab}>Text<textarea style={{ ...inp, minHeight: 76 }} maxLength={400} value={text("text")} onChange={(e) => setText("text", e.target.value)} /></label>
          <label style={lab}>Button<input style={{ ...inp, maxWidth: 320 }} maxLength={40} value={text("cta")} onChange={(e) => setText("cta", e.target.value)} placeholder="See the offer" /></label>
          <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
            <label style={lab}>Picture (JPG, PNG or WebP)<input type="file" accept="image/jpeg,image/png,image/webp" style={{ display: "block", marginTop: 6, fontSize: 13 }} onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} /></label>
            {edit.image_url && <>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={edit.image_url} alt="" style={{ height: 64, borderRadius: 8 }} /><button type="button" style={btn()} onClick={() => setEdit({ ...edit, image_url: null })}>Remove picture</button></>}
          </div>
          <label style={lab}>Status<select style={{ ...inp, maxWidth: 320 }} value={edit.status} onChange={(e) => setEdit({ ...edit, status: e.target.value as SponsorCampaign["status"] })}><option value="draft">Draft (not on the site)</option><option value="active">Active (runs from the first to the last day)</option><option value="paused">Paused</option></select></label>
          <div style={{ display: "flex", gap: 10 }}><button style={btn(true)} disabled={busy} onClick={save}>{busy ? "Please wait…" : "Save campaign"}</button><button style={btn()} onClick={() => setEdit(null)}>Cancel</button></div>
        </div>
      )}

      {!list.length && !edit && <p style={{ color: "var(--text-3)" }}>No campaigns yet. Create the first one before the sponsor&apos;s start date.</p>}
      {list.map((c) => (
        <div key={c.id} style={card}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <div><strong style={{ color: "var(--text)", fontSize: 16 }}>{c.name}</strong><div style={{ fontSize: 13, color: "var(--text-3)", marginTop: 2 }}>{c.sponsor} · {c.starts_on} to {c.ends_on} · {isRunning(c) ? "running now" : c.status}</div></div>
            <div style={{ display: "flex", gap: 8 }}><button style={btn()} onClick={() => { setEdit(c); setOpen(null); setLang("en"); window.scrollTo({ top: 0 }); }}>Edit</button><button style={btn(true)} onClick={() => (open?.id === c.id ? setOpen(null) : show(c))}>{open?.id === c.id ? "Close report" : "Report and links"}</button></div>
          </div>
          {open?.id === c.id && (
            <div style={{ marginTop: 16, display: "grid", gap: 18 }}>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "end" }}>
                <label style={lab}>From<input type="date" style={inp} value={range.from} onChange={(e) => setRange({ ...range, from: e.target.value })} /></label>
                <label style={lab}>To<input type="date" style={inp} value={range.to} onChange={(e) => setRange({ ...range, to: e.target.value })} /></label>
                <button style={btn()} onClick={() => show(c, range.from, range.to)}>Show figures</button>
                <a href={`/api/admin/sponsors/report?id=${c.id}&from=${range.from}&to=${range.to}&format=pdf`} style={{ ...btn(true), display: "inline-flex", alignItems: "center", textDecoration: "none" }}>Download PDF for the sponsor</a>
              </div>
              {!report ? <p style={{ color: "var(--text-3)", margin: 0 }}>Loading the figures…</p> : (
                <>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 36px" }}>
                    {([["Clicks to sponsor", n(report.totals.clicks)], ["Ad impressions", n(report.totals.impressions)], ["Click rate of the ads", p(report.totals.rate)], ["Page views, sponsored pages", n(report.totals.pageViews)], ["Visitors who accepted analytics", n(report.totals.visitors)], ["Newsletter opens / clicks", `${n(report.totals.opens)} / ${n(report.totals.mailClicks)}`]] as const).map(([l, v]) => <div key={l}><div style={{ fontSize: 22, fontWeight: 800, color: "var(--text)" }}>{v}</div><div style={{ fontSize: 13, color: "var(--text-3)" }}>{l}</div></div>)}
                  </div>
                  <div>
                    <div style={lab}>Clicks per day (highest: {n(Math.max(0, ...report.days.map((d) => d.clicks)))})</div>
                    <div role="img" aria-label={`Clicks per day from ${report.from} to ${report.to}`} style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 90, marginTop: 8, borderBottom: "1px solid var(--border-2)" }}>{report.days.map((d) => <div key={d.day} title={`${d.day}: ${d.clicks} clicks, ${d.impressions} impressions`} style={{ flex: 1, minWidth: 1, height: `${(d.clicks / max) * 100}%`, background: "#CC2B21", borderRadius: "2px 2px 0 0" }} />)}</div>
                  </div>
                  <Table head={["Placement", "Impressions", "Clicks", "Click rate"]} rows={report.placements.map((x) => [x.label, x.impressions === null ? "–" : n(x.impressions), n(x.clicks), p(x.rate)])} />
                  <Table head={["Sponsored page", "Page views", "Visitors*"]} rows={report.pages.map((x) => [x.path, n(x.views), n(x.visitors)])} />
                  {report.newsletters.length > 0 && <Table head={["Newsletter", "Recipients", "Opens", "Clicks"]} rows={report.newsletters.map((x) => [`${x.subject} (${x.sentOn})`, n(x.sent), n(x.opens), n(x.clicks)])} />}
                  <p style={{ margin: 0, fontSize: 13, color: "var(--text-3)" }}>* Only visitors who accepted analytics cookies; the real number is higher. Page views, impressions and clicks count everyone.</p>
                </>
              )}
              <div>
                <div style={lab}>Links for this campaign</div>
                <p style={{ margin: "4px 0 8px", fontSize: 13, color: "var(--text-3)" }}>The site and the newsletter use theirs automatically. Copy the others into a feature article or a social media post. They forward to {taggedUrl(c, "feature").split("?")[0]} with campaign tags.</p>
                {c.placements.filter((x) => !SLOTS.includes(x) && x !== "newsletter").map((x) => { const u = `https://www.indiaspora.ch/go/${c.slug}?p=${x}`; return <div key={x} style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", fontSize: 14, color: "var(--text)", marginBottom: 6 }}><span style={{ minWidth: 140 }}>{PLACEMENTS[x].label}</span><code style={{ fontSize: 13, overflowWrap: "anywhere" }}>{u}</code><button style={{ ...btn(), minHeight: 32, padding: "4px 12px" }} onClick={() => navigator.clipboard.writeText(u)}>Copy</button></div>; })}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14, color: "var(--text)", fontVariantNumeric: "tabular-nums" }}>
        <thead><tr>{head.map((h, i) => <th key={h} style={{ textAlign: i ? "right" : "left", padding: "8px 10px", fontSize: 13, color: "var(--text-3)", borderBottom: "1px solid var(--border-2)" }}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, k) => <tr key={k}>{r.map((v, i) => <td key={i} style={{ textAlign: i ? "right" : "left", padding: "8px 10px", borderBottom: "1px solid var(--border)" }}>{v}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
