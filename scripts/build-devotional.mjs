// Builds the devotional text library used by /panchang (Stotras tab).
// Source: npm package "hindu-devotional-texts" (MIT) — aartis, chalisas, stotras, mantras,
// ashtottaras, sahasranamas, Vedic suktas and daily prayers, stored once in Devanagari.
// Every other script is produced in the browser by transliteration, so there is ONE source text.
// Usage: node scripts/build-devotional.mjs   → writes public/devotional/index.json + one file per text.
import { mkdirSync, writeFileSync, rmSync, readFileSync } from "fs";
import { execFileSync } from "child_process";
import * as H from "hindu-devotional-texts";
import Sanscript from "@indic-transliteration/sanscript";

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

// Bhajans: hand-curated public-domain texts kept in scripts/devotional-bhajans.json (each with poet + source URL).
// The r (IAST) lines are generated here from the Devanagari, with simple Hindi word-final schwa deletion.
const BH = JSON.parse(readFileSync("scripts/devotional-bhajans.json", "utf8"));
// Sanscript writes a nukta consonant as e.g. "ḍa" + U+093C (+ vowel sign); turn that into ṛ, z, f…
const NK = { "ḍ": "ṛ", "ḍh": "ṛh", j: "z", ph: "f", kh: "x", g: "ġ", k: "q" };
const tr = (x) => Sanscript.t(x, "devanagari", "iast").replace(/(ḍh|ḍ|j|ph|kh|g|k)a\u093C(ai|au|[aāiīuūeoṛ])?/g, (_, c, v) => NK[c] + (v || "a")).replace(/\u093C|~/g, "");
const iast = (line, schwa) => line.split(/(\s+)/).map((w) => {
  const m = w.match(/^(.*[\u0915-\u0939\u0958-\u095F]\u093C?)([^\u0900-\u097F]*)$/);
  if (!schwa || !m || [...m[1]].filter((c) => /[\u0915-\u0939\u0958-\u095F]/.test(c)).length < 2) return tr(w);
  return tr(m[1]).replace(/a$/, "") + tr(m[2]);
}).join("");
// Dravidian texts (schwa:false): short e/o are ॆ/ॊ in Devanagari; write them e/o and long ones ē/ō.
const fix = (t, dravidian) => (dravidian ? t.replace(/e/g, "ē").replace(/o/g, "ō").replace(/è/g, "e").replace(/ò/g, "o") : t);
for (const b of BH.items) {
  const sections = b.sections.map((s) => ({ ...(s.t ? { t: s.t } : {}), d: s.d, r: s.d.map((x) => x.split("\n").map((l) => fix(iast(l, b.schwa !== false), b.schwa === false)).join("\n")) }));
  const { schwa, ...meta } = b;
  writeFileSync(`${OUT}/${b.id}.json`, JSON.stringify({ ...meta, cat: "bhajan", sections }));
  index.push({ id: b.id, cat: "bhajan", title: b.title, titleDeva: b.titleDeva, deity: b.deity, poet: b.poet, review: !!b.review, n: sections.reduce((a, s) => a + s.d.length, 0) });
}

index.sort((a, b) => a.cat.localeCompare(b.cat) || a.title.localeCompare(b.title));
writeFileSync(`${OUT}/index.json`, JSON.stringify({ source: "hindu-devotional-texts", version, license: "MIT", bhajanSources: BH.sources, items: index }));
console.log(`${index.length} texts → ${OUT}`);

// The texts from Sanskrit Wikisource (CC BY-SA 4.0) are added from the stored download, so a rebuild keeps them.
execFileSync("python3", ["scripts/stotras/convert-wikisource.py", "scripts/stotras/wikisource-pages.json", OUT], { stdio: "inherit" });
// Further texts with our own introductions (same licence), kept as finished documents.
execFileSync("python3", ["scripts/stotras/add-texts.py", "scripts/stotras/added-texts.json", OUT], { stdio: "inherit" });
