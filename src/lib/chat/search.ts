import "server-only"; // the build fails if this file is ever pulled into browser code
// Finds the parts of indiaspora.ch that answer a question. Keyword ranking (BM25) over the page index built at release time,
// plus live upcoming events and the devotional library. Server only.
import pages from "./index.json";
import devotional from "../../../public/devotional/index.json";
import { getHomeEvents } from "@/lib/homeEvents";
import { getMessages } from "@/lib/i18n/messages";
import type { Locale } from "@/lib/i18n/config";

type Page = { path: string; title: string; desc: string; chunks: { h: string; t: string; m?: 1 }[]; faq?: { q: string; a: string }[] };
export type Doc = { path: string; title: string; h: string; t: string; locked: boolean };
export type Hit = Doc & { score: number };

const PAGES = (pages as Page[]).filter((p) => p.title);
export const PAGE_TITLES = new Map<string, string>(PAGES.map((p) => [p.path, p.title]));
export const PAGE_SUMMARY = new Map<string, string>(PAGES.filter((p) => p.desc).map((p) => [p.path, p.desc]));
export const PAGE_LIST = PAGES.map((p) => `${p.path} — ${p.title}`).join("\n");

const STOP = new Set("a an and are as at be been but by can could do does did for from get give has have how i if in into is it its me my of on or our please should so some tell that the their them there these they this to was we were what when where which who why will with would you your about any also need want know find show list much many swiss switzerland indian india indiaspora website site page link".split(" "));
// Words visitors use → words the pages use
const SYN: Record<string, string> = {
  visa: "permit", shop: "grocery", store: "grocery", supermarket: "grocery", mandir: "temple", kovil: "temple", gurudwara: "gurdwara", rent: "housing", flat: "housing", apartment: "housing", tax: "taxes", doctor: "healthcare", hospital: "healthcare",
  krankenkasse: "insurance", quellensteuer: "source", dtaa: "treaty", ahv: "pension", retirement: "pension", school: "education", kindergarten: "education", job: "jobs", work: "working", remittance: "money", transfer: "sending", licence: "license",
  lonely: "associations", alone: "associations", friend: "associations", meet: "associations", bored: "events", sick: "healthcare", ill: "healthcare", hungry: "restaurant", food: "restaurant", visit: "visiting", parent: "parents", mother: "parents", father: "parents", mom: "parents", mum: "parents", dad: "parents", amma: "parents", appa: "parents", movie: "cinema", film: "cinema", bus: "transport", saree: "fashion", clothes: "fashion", caterer: "catering", lawyer: "legal", dentist: "healthcare", mantra: "stotra", priest: "pandit", sbb: "transport", daycare: "childcare", creche: "childcare", garbage: "recycling",
  baby: "baby", wife: "spouse", husband: "spouse", citizen: "citizenship", naturalisation: "citizenship", naturalization: "citizenship", kid: "children", child: "children", train: "transport", consulate: "embassy", horoscope: "kundali", diwali: "festival", eat: "restaurant", dosa: "restaurant", biryani: "restaurant", trash: "recycling", waste: "recycling",
};
// Events carry short month names
const MONTHS: Record<string, string> = { january: "jan", february: "feb", march: "mar", april: "apr", june: "jun", july: "jul", august: "aug", september: "sep", october: "oct", november: "nov", december: "dec" };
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

