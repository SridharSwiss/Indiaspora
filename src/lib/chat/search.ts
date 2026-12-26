// Finds the parts of indiaspora.ch that answer a question. Keyword ranking (BM25) over the page index built at release time,
// plus live upcoming events and the devotional library. Server only.
import pages from "./index.json";
import devotional from "../../../public/devotional/index.json";
import { getHomeEvents } from "@/lib/homeEvents";

type Page = { path: string; title: string; desc: string; chunks: { h: string; t: string; m?: 1 }[] };
export type Doc = { path: string; title: string; h: string; t: string; locked: boolean };
export type Hit = Doc & { score: number };

const PAGES = (pages as Page[]).filter((p) => p.title);
export const PAGE_TITLES = new Map<string, string>(PAGES.map((p) => [p.path, p.title]));
export const PAGE_LIST = PAGES.map((p) => `${p.path} — ${p.title}`).join("\n");

const STOP = new Set("a an and are as at be been but by can could do does did for from get give has have how i if in into is it its me my of on or our please should so some tell that the their them there these they this to was we were what when where which who why will with would you your about any also need want know find show list much many swiss switzerland indian india indiaspora website site page link".split(" "));
// Words visitors use → words the pages use
const SYN: Record<string, string> = {
  visa: "permit", shop: "grocery", store: "grocery", supermarket: "grocery", mandir: "temple", kovil: "temple", gurudwara: "gurdwara", rent: "housing", flat: "housing", apartment: "housing", tax: "taxes", doctor: "healthcare", hospital: "healthcare",
  krankenkasse: "insurance", quellensteuer: "source", dtaa: "treaty", ahv: "pension", retirement: "pension", school: "education", kindergarten: "education", job: "jobs", work: "working", remittance: "money", transfer: "sending", licence: "license",
  parent: "parents", mother: "parents", father: "parents", mom: "parents", mum: "parents", dad: "parents", amma: "parents", appa: "parents", movie: "cinema", film: "cinema", bus: "transport", saree: "fashion", clothes: "fashion", caterer: "catering", lawyer: "legal", dentist: "healthcare", mantra: "stotra", priest: "pandit", sbb: "transport", daycare: "childcare", creche: "childcare", garbage: "recycling",
  january: "jan", february: "feb", march: "mar", april: "apr", june: "jun", july: "jul", august: "aug", september: "sep", october: "oct", november: "nov", december: "dec",
  baby: "baby", wife: "spouse", husband: "spouse", citizen: "citizenship", naturalisation: "citizenship", naturalization: "citizenship", kid: "children", child: "children", train: "transport", consulate: "embassy", horoscope: "kundali", diwali: "festival", eat: "restaurant", dosa: "restaurant", biryani: "restaurant", trash: "recycling", waste: "recycling",
};
const stem = (w: string) => (w.length > 4 ? w.replace(/(ies)$/, "y").replace(/(?<=[^s])s$/, "") : w);
export function tokens(s: string): string[] {
  return s.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !STOP.has(w)).map(stem);
}

type Entry = { doc: Doc; tf: Map<string, number>; len: number };
type Index = { entries: Entry[]; df: Map<string, number>; avg: number };
function build(docs: Doc[]): Index {
  const df = new Map<string, number>();
  let total = 0;
  const entries = docs.map((doc) => {
    const tf = new Map<string, number>();
    const add = (s: string, w: number) => { for (const t of tokens(s)) tf.set(t, (tf.get(t) ?? 0) + w); };
    add(doc.t, 1); add(doc.h, 2); add(doc.title, 2); add(doc.path, 2);
    for (const k of tf.keys()) df.set(k, (df.get(k) ?? 0) + 1);
    const len = doc.t.split(/\s+/).length + 10;
    total += len;
    return { doc, tf, len };
  });
  return { entries, df, avg: total / Math.max(1, docs.length) };
}

let fixed: Index | null = null;
function fixedIndex(): Index {
  if (fixed) return fixed;
  const docs: Doc[] = [];
  for (const p of PAGES) {
    for (const c of p.chunks) {
      // Event listings come live from the database, so old copies are left out
      if ((p.path === "/" || p.path === "/events") && c.h !== "FAQ") continue;
      docs.push({ path: p.path, title: p.title, h: c.h, t: c.t, locked: !!c.m });
    }
    if (p.desc) docs.push({ path: p.path, title: p.title, h: "Summary", t: p.desc, locked: false });
  }
  for (const d of (devotional as { items: { id: string; cat: string; title: string; deity: string }[] }).items) {
    docs.push({ path: `/community/spiritual?tab=${d.id.startsWith("bhajan-") ? "bhajans" : "stotras"}&text=${d.id}`, title: d.title, h: `${d.cat}, ${d.deity}`, t: `${d.title}: full text (${d.cat}, deity ${d.deity}) to read on Indiaspora in ten scripts.`, locked: false });
  }
  return (fixed = build(docs));
}

