"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, MapPin, Phone, Globe, Mail, Share2, Flag, MessageCircle } from "lucide-react";
import { useTr } from "@/lib/i18n/client";
import { MARKET_CATEGORIES, MARKET_CITIES, waNumber, type MarketListing } from "@/lib/market";
import { opt } from "@/lib/img";

const NEW_DAYS = 21;
const GRADS = ["#f97316,#db2777", "#8b5cf6,#06b6d4", "#10b981,#84cc16", "#f59e0b,#ef4444", "#3b82f6,#a855f7", "#ec4899,#f59e0b"];

export default function MarketBrowser({ listings }: { listings: MarketListing[] }) {
  const { tr, href } = useTr();
  const [cat, setCat] = useState("all");
  const [city, setCity] = useState("all");
  const [lang, setLang] = useState("all");
  const [q, setQ] = useState("");

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const l of listings) c[l.category] = (c[l.category] ?? 0) + 1;
    return c;
  }, [listings]);
  const langs = useMemo(() => [...new Set(listings.flatMap((l) => l.languages))].sort(), [listings]);
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return listings.filter((l) =>
      (cat === "all" || l.category === cat) &&
      (city === "all" || l.city === city || (l.areas ?? "").toLowerCase().includes(city.toLowerCase())) &&
      (lang === "all" || l.languages.includes(lang)) &&
      (!s || [l.name, l.tagline, l.description, l.areas, ...(l.services ?? [])].join(" ").toLowerCase().includes(s)));
  }, [listings, cat, city, lang, q]);

  const control = { background: "var(--surface)", border: "1px solid var(--border-2)", color: "var(--text)", borderRadius: 14, minHeight: 46 } as const;
  const catOf = (id: string) => MARKET_CATEGORIES.find((c) => c.id === id) ?? MARKET_CATEGORIES[MARKET_CATEGORIES.length - 1];

  return (
    <section aria-label={tr("Browse Apna Market")}>
      {/* Category chips */}
      <div className="market-chips flex gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible pb-1 -mx-1 px-1" role="group" aria-label={tr("Categories")} style={{ scrollbarWidth: "none" }}>
        {[{ id: "all", emoji: "🌈", label: "All" }, ...MARKET_CATEGORIES].map((c) => {
          const on = cat === c.id;
          const n = c.id === "all" ? listings.length : counts[c.id] ?? 0;
          return (
            <button key={c.id} type="button" onClick={() => setCat(c.id)} aria-pressed={on}
              className="shrink-0 inline-flex items-center gap-2 px-4 rounded-full text-sm font-semibold transition-transform active:scale-95"
              style={{ minHeight: 44, background: on ? "var(--text)" : "var(--surface)", color: on ? "var(--bg)" : "var(--text)", border: `1px solid ${on ? "var(--text)" : "var(--border-2)"}` }}>
              <span aria-hidden className="text-lg">{c.emoji}</span>{tr(c.label)}{n > 0 && <span style={{ opacity: 0.6 }}>· {n}</span>}
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="grid gap-3 mt-4 md:grid-cols-[1fr_200px_200px]">
        <div className="relative">
          <Search size={18} aria-hidden style={{ position: "absolute", left: 14, top: 14, color: "var(--text-3)" }} />
          <label htmlFor="m-q" className="sr-only">{tr("Search")}</label>
          <input id="m-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tr("Try: biryani, IKEA assembly, airport, mehndi…")} className="w-full pl-11 pr-3 text-sm" style={control} />
        </div>
        <div>
          <label htmlFor="m-city" className="sr-only">{tr("City")}</label>
          <select id="m-city" value={city} onChange={(e) => setCity(e.target.value)} className="w-full px-3 text-sm" style={control}>
            <option value="all">📍 {tr("All cities")}</option>
            {MARKET_CITIES.filter((c) => c !== "Other").map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="m-lang" className="sr-only">{tr("Language")}</label>
          <select id="m-lang" value={lang} onChange={(e) => setLang(e.target.value)} className="w-full px-3 text-sm" style={control}>
            <option value="all">🗣️ {tr("Any language")}</option>
            {langs.map((l) => <option key={l} value={l}>{tr(l)}</option>)}
          </select>
        </div>
      </div>

      {/* Results */}
      <p className="text-sm mt-5 mb-4" role="status" style={{ color: "var(--text-2)" }}>{tr("{n} listings", { n: shown.length })}</p>
      {shown.length === 0 ? (
        <div className="rounded-3xl p-10 text-center" style={{ background: "var(--surface)", border: "1px dashed var(--border-2)" }}>
          <p className="text-4xl" aria-hidden>🪔</p>
          <p className="text-lg font-bold mt-2" style={{ color: "var(--text)" }}>{listings.length ? tr("Nothing here yet for this search.") : tr("Apna Market is just opening.")}</p>
          <p className="mt-1" style={{ color: "var(--text-2)" }}>{tr("Know someone who cooks, fixes, drives or teaches? Be the first: listing is free.")}</p>
          <Link href={href("/community/market/submit")} className="inline-flex mt-4 px-5 items-center rounded-full font-bold text-white" style={{ minHeight: 46, background: "linear-gradient(135deg,#f97316,#db2777)" }}>{tr("List a business for free")}</Link>
        </div>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((l, i) => <Card key={l.id} l={l} grad={GRADS[i % GRADS.length]} cat={catOf(l.category)} />)}
        </ul>
      )}
    </section>
  );
}

function Card({ l, grad, cat }: { l: MarketListing; grad: string; cat: (typeof MARKET_CATEGORIES)[number] }) {
  const { tr } = useTr();
  const [reported, setReported] = useState(false);
  const wa = waNumber(l.whatsapp);
  const isNew = l.approved_at && Date.now() - new Date(l.approved_at).getTime() < NEW_DAYS * 864e5;
  const msg = encodeURIComponent(tr("Hi {name}, I found you on Indiaspora's Apna Market and would like to know more.", { name: l.name }));
  const share = async () => {
    const url = `${location.origin}${location.pathname}#${l.id}`;
    const text = `${l.name}: ${l.tagline ?? ""}`;
    if (navigator.share) { try { await navigator.share({ title: l.name, text, url }); return; } catch { return; } }
    window.open(`https://wa.me/?text=${encodeURIComponent(text + " " + url)}`, "_blank", "noopener");
  };
  const report = async () => {
    if (reported || !confirm(tr("Report this listing as wrong, closed or inappropriate?"))) return;
    await fetch("/api/market/report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: l.id }) });
    setReported(true);
  };
  const btn = "inline-flex items-center justify-center gap-1.5 px-3.5 rounded-full text-sm font-semibold";

  return (
    <li id={l.id} className="rounded-3xl overflow-hidden flex flex-col" style={{ background: "var(--surface)", border: "1px solid var(--border-2)", scrollMarginTop: 96 }}>
      <div className="relative aspect-[16/10]" style={{ background: `linear-gradient(135deg,${grad})` }}>
        {l.image_url
          ? <img src={opt(l.image_url, 640)} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
          : <img src={opt(`/images/market/${cat.id}.webp`, 640)} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />}
        <span className="absolute left-3 top-3 px-3 py-1 rounded-full text-xs font-bold" style={{ background: "rgba(255,255,255,0.92)", color: "#1a1410" }}>{cat.emoji} {tr(cat.label)}</span>
        {isNew && <span className="absolute right-3 top-3 px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: "#16a34a" }}>{tr("New")}</span>}
      </div>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="text-lg font-bold leading-snug" style={{ color: "var(--text)" }}>{l.name}</h3>
          {l.tagline && <p className="text-sm mt-1" style={{ color: "var(--text-2)" }}>{l.tagline}</p>}
        </div>
        {l.description && <p className="text-sm" style={{ color: "var(--text-2)" }}>{l.description}</p>}
        {l.services?.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {l.services.map((s) => <li key={s} className="text-xs px-2.5 py-1 rounded-full" style={{ background: "var(--surface-2)", color: "var(--text)" }}>{s}</li>)}
          </ul>
        )}
        <div className="text-sm space-y-1" style={{ color: "var(--text-2)" }}>
          {(l.city || l.areas) && <p className="flex items-start gap-1.5"><MapPin size={15} className="mt-0.5 shrink-0" aria-hidden />{[l.city, l.areas].filter(Boolean).join(" · ")}</p>}
          {l.languages?.length > 0 && <p>🗣️ {l.languages.map((x) => tr(x)).join(", ")}</p>}
          {l.price_note && <p>💰 {l.price_note}</p>}
        </div>
        <div className="flex flex-wrap gap-2 mt-auto pt-2">
          {wa && <a href={`https://wa.me/${wa}?text=${msg}`} target="_blank" rel="noopener noreferrer" className={btn} style={{ minHeight: 40, background: "#25D366", color: "#05361b" }}><MessageCircle size={16} aria-hidden />WhatsApp</a>}
          {l.phone && <a href={`tel:${l.phone.replace(/\s/g, "")}`} className={btn} style={{ minHeight: 40, border: "1px solid var(--border-2)", color: "var(--text)" }}><Phone size={15} aria-hidden />{tr("Call")}</a>}
          {l.email && <a href={`mailto:${l.email}`} className={btn} style={{ minHeight: 40, border: "1px solid var(--border-2)", color: "var(--text)" }}><Mail size={15} aria-hidden />{tr("Email")}</a>}
          {l.website && <a href={l.website} target="_blank" rel="noopener noreferrer" className={btn} style={{ minHeight: 40, border: "1px solid var(--border-2)", color: "var(--text)" }}><Globe size={15} aria-hidden />{tr("Website")}</a>}
          <button type="button" onClick={share} className={btn} aria-label={tr("Share {name}", { name: l.name })} style={{ minHeight: 40, border: "1px solid var(--border-2)", color: "var(--text)" }}><Share2 size={15} aria-hidden /></button>
        </div>
        <button type="button" onClick={report} className="self-start text-xs inline-flex items-center gap-1" style={{ color: "var(--text-3)", minHeight: 28 }}>
          <Flag size={12} aria-hidden />{reported ? tr("Thanks, we will check it.") : tr("Report listing")}
        </button>
      </div>
    </li>
  );
}
