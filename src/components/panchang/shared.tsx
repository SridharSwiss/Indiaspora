"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Place } from "@/lib/panchang/engine";
import { isoDate, localParts, parseIso } from "@/lib/panchang/engine";
import type { Name } from "@/lib/panchang/names";
import { showName, type Script, type Translit } from "@/lib/panchang/script";

export type Tab = "today" | "muhurta" | "month" | "festivals" | "sky" | "kundali" | "library";
/** URL segment of each section: /panchang, /panchang/muhurta, … */
export const TAB_SLUG: Record<Tab, string> = { today: "", muhurta: "muhurta", month: "month", festivals: "festivals", sky: "planets", kundali: "kundali", library: "stotras" };

export type PanchangCtx = {
  place: Place;
  date: string;
  today: string;
  script: Script;
  translit: Translit | null;
  locale: string;
  /** name in the chosen script */
  nm: (name: Name) => string;
  /** clock time in the place's zone; adds the day when it is not the selected date */
  clock: (ms: number | null, base?: string) => string;
  longDate: (iso: string) => string;
  shortDate: (iso: string) => string;
  goto: (date: string, tab?: Tab) => void;
  setScript: (s: Script) => void;
};

export const Ctx = createContext<PanchangCtx | null>(null);
export const useP = () => useContext(Ctx)!;

const pad = (n: number) => String(n).padStart(2, "0");

export function makeClock(tz: string, selected: string) {
  return (ms: number | null, base = selected) => {
    if (ms == null) return "–";
    const p = localParts(ms + 30000, tz); // round to the nearest minute
    const s = `${pad(p.h)}:${pad(p.min)}`;
    return isoDate(p.y, p.m, p.d) === base ? s : `${s} (${p.d}.${p.m}.)`;
  };
}

export const intlLocale = (locale: string) => (locale === "en" ? "en-GB" : `${locale}-u-nu-latn`);

export function makeDates(locale: string) {
  const long = new Intl.DateTimeFormat(intlLocale(locale), { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const short = new Intl.DateTimeFormat(intlLocale(locale), { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
  const ms = (iso: string) => { const { y, m, d } = parseIso(iso); return Date.UTC(y, m - 1, d); };
  return { longDate: (iso: string) => long.format(ms(iso)), shortDate: (iso: string) => short.format(ms(iso)) };
}

export function makeNm(script: Script, translit: Translit | null) {
  return (name: Name) => showName(name, script, translit);
}

/** Loads the transliteration library the first time a non-Latin script (or the text library) needs it. */
export function useTranslit(needed: boolean): Translit | null {
  const [t, setT] = useState<Translit | null>(null);
  useEffect(() => {
    if (!needed || t) return;
    let live = true;
    import("@indic-transliteration/sanscript").then((m) => {
      const S = (m as unknown as { default?: { t: Translit }; t?: Translit });
      const fn = S.default?.t ?? S.t;
      if (live && fn) setT(() => (text: string, from: string, to: string) => fn(text, from, to));
    }).catch(() => {});
    return () => { live = false; };
  }, [needed, t]);
  return t;
}

const FONT: Partial<Record<Script, string>> = {
  devanagari: "Noto+Sans+Devanagari", telugu: "Noto+Sans+Telugu", tamil: "Noto+Sans+Tamil", kannada: "Noto+Sans+Kannada", malayalam: "Noto+Sans+Malayalam",
  bengali: "Noto+Sans+Bengali", gujarati: "Noto+Sans+Gujarati", gurmukhi: "Noto+Sans+Gurmukhi", oriya: "Noto+Sans+Oriya",
};
/** Loads a web font for the chosen script, so the text shows even where the device has no font for it. */
export function useScriptFont(script: Script): string | undefined {
  const fam = FONT[script];
  useEffect(() => {
    if (!fam) return;
    const id = `pfont-${script}`;
    if (document.getElementById(id)) return;
    const l = document.createElement("link");
    l.id = id; l.rel = "stylesheet";
    l.href = `https://fonts.googleapis.com/css2?family=${fam}:wght@400;600&display=swap`;
    document.head.appendChild(l);
  }, [fam, script]);
  return fam ? `"${fam.replace(/\+/g, " ")}", inherit` : undefined;
}

// ── small presentational pieces ──────────────────────────────────────────────
export function Card({ title, children, accent, className = "" }: { title?: string; children: React.ReactNode; accent?: string; className?: string }) {
  return (
    <section className={`rounded-2xl p-5 ${className}`} style={{ background: "var(--surface)", border: "1px solid var(--border-2)", borderTop: accent ? `3px solid ${accent}` : undefined }}>
      {title && <h3 className="text-xs font-bold uppercase mb-3" style={{ letterSpacing: "0.08em", color: accent ?? "var(--in)" }}>{title}</h3>}
      {children}
    </section>
  );
}

export function Row({ label, value, sub }: { label: string; value: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2" style={{ borderTop: "1px solid var(--border)" }}>
      <span className="text-sm" style={{ color: "var(--text-2)" }}>{label}</span>
      <span className="text-sm text-right" style={{ color: "var(--text)" }}>
        <span className="font-semibold whitespace-nowrap">{value}</span>
        {sub && <span className="block text-xs" style={{ color: "var(--text-3)" }}>{sub}</span>}
      </span>
    </div>
  );
}

/** Moon disc. phase = Moon − Sun elongation in degrees (0 new, 180 full). */
export function MoonIcon({ phase, size = 28 }: { phase: number; size?: number }) {
  const r = size / 2 - 1, c = size / 2;
  const k = Math.cos((phase * Math.PI) / 180);
  const waxing = phase < 180;
  const sweep2 = waxing ? (k > 0 ? 0 : 1) : (k > 0 ? 1 : 0);
  const d = `M ${c} ${c - r} A ${r} ${r} 0 0 ${waxing ? 1 : 0} ${c} ${c + r} A ${Math.max(0.01, r * Math.abs(k))} ${r} 0 0 ${sweep2} ${c} ${c - r} Z`;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden style={{ flexShrink: 0 }}>
      <circle cx={c} cy={c} r={r} fill="#2B2620" stroke="var(--border-hi)" strokeWidth="1" />
      <path d={d} fill="#F3E3B3" />
    </svg>
  );
}

export const GOOD = "var(--em)";
export const BAD = "var(--sw)";
