"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { Landmark, BookOpen, Music, CalendarDays } from "lucide-react";
import { useTr } from "@/lib/i18n/client";
import StotraLibrary from "@/components/panchang/StotraLibrary";
import { Ctx, makeClock, makeDates, makeNm, useScriptFont, useTranslit, type PanchangCtx } from "@/components/panchang/shared";
import { LOCALE_SCRIPT, SCRIPTS, type Script } from "@/lib/panchang/script";
import { DEFAULT_PLACE } from "@/lib/panchang/names";
import { todayIso } from "@/lib/panchang/engine";
import type { Locale } from "@/lib/i18n/config";

type TabId = "temples" | "stotras" | "bhajans";

/**
 * Temples page tabs: Temples & centres (server-rendered, passed as children),
 * Stotras & prayers and Bhajans (the devotional library, read in any of ten scripts).
 * The tab and the open text are kept in the address (?tab=…&text=…) so links can be shared.
 */
export default function SpiritualTabs({ temples }: { temples: ReactNode }) {
  const { tr, href, locale } = useTr();
  const [tab, setTab] = useState<TabId>("temples");
  const [textId, setTextId] = useState<string | null>(null);
  const [script, setScriptState] = useState<Script>(LOCALE_SCRIPT[locale as Locale] ?? "latin");
  const [ready, setReady] = useState(false);
  const [hasBhajans, setHasBhajans] = useState(false);
  useEffect(() => {
    fetch("/devotional/index.json").then((r) => r.json()).then((i: { items: { cat: string }[] }) => setHasBhajans(i.items.some((x) => x.cat === "bhajan"))).catch(() => {});
  }, []);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const t = q.get("tab");
    if (t === "stotras" || t === "bhajans") setTab(t);
    if (q.get("text")) { setTextId(q.get("text")); if (t !== "bhajans") setTab(q.get("text")!.startsWith("bhajan-") ? "bhajans" : "stotras"); }
    try { const s = localStorage.getItem("panchang.script") as Script | null; if (s && SCRIPTS.some((x) => x.id === s)) setScriptState(s); } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const q = new URLSearchParams();
    if (tab !== "temples") q.set("tab", tab);
    if (tab !== "temples" && textId) q.set("text", textId);
    const s = q.toString();
    window.history.replaceState(null, "", window.location.pathname + (s ? `?${s}` : ""));
  }, [tab, textId, ready]);

  const translit = useTranslit(tab !== "temples");
  const font = useScriptFont(script);
  const ctx = useMemo<PanchangCtx>(() => {
    const today = todayIso(DEFAULT_PLACE.tz);
    return {
      place: DEFAULT_PLACE, date: today, today, script, translit, locale,
      nm: makeNm(script, translit), clock: makeClock(DEFAULT_PLACE.tz, today), ...makeDates(locale),
      goto: () => {},
      setScript: (s: Script) => { setScriptState(s); try { localStorage.setItem("panchang.script", s); } catch {} },
    };
  }, [script, translit, locale]);

  const tabs: { id: TabId; label: string; Icon: typeof Landmark }[] = [
    { id: "temples", label: tr("Temples & centres"), Icon: Landmark },
    { id: "stotras", label: tr("Stotras & prayers"), Icon: BookOpen },
    { id: "bhajans", label: tr("Bhajans"), Icon: Music },
  ].filter((t) => t.id !== "bhajans" || hasBhajans || tab === "bhajans") as { id: TabId; label: string; Icon: typeof Landmark }[];
  const pick = (t: TabId) => { setTab(t); setTextId(null); document.getElementById("spiritual-tabs")?.scrollIntoView({ block: "start" }); };

  return (
    <div id="spiritual-tabs" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8" style={{ scrollMarginTop: 80 }}>
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl" role="tablist" aria-label={tr("Temples, stotras and bhajans")}
        style={{ background: "var(--surface-2)", border: "1px solid var(--border-2)" }}>
        {tabs.map(({ id, label, Icon }) => (
          <button key={id} id={`tab-${id}`} role="tab" type="button" aria-selected={tab === id} aria-controls={`panel-${id}`} onClick={() => pick(id)}
            className="inline-flex items-center gap-2 px-4 rounded-xl text-sm font-semibold transition-colors"
            style={{ minHeight: 44, background: tab === id ? "var(--in)" : "transparent", color: tab === id ? "#fff" : "var(--text-2)" }}>
            <Icon size={16} aria-hidden /> {label}
          </button>
        ))}
        <Link href={href("/panchang")} className="ml-auto inline-flex items-center gap-2 px-4 rounded-xl text-sm font-semibold"
          style={{ minHeight: 44, color: "var(--in)" }}>
          <CalendarDays size={16} aria-hidden /> {tr("Panchang")} →
        </Link>
      </div>

      <div id="panel-temples" role="tabpanel" aria-labelledby="tab-temples" hidden={tab !== "temples"}>{temples}</div>
      {tab !== "temples" && (
        <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} className="py-8" style={{ fontFamily: font }}>
          <Ctx.Provider value={ctx}>
            {!textId && (
              <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
                <div>
                  <h2 className="text-2xl font-bold" style={{ color: "var(--text)" }}>{tab === "bhajans" ? tr("Bhajans") : tr("Stotras & prayers")}</h2>
                  <p className="text-sm mt-1" style={{ color: "var(--text-2)" }}>{tab === "bhajans" ? tr("Devotional songs of the poet-saints, to sing at home or in satsang.") : tr("Aartis, chalisas, stotras, mantras, the 108 and 1000 names, Vedic suktas and daily prayers.")}</p>
                </div>
                <div>
                  <label htmlFor="sp-script" className="block text-xs font-bold mb-1" style={{ color: "var(--text-2)" }}>{tr("Script")}</label>
                  <select id="sp-script" value={script} onChange={(e) => ctx.setScript(e.target.value as Script)} className="px-3 text-sm"
                    style={{ background: "var(--surface)", border: "1px solid var(--border-2)", color: "var(--text)", borderRadius: 12, minHeight: 44 }}>
                    {SCRIPTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                  </select>
                </div>
              </div>
            )}
            <StotraLibrary key={tab} mode={tab === "bhajans" ? "bhajans" : "stotras"} textId={textId} onOpen={(id) => { setTextId(id); requestAnimationFrame(() => document.getElementById("spiritual-tabs")?.scrollIntoView({ block: "start" })); }} />
          </Ctx.Provider>
        </div>
      )}
    </div>
  );
}