let live: { at: number; index: Index } | null = null;
async function eventIndex(): Promise<Index> {
  if (live && Date.now() - live.at < 600_000) return live.index;
  const events = await getHomeEvents(80).catch(() => []);
  const index = build(events.map((e) => ({
    path: "/events", title: "Upcoming Indian events in Switzerland", h: `Event: ${e.title}`,
    t: `${e.title}. Date: ${e.date}. Place: ${e.location || e.city}. City: ${e.city}. Organiser: ${e.organiser || "see event page"}. ${(e.description || "").slice(0, 280)}`, locked: false,
  })));
  live = { at: Date.now(), index };
  return index;
}

function rank(ix: Index, terms: Map<string, number>): Hit[] {
  const N = ix.entries.length;
  const hits: Hit[] = [];
  for (const e of ix.entries) {
    let s = 0;
    for (const [t, w] of terms) {
      const f = e.tf.get(t);
      if (!f) continue;
      const df = ix.df.get(t) ?? 0;
      s += w * Math.log(1 + (N - df + 0.5) / (df + 0.5)) * ((f * 2.4) / (f + 1.4 * (0.35 + 0.65 * (e.len / ix.avg))));
    }
    if (s > 0) hits.push({ ...e.doc, score: s });
  }
  return hits.sort((a, b) => b.score - a.score);
}

export type Found = { hits: Hit[]; coverage: number };
/** Best passages for a question. `context` (the previous question) counts less; `path` is the page the visitor is reading. */
export async function search(query: string, context = "", path = ""): Promise<Found> {
  const terms = new Map<string, number>();
  const add = (s: string, w: number) => { for (const t of tokens(s)) { terms.set(t, Math.max(terms.get(t) ?? 0, w)); const y = SYN[t]; if (y) terms.set(stem(y), Math.max(terms.get(stem(y)) ?? 0, w * 0.7)); } };
  add(context, 0.35); add(query, 1);
  const own = [...new Set(tokens(query))];
  const ix = fixedIndex();
  const ev = await eventIndex();
  const known = own.filter((t) => ix.df.has(t) || ev.df.has(t) || SYN[t]).length;
  const wantsEvents = /event|festival|diwali|holi|navratri|garba|puja|concert|happening|weekend|celebrat|onam|pongal|ugadi|mela|workshop|sankranti|lohri|republic|new year/i.test(query);
  const ranked = [...rank(ix, terms).map((h) => (h.path === path ? { ...h, score: h.score * 1.25 } : h)), ...rank(ev, terms).map((h) => ({ ...h, score: h.score * (wantsEvents ? 1.3 : 0.6) }))].sort((a, b) => b.score - a.score);
  const per = new Map<string, number>();
  const hits: Hit[] = [];
  for (const h of ranked) {
    const n = per.get(h.path) ?? 0;
    if (n >= (h.path === "/events" ? 7 : 3)) continue;
    per.set(h.path, n + 1);
    hits.push(h);
    if (hits.length >= 10) break;
  }
  // Event questions always see the next live events, soonest first
  if (wantsEvents) {
    const have = new Set(hits.map((h) => h.h));
    const more = ev.entries.map((e) => e.doc).filter((d) => !have.has(d.h));
    const n = 8 - hits.filter((h) => h.h.startsWith("Event: ")).length;
    if (n > 0) hits.push(...more.slice(0, n).map((d) => ({ ...d, score: 0 })));
  }
  return { hits, coverage: own.length ? known / own.length : 0 };
}

const TEXT_LINK = /^\/community\/spiritual\?tab=(stotras|bhajans)(&text=[\w-]+)?$/;
const TEXTS = new Map((devotional as { items: { id: string; title: string }[] }).items.map((d) => [d.id, d.title]));
/** Only real pages of this site pass; returns the page title, or null for anything else. */
export function linkTitle(path: string): string | null {
  if (TEXT_LINK.test(path)) { const id = path.split("&text=")[1]; return id ? TEXTS.get(id) ?? null : PAGE_TITLES.get("/community/spiritual") ?? null; }
  return PAGE_TITLES.get(path) ?? null;
}
