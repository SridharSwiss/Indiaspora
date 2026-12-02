"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { LOCALES, LOCALE_INFO, LOCALE_COOKIE, DEFAULT_LOCALE, isLocale, localizeHref, type Locale } from "@/lib/i18n/config";
import { useTr } from "@/lib/i18n/client";

const GROUPS: { label: string; items: Locale[] }[] = [
  { label: "Swiss languages", items: ["en", "de", "fr", "it", "rm"] },
  { label: "Indian languages", items: LOCALES.filter(l => LOCALE_INFO[l].group === "Indian") },
];

/** Language picker: sets the language cookie and opens the same page under /<locale>. */
export default function LanguageSwitcher({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  const { tr, locale } = useTr();
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDoc); document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const choose = (l: Locale) => {
    document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
    const seg = pathname.split("/")[1];
    const base = isLocale(seg) && seg !== DEFAULT_LOCALE && !pathname.startsWith("/de/indischer-laden") && !pathname.startsWith("/fr/epicerie-indienne")
      ? pathname.slice(seg.length + 1) || "/" : pathname;
    window.location.href = localizeHref(base, l) + window.location.search;
  };

  const color = light ? "rgba(245,237,224,0.95)" : "var(--text)";
  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-haspopup="listbox"
        aria-label={`${tr("Language")}: ${LOCALE_INFO[locale].native}`}
        style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: compact ? "6px 8px" : "7px 10px", minHeight: 36, borderRadius: 8, border: "1px solid transparent", background: "transparent", color, cursor: "pointer", fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}>
        <Globe size={15} aria-hidden />
        {!compact && <span>{LOCALE_INFO[locale].native}</span>}
      </button>
      {open && (
        <div role="listbox" aria-label={tr("Choose language")}
          style={{ position: "absolute", right: 0, top: "calc(100% + 6px)", zIndex: 70, width: 240, maxHeight: "70vh", overflowY: "auto", background: "var(--surface)", border: "1px solid var(--border-2)", borderRadius: 12, boxShadow: "0 12px 32px rgba(0,0,0,0.18)", padding: 8 }}>
          {GROUPS.map(g => (
            <div key={g.label} style={{ marginBottom: 6 }}>
              <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-2)", padding: "6px 8px" }}>{tr(g.label)}</div>
              {g.items.map(l => (
                <button key={l} type="button" role="option" aria-selected={l === locale} lang={LOCALE_INFO[l].hreflang} onClick={() => choose(l)}
                  style={{ display: "flex", justifyContent: "space-between", width: "100%", padding: "8px 10px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 14, textAlign: "left", background: l === locale ? "var(--surface-2)" : "transparent", color: "var(--text)", fontWeight: l === locale ? 700 : 500 }}>
                  <span>{LOCALE_INFO[l].native}</span>
                  <span style={{ fontSize: 11, color: "var(--text-2)" }}>{LOCALE_INFO[l].english}</span>
                </button>
              ))}
            </div>
          ))}
          <p style={{ fontSize: 11, color: "var(--text-2)", padding: "6px 8px", lineHeight: 1.5 }}>{tr("Translations are machine-assisted. English is the authoritative version.")}</p>
        </div>
      )}
    </div>
  );
}
