"use client";

import { useTr } from "@/lib/i18n/client";
import { rich } from "@/lib/i18n/rich";

/**
 * "Key facts" box: short, dated, sourced statements that people and AI assistants can quote.
 * Each fact is one whole sentence (tr key) and links to its official source.
 * <KeyFacts checked="2026-12-05" facts={[{ text: "The 2026 pillar 3a limit is CHF 7,258 for employees with a pension fund.", source: "https://www.bsv.admin.ch/..." }]} />
 */
export type Fact = { text: string; source?: string; sourceLabel?: string };

export default function KeyFacts({ facts, checked, title = "Key facts" }: { facts: Fact[]; checked?: string; title?: string }) {
  const { tr, locale } = useTr();
  const date = checked ? new Date(checked + "T00:00:00Z").toLocaleDateString(locale === "en" ? "en-GB" : locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : null;
  return (
    <aside className="rounded-2xl p-5 sm:p-6" style={{ background: "var(--surface)", border: "1px solid var(--border-2)", borderLeft: "4px solid var(--in)" }} aria-label={tr(title)}>
      <p className="text-xs font-bold uppercase" style={{ letterSpacing: "0.08em", color: "var(--in)" }}>{tr(title)}</p>
      <ul className="mt-3 space-y-2 text-sm" style={{ color: "var(--text)", lineHeight: 1.6 }}>
        {facts.map((f) => (
          <li key={f.text} className="flex gap-2">
            <span aria-hidden style={{ color: "var(--in)" }}>•</span>
            <span>
              {rich(tr(f.text), { b: (c) => <strong>{c}</strong> })}
              {f.source && <> <a href={f.source} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-2)", textDecoration: "underline", textUnderlineOffset: 2, fontSize: 12 }}>{f.sourceLabel ?? new URL(f.source).hostname.replace(/^www\./, "")}</a></>}
            </span>
          </li>
        ))}
      </ul>
      {date && <p suppressHydrationWarning className="text-xs mt-4" style={{ color: "var(--text-3, var(--text-2))" }}>{tr("Last checked against official sources: {date}", { date })}</p>}
    </aside>
  );
}
