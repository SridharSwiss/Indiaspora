"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import { useTr } from "@/lib/i18n/client";
import { SCRIPTS, toScript, type Script } from "@/lib/panchang/script";
import { Card, useP } from "./shared";

type Item = { id: string; cat: string; title: string; titleDeva: string; deity: string; review: boolean; n: number; poet?: string };
type Doc = Item & { about?: string; source?: string; sections: { t?: string; d: string[]; r?: string[] }[] };
type Index = { source: string; version: string; license: string; items: Item[] };

const CATS = ["aarti", "chalisa", "stotra", "mantra", "ashtottara", "sahasranama", "sukta", "prayer"] as const;
const cap = (s: string) => s.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

/** mode "stotras": every text except bhajans; mode "bhajans": only bhajans (cat "bhajan"). */
export default function StotraLibrary({ textId, onOpen, mode = "stotras" }: { textId: string | null; onOpen: (id: string | null) => void; mode?: "stotras" | "bhajans" }) {
  const { tr } = useTr();
  const p = useP();
  const [index, setIndex] = useState<Index | null>(null);
  const [failed, setFailed] = useState(false);
  const [cat, setCat] = useState<string>("all");
  const [deity, setDeity] = useState("all");
  const [q, setQ] = useState("");

  useEffect(() => {
    fetch("/devotional/index.json").then((r) => (r.ok ? r.json() : Promise.reject())).then(setIndex).catch(() => setFailed(true));
  }, []);

  const catLabel: Record<string, string> = {
    all: tr("All"), aarti: tr("Aartis"), chalisa: tr("Chalisas"), stotra: tr("Stotras"), mantra: tr("Mantras"),
    ashtottara: tr("108 names"), sahasranama: tr("1000 names"), sukta: tr("Vedic suktas"), prayer: tr("Daily prayers"),
  };
  const bhajans = mode === "bhajans";
  const items = useMemo(() => (index?.items ?? []).filter((i) => (bhajans ? i.cat === "bhajan" : i.cat !== "bhajan")), [index, bhajans]);
  const deities = useMemo(() => [...new Set(items.map((i) => i.deity))].sort(), [items]);
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return items.filter((i) => (cat === "all" || i.cat === cat) && (deity === "all" || i.deity === deity) && (!s || i.title.toLowerCase().includes(s) || i.titleDeva.includes(q.trim()) || i.deity.includes(s) || (i.poet ?? "").toLowerCase().includes(s)));
  }, [items, cat, deity, q]);
  const control = { background: "var(--surface)", border: "1px solid var(--border-2)", color: "var(--text)", borderRadius: 12, minHeight: 44 } as const;

  if (textId) return <Reader id={textId} onBack={() => onOpen(null)} />;
  if (failed) return <Card><p className="text-sm" style={{ color: "var(--text-2)" }}>{tr("The text library could not be loaded. Please try again.")}</p></Card>;

  return (
    <div>
      <p className="text-sm mb-4" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
        {bhajans
          ? tr("{n} traditional bhajans by poet-saints such as Meerabai, Tulsidas, Surdas and Kabir, shown in the script you choose. Pick a bhajan to read it.", { n: items.length })
          : tr("{n} texts, each stored once in Devanagari and shown in the script you choose. Pick a text to read it.", { n: items.length || 104 })}
      </p>
      <div className="grid gap-3 md:grid-cols-[1fr_auto]">
        <div className="relative">
          <Search size={18} aria-hidden style={{ position: "absolute", left: 12, top: 13, color: "var(--text-3)" }} />
          <label htmlFor="s-q" className="sr-only">{tr("Search texts")}</label>
          <input id="s-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tr("Search texts")} className="w-full pl-10 pr-3 text-sm" style={control} />
        </div>
        <div>
          <label htmlFor="s-deity" className="sr-only">{tr("Deity")}</label>
          <select id="s-deity" value={deity} onChange={(e) => setDeity(e.target.value)} className="w-full px-3 text-sm" style={control}>
            <option value="all">{tr("All deities")}</option>
            {deities.map((d) => <option key={d} value={d}>{cap(d)}</option>)}
          </select>
        </div>
      </div>
      {bhajans ? <div className="my-4" /> : <div className="flex flex-wrap gap-2 my-4">
        {["all", ...CATS].map((c) => (
          <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c} className="px-4 text-sm font-semibold rounded-full"
            style={{ minHeight: 40, background: cat === c ? "var(--in)" : "var(--surface)", color: cat === c ? "#fff" : "var(--text-2)", border: `1px solid ${cat === c ? "var(--in)" : "var(--border-2)"}` }}>
            {catLabel[c]}{c !== "all" && items.length ? ` · ${items.filter((i) => i.cat === c).length}` : ""}
          </button>
        ))}
      </div>}
      {!index && <p className="text-sm" role="status" style={{ color: "var(--text-2)" }}>{tr("Loading texts…")}</p>}
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((i) => (
          <li key={i.id}>
            <button type="button" onClick={() => onOpen(i.id)} className="w-full text-left rounded-2xl p-4 card-hover" style={{ background: "var(--surface)", border: "1px solid var(--border-2)" }}>
              <span className="block text-xs font-bold uppercase" style={{ letterSpacing: "0.08em", color: "var(--in)" }}>{bhajans ? (i.poet ?? tr("Traditional")) : catLabel[i.cat]}</span>
              <span className="block text-lg font-semibold mt-1" style={{ color: "var(--text)" }}>{p.script === "latin" ? i.title : toScript(i.titleDeva, p.script, p.translit)}</span>
              <span className="block text-sm" lang={p.script === "latin" ? "hi" : undefined} style={{ color: "var(--text-2)" }}>{p.script === "latin" ? i.titleDeva : i.title}</span>
            </button>
          </li>
        ))}
      </ul>
      {index && !shown.length && <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr("No text matches your search.")}</p>}
      {index && bhajans && (
        <p className="text-xs mt-6" style={{ color: "var(--text-3)" }}>
          {tr("Only traditional bhajans that are in the public domain, each checked against a published edition; the source is shown with every text. Other scripts are produced by automatic transliteration.")}
        </p>
      )}
      {index && !bhajans && (
        <p className="text-xs mt-6" style={{ color: "var(--text-3)" }}>
          {tr("Texts come from the open-source package hindu-devotional-texts (MIT licence), version {v}. Other scripts are produced by automatic transliteration.", { v: index.version })}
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

  useEffect(() => {
    setDoc(null); setFailed(false);
    if (!/^[a-z0-9-]+$/.test(id)) { setFailed(true); return; }
    fetch(`/devotional/${id}.json`).then((r) => (r.ok ? r.json() : Promise.reject())).then(setDoc).catch(() => setFailed(true));
  }, [id]);

  const control = { background: "var(--surface)", border: "1px solid var(--border-2)", color: "var(--text)", borderRadius: 12, minHeight: 44 } as const;
  const verse = (s: Doc["sections"][number], i: number) =>
    p.script === "latin" && s.r?.[i] ? s.r[i] : toScript(s.d[i], p.script, p.translit);

  return (
    <article>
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
          {doc.review && <p className="text-xs text-center" style={{ color: "var(--text-3)" }}>{tr("The source marks this text as still under review against printed editions.")}</p>}
        </div>
      )}
    </article>
  );
}