const WANTS_EVENTS = /event|(on|happening|in|this|next) (january|february|march|april|may|june|july|august|september|october|november|december|month|week)|festival|diwali|holi|navratri|garba|puja|concert|happening|weekend|celebrat|onam|pongal|ugadi|mela|workshop|sankranti|lohri|republic|new year/i;
// What people say about themselves rather than ask: the page that helps, and the words to search with
const FEELINGS: [RegExp, string, string][] = [
  [/\b(lonely|alone|homesick|friends?|meet (people|indians))\b|einsam|solitaire|seul(e)?\b|अकेला|தனிமை/i, "/community/associations", "associations clubs community"],
  [/\b(hungry|starving|craving)\b|hunger|faim|भूख|பசி/i, "/food/restaurants", "restaurants"],
  [/\b(bored|weekend plans?)\b|langweilig/i, "/events", "upcoming events"],
  [/\b(sick|ill|unwell|need a doctor)\b|krank\b|malade|बीमार/i, "/living/healthcare", "healthcare doctor emergency"],
  [/\b(new here|just (moved|arrived|landed)|newcomer)\b|neu hier|viens d'arriver/i, "/living/first-30-days", "first 30 days arrival checklist"],
];
export const feeling = (q: string) => FEELINGS.find(([re]) => re.test(q));
export type Found = { hits: Hit[]; coverage: number; known: number };
/** Best passages for a question. `context` (the previous question) counts less; `path` is the page the visitor is reading. */
export async function search(query: string, context = "", path = "", member = false): Promise<Found> {
  const terms = new Map<string, number>();
  const add = (s: string, w: number) => { for (const t of tokens(s)) { terms.set(t, Math.max(terms.get(t) ?? 0, w)); const y = SYN[t]; if (y) terms.set(stem(y), Math.max(terms.get(stem(y)) ?? 0, w * 0.7)); } };
  add(context, 0.35); add(query, 1);
  if (/(swiss|schweizer|red) passport|become swiss|swiss nationality/i.test(query)) add("citizenship naturalisation", 1.5);
  if (/\b[LBCG][ -]?(permit|bewilligung|ausweis)|permis [LBCG]\b|permesso [LBCG]\b/i.test(query)) add("permits residence", 1.5);
  const felt = feeling(query);
  if (felt) add(felt[2], 2);
  const own = [...new Set(tokens(query))];
  const ix = fixedIndex();
  const ev = await eventIndex();
  const known = own.filter((t) => ix.df.has(t) || ev.df.has(t) || SYN[t]).length;
  const evTerms = new Map(terms);
  for (const [t, w] of terms) if (MONTHS[t]) evTerms.set(MONTHS[t], w * 1.5);
  const wantsEvents = WANTS_EVENTS.test(query);
  // A city or subject named in the question that is also in a page's address points to that page
  const named = (p: string) => own.some((t) => t.length > 3 && p.split("?")[0].includes(t));
  const titled = (t: string) => { const w = tokens(t); return own.some((x) => w.includes(x) && !/^(zurich|geneva|basel|bern|lausanne)$/.test(x)); };
  const ranked = [...rank(ix, terms).map((h) => ({ ...h, score: h.score * (h.path === path ? 1.25 : 1) * (named(h.path) ? 1.3 : 1) * (titled(h.title) ? 1.2 : 1) })), ...rank(ev, evTerms).map((h) => ({ ...h, score: h.score * (wantsEvents ? 1.3 : 0.6) }))].sort((a, b) => b.score - a.score);
  const per = new Map<string, number>();
  const hits: Hit[] = [];
  let shut = 0; // members-only passages only show their heading to visitors, so they do not use up the places
  for (const h of ranked) {
    if (h.locked && !member) { if (shut < 4 && h.score > (ranked[0]?.score ?? 0) * 0.45) { shut++; hits.push(h); } continue; }
    const n = per.get(h.path) ?? 0;
    if (n >= (h.path === "/events" ? 7 : 3)) continue;
    per.set(h.path, n + 1);
    hits.push(h);
    if (hits.length - shut >= 6) break;
  }
  // Event questions always see the next live events, soonest first
  if (wantsEvents) {
    const have = new Set(hits.map((h) => h.h));
    const more = ev.entries.map((e) => e.doc).filter((d) => !have.has(d.h));
    const n = 8 - hits.filter((h) => h.h.startsWith("Event: ")).length;
    if (n > 0) hits.push(...more.slice(0, n).map((d) => ({ ...d, score: 0 })));
  }
  return { hits, coverage: own.length ? known / own.length : 0, known: own.length };
}

const TEXT_LINK = /^\/community\/spiritual\?tab=(stotras|bhajans)(&text=[\w-]+)?$/;
const TEXTS = new Map((devotional as { items: { id: string; title: string }[] }).items.map((d) => [d.id, d.title]));
/** Only real pages of this site pass; returns the page title, or null for anything else. */
export function linkTitle(path: string): string | null {
  if (TEXT_LINK.test(path)) { const id = path.split("&text=")[1]; return id ? TEXTS.get(id) ?? null : PAGE_TITLES.get("/community/spiritual") ?? null; }
  return PAGE_TITLES.get(path) ?? null;
}

// ── Questions in the site's other languages ──
// Every sentence of the site exists in 14 languages. Words that keep appearing in the same sentences are translations of
// each other, which turns a question into English search words. No model call, no waiting.
const SCRIPTS: [Locale, RegExp][] = [["ta", /[\u0b80-\u0bff]/], ["te", /[\u0c00-\u0c7f]/], ["kn", /[\u0c80-\u0cff]/], ["ml", /[\u0d00-\u0d7f]/], ["bn", /[\u0980-\u09ff]/], ["gu", /[\u0a80-\u0aff]/], ["pa", /[\u0a00-\u0a7f]/], ["hi", /[\u0900-\u097f]/]];
/** The language a question is written in, as far as its script (or the site language) tells. */
export function questionLocale(q: string, site: Locale): Locale {
  if (site === "mr" && /[\u0900-\u097f]/.test(q)) return "mr";
  return SCRIPTS.find(([, re]) => re.test(q))?.[0] ?? site;
}
const parts = (s: string) => (s.toLowerCase().replace(/<[^>]+>|\{\w+\}/g, " ").match(/[\p{L}\p{M}\p{N}]+/gu) ?? []).filter((w) => w.length > 2).map((w) => w.slice(0, 6));
type Phrases = { n: number; byWord: Map<string, number[]>; en: string[][]; enDf: Map<string, number> };
const phrases = new Map<Locale, Phrases>();
async function phrasesOf(l: Locale): Promise<Phrases> {
  const had = phrases.get(l);
  if (had) return had;
  const p: Phrases = { n: 0, byWord: new Map(), en: [], enDf: new Map() };
  for (const [en, t] of Object.entries(await getMessages(l))) {
    const w = new Set(parts(t)), e = [...new Set(tokens(en))];
    if (!w.size || !e.length || e.length > 50) continue;
    const i = p.n++;
    p.en.push(e);
    for (const x of w) { const list = p.byWord.get(x); if (list) list.push(i); else p.byWord.set(x, [i]); }
    for (const x of e) p.enDf.set(x, (p.enDf.get(x) ?? 0) + 1);
  }
  phrases.set(l, p);
  return p;
}
/** English search words for a question: for each of its words, the English words that keep appearing in the same sentences. */
const EVENT_WORDS = /veranstaltung|anlässe|événement|evenement|manifestation|event[io]|occurrenz|कार्यक्रम|निकट.*उत्सव|நிகழ்வு|కార్యక్రమ|പരിപാടി|অনুষ্ঠান|કાર્યક્રમ|ಕಾರ್ಯಕ್ರಮ|ਸਮਾਗਮ/i;
const PLACES: [string, RegExp][] = [["Zurich", /z(ü|u)rich|zurigo|turitg|ज़?्?यूरिख/i], ["Geneva", /gen(f|(è|e)v[ea])|ginevra/i], ["Basel", /basel|b(â|a)le|basilea/i], ["Bern", /\bbern[ea]?\b/i], ["Lausanne", /lausanne|losanna/i]];
export async function toEnglish(q: string, l: Locale): Promise<string> {
  const places = PLACES.filter(([, re]) => re.test(q)).map(([p]) => p).join(" ");
  if (EVENT_WORDS.test(q)) return `upcoming events ${places}`.trim();
  const p = await phrasesOf(l);
  const out: string[] = q.match(/[A-Za-z][A-Za-z-]+/g) ?? [];
  for (const w of new Set(parts(q))) {
    const where = p.byWord.get(w);
    if (!where || where.length > p.n * 0.12) continue; // unknown, or a filler word
    const together = new Map<string, number>();
    for (const i of where) for (const e of p.en[i]) together.set(e, (together.get(e) ?? 0) + 1);
    // Short sentences and strong pairs decide (Dice coefficient)
    const best = [...together].map(([e, n]) => [e, (2 * n) / (where.length + p.enDf.get(e)!)] as const).sort((a, b) => b[1] - a[1]);
    for (const [e, d] of best.slice(0, 2)) if (d > 0.2 && d >= best[0][1] * 0.6) out.push(e);
  }
  return [...new Set([...out, ...places.split(" ").filter(Boolean)])].join(" ");
}

// ── Answers without a model ──
// Used when the AI service is down: the next events, or a question and answer written on one of our pages.
type Faq = { q: string; a: string; path: string; words: string[] };
const FAQS: Faq[] = PAGES.flatMap((p) => (p.faq ?? []).map((f) => ({ ...f, path: p.path, words: [...new Set(tokens(f.q))] })));
const FAQ_DF = new Map<string, number>();
for (const f of FAQS) for (const w of f.words) FAQ_DF.set(w, (FAQ_DF.get(w) ?? 0) + 1);

export function writtenAnswer(query: string): Faq | null {
  const own = [...new Set(tokens(query))];
  if (own.length < 2) return null; // one word names a subject, not a question: its page answers better
  const idf = (w: string) => Math.log(1 + FAQS.length / (FAQ_DF.get(w) ?? 0.5));
  const total = own.reduce((n, w) => n + idf(w), 0);
  let best: Faq | null = null, top = 0;
  for (const f of FAQS) {
    const hit = own.filter((w) => f.words.includes(w) || (SYN[w] && f.words.includes(stem(SYN[w])))).reduce((n, w) => n + idf(w), 0) / total;
    const share = f.words.filter((w) => own.includes(w) || own.some((o) => SYN[o] && stem(SYN[o]) === w)).length / f.words.length;
    const s = hit * 0.6 + share * 0.4;
    if (hit >= 0.66 && share >= 0.4 && s > top) { top = s; best = f; }
  }
  return best;
}
export async function nextEvents(query: string, n = 4): Promise<string | null> {
  if (!WANTS_EVENTS.test(query)) return null;
  const all = await getHomeEvents(80).catch(() => []);
  const own = tokens(query).filter((t) => !/^(event|festival|indian|upcoming|coming|next)/.test(t));
  const has = (s: string, t: string) => s.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").includes(t);
  const month = own.find((t) => MONTHS[t]), city = own.find((t) => all.some((e) => has(e.city, t)));
  const subject = own.filter((t) => t !== month && t !== city && !/^\d+$|^(stand|happen|weekend|week|month|celebrat|date|take|place)/.test(t));
  // Every part of the question has to fit: a garba in Basel is not answered with another event in Basel
  const list = all.filter((e) => (!month || has(e.date, MONTHS[month])) && (!city || has(`${e.city} ${e.location}`, city)) && (!subject.length || subject.some((t) => has(`${e.title} ${e.category} ${e.description}`, t)))).slice(0, n);
  return list.length ? list.map((e) => `- **${e.title.replace(/[*_]+|\p{Extended_Pictographic}/gu, "").trim()}**: ${e.date}${/^switzerland$/i.test(e.city) ? "" : `, ${e.city}`}`).join("\n") : null;
}
