"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useTr } from "@/lib/i18n/client";

export type CatSection = { id: string; label: string; cats: { id: string; label: string }[] };
const PAGE = 6;

/**
 * No-scroll browser for the devotional guide. The server renders every section and table (so search engines and
 * translations see all of it); this component shows one table at a time: section tabs, group chips, six rows a page.
 * A search runs over the whole guide and jumps to the first table with a match.
 */
export default function CatalogueBrowser({ sections, total, children }: { sections: CatSection[]; total: number; children: ReactNode }) {
  const { tr } = useTr();
  const root = useRef<HTMLDivElement>(null);
  const [sec, setSec] = useState(sections[0].id);
  const [cat, setCat] = useState(sections[0].cats[0].id);
  const [page, setPage] = useState(0);
  const [q, setQ] = useState("");
  const [counts, setCounts] = useState<Record<string, number>>({});
  const order = useMemo(() => sections.flatMap((s) => s.cats.map((c) => ({ sec: s.id, cat: c.id }))), [sections]);

  const pickSec = (id: string) => { const s = sections.find((x) => x.id === id)!; setSec(id); setCat((s.cats.find((c) => !q.trim() || counts[c.id]) ?? s.cats[0]).id); setPage(0); };
  const pickCat = (id: string) => { setCat(id); setPage(0); };

  // Count matches in every table; when the open table has none, jump to the first one that does.
  useEffect(() => {
    const v = q.trim().toLowerCase();
    const c: Record<string, number> = {};
    root.current?.querySelectorAll<HTMLElement>("[data-cat]").forEach((b) => {
      const rows = [...b.querySelectorAll<HTMLTableRowElement>("tbody tr")];
      c[b.dataset.cat!] = rows.length ? rows.filter((r) => !v || (r.textContent ?? "").toLowerCase().includes(v)).length : v ? 0 : 1;
    });
    setCounts(c);
    setPage(0);
    if (v && !c[cat]) { const hit = order.find((o) => c[o.cat]); if (hit) { setSec(hit.sec); setCat(hit.cat); } }
  }, [q]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const v = q.trim().toLowerCase();
    root.current?.querySelectorAll<HTMLElement>("[data-sec]").forEach((s) => { s.style.display = s.dataset.sec === sec ? "" : "none"; });
    root.current?.querySelectorAll<HTMLElement>("[data-cat]").forEach((b) => {
      const on = b.dataset.cat === cat;
      b.style.display = on ? "" : "none";
      if (!on) return;
      let i = 0;
      b.querySelectorAll<HTMLTableRowElement>("tbody tr").forEach((r) => {
        const m = !v || (r.textContent ?? "").toLowerCase().includes(v);
        r.style.display = m && i >= page * PAGE && i < (page + 1) * PAGE ? "" : "none";
        if (m) i++;
      });
    });
  }, [sec, cat, page, q]);

  const searching = q.trim() !== "";
  const found = Object.values(counts).reduce((a, b) => a + b, 0);
  const secCount = (s: CatSection) => s.cats.reduce((a, c) => a + (counts[c.id] ?? 0), 0);
  const current = sections.find((s) => s.id === sec)!;
  const pages = Math.max(1, Math.ceil((counts[cat] ?? 0) / PAGE));
  const chip = (on: boolean, empty: boolean) => ({ minHeight: 40, background: on ? "var(--in)" : "var(--surface)", color: on ? "#fff" : "var(--text-2)", border: `1px solid ${on ? "var(--in)" : "var(--border-2)"}`, opacity: empty && !on ? 0.45 : 1 }) as const;
  const nav = { minHeight: 40, minWidth: 40, background: "var(--surface)", border: "1px solid var(--border-2)", color: "var(--text)" } as const;

  return (
    <div ref={root} className="space-y-4">
      <div className="flex items-center gap-3 rounded-2xl px-4" style={{ background: "var(--surface)", border: "1px solid var(--border-2)" }}>
        <Search size={18} aria-hidden style={{ color: "var(--text-2)" }} />
        <label htmlFor="catalogue-q" className="sr-only">{tr("Search the whole guide")}</label>
        <input id="catalogue-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off"
          placeholder={tr("Search the whole guide: Lakshmi, Shankara, Ekadashi…")}
          className="flex-1 min-w-0 bg-transparent outline-none text-base" style={{ color: "var(--text)", minHeight: 48 }} />
        <span className="text-sm shrink-0" aria-live="polite" style={{ color: "var(--text-2)" }}>
          {searching ? tr("{n} of {total} entries", { n: found, total }) : tr("{total} entries", { total })}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl" role="tablist" aria-label={tr("Sections of the guide")} style={{ background: "var(--surface-2)", border: "1px solid var(--border-2)" }}>
        {sections.map((s) => {
          const empty = searching && !secCount(s);
          return (
            <button key={s.id} type="button" role="tab" aria-selected={sec === s.id} disabled={empty} onClick={() => pickSec(s.id)}
              className="inline-flex items-center gap-1.5 px-3.5 rounded-xl text-sm font-semibold transition-colors"
              style={{ minHeight: 40, background: sec === s.id ? "var(--in)" : "transparent", color: sec === s.id ? "#fff" : "var(--text-2)", opacity: empty ? 0.45 : 1 }}>
              {s.label}{searching && secCount(s) > 0 && <span className="text-xs" style={{ opacity: 0.8 }}>{secCount(s)}</span>}
            </button>
          );
        })}
      </div>

      {current.cats.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {current.cats.map((c) => {
            const empty = searching && !counts[c.id];
            return (
              <button key={c.id} type="button" aria-pressed={cat === c.id} disabled={empty} onClick={() => pickCat(c.id)}
                className="inline-flex items-center gap-1.5 px-3.5 rounded-full text-sm font-semibold" style={chip(cat === c.id, empty)}>
                {c.label}{searching && (counts[c.id] ?? 0) > 0 && <span className="text-xs" style={{ opacity: 0.8 }}>{counts[c.id]}</span>}
              </button>
            );
          })}
        </div>
      )}

      {searching && found === 0 && <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr("Nothing in the guide matches this search.")}</p>}

      <div>{children}</div>

      {pages > 1 && (
        <div className="flex items-center justify-end gap-3">
          <button type="button" onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0} aria-label={tr("Previous page")} className="inline-flex items-center justify-center rounded-full" style={{ ...nav, opacity: page === 0 ? 0.4 : 1 }}><ChevronLeft size={18} aria-hidden /></button>
          <span className="text-sm" style={{ color: "var(--text-2)", fontVariantNumeric: "tabular-nums" }}>{tr("Page {n} of {total}", { n: page + 1, total: pages })}</span>
          <button type="button" onClick={() => setPage((p) => Math.min(pages - 1, p + 1))} disabled={page >= pages - 1} aria-label={tr("Next page")} className="inline-flex items-center justify-center rounded-full" style={{ ...nav, opacity: page >= pages - 1 ? 0.4 : 1 }}><ChevronRight size={18} aria-hidden /></button>
        </div>
      )}
    </div>
  );
}
