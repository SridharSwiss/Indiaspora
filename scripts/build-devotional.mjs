// Builds the devotional text library used by /panchang (Stotras tab).
// Source: npm package "hindu-devotional-texts" (MIT) — aartis, chalisas, stotras, mantras,
// ashtottaras, sahasranamas, Vedic suktas and daily prayers, stored once in Devanagari.
// Every other script is produced in the browser by transliteration, so there is ONE source text.
// Usage: node scripts/build-devotional.mjs   → writes public/devotional/index.json + one file per text.
import { mkdirSync, writeFileSync, rmSync, readFileSync } from "fs";
import * as H from "hindu-devotional-texts";

const OUT = "public/devotional";
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const version = JSON.parse(readFileSync("node_modules/hindu-devotional-texts/package.json", "utf8")).version;

const lines = (s) => String(s || "").split("\n").map((x) => x.trim()).filter(Boolean);
const index = [];
function add(cat, src, sections) {
  const clean = sections.filter((s) => s.d.length);
  if (!clean.length) return;
  const id = `${cat}-${src.slug || src.deity}`.replace(/[^a-z0-9-]/g, "");
  const doc = {
    id, cat, title: src.titleEnglish, titleDeva: src.titleSanskrit || src.titleHindi, deity: src.deity || (src.deities || [])[0] || "other",
    review: !!src.reviewPending, about: src.about?.en || "", sections: clean,
  };
  writeFileSync(`${OUT}/${id}.json`, JSON.stringify(doc));
  index.push({ id, cat, title: doc.title, titleDeva: doc.titleDeva, deity: doc.deity, review: doc.review, n: clean.reduce((a, s) => a + s.d.length, 0) });
}
// d = Devanagari verses; r = the package's own romanisation where it ships one for Hindi/Awadhi texts
const rec = (v) => ({ d: (v?.hindi || []).map((x) => x.text), r: (v?.english || []).map((x) => x.text) });

for (const a of H.getAllAartis()) add("aarti", a, [rec(a.verses)]);
for (const c of H.getAllChalisas()) add("chalisa", c, [
  { t: "Doha", ...rec(c.openingDoha) }, { t: "Soratha", ...rec(c.soratha) }, { t: "Chaupai", ...rec(c.chaupai) }, { t: "Doha", ...rec(c.closingDoha) },
]);
for (const s of H.getAllStotras()) add("stotra", s, [{ d: s.verses.map((v) => v.devanagari) }]);
for (const m of H.getAllMantras()) add("mantra", m, [{ d: [m.text.devanagari] }]);
for (const p of H.getAllPrayers()) add("prayer", p, [{ d: [p.text.devanagari] }]);
for (const s of H.getAllSuktas()) add("sukta", s, s.sections.map((x) => ({ t: x.titleEnglish || "", d: x.verses.map((v) => v.devanagari) })));
for (const a of H.getAllAshtottaras()) add("ashtottara", a, [
  { d: lines(a.openingShloka?.devanagari) }, { d: a.names.map((n) => `${n.number}. ${n.archana}`) }, { d: lines(a.closingShloka?.devanagari) },
]);
for (const s of H.getAllSahasranamas()) add("sahasranama", s, [
  ...s.stotram.map((x) => ({ t: x.titleEnglish, d: x.verses.map((v) => v.devanagari) })),
  { t: "Namavali", d: s.namavali.map((n) => `${n.number}. ${n.archana}`) },
]);

index.sort((a, b) => a.cat.localeCompare(b.cat) || a.title.localeCompare(b.title));
writeFileSync(`${OUT}/index.json`, JSON.stringify({ source: "hindu-devotional-texts", version, license: "MIT", items: index }));
console.log(`${index.length} texts → ${OUT}`);
