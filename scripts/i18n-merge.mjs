// Merges translated chunk files into src/lib/i18n/messages/<locale>.json and validates them.
// Usage: node scripts/i18n-merge.mjs <dir-with-<locale>.partN.json>
import { readFileSync, writeFileSync, readdirSync, existsSync } from "fs";
const dir = process.argv[2];
const keys = new Set(JSON.parse(readFileSync("scripts/i18n/keys.json", "utf8")));
const LOCALES = ["de", "fr", "it", "rm", "hi", "ta", "te", "ml", "bn", "gu", "mr", "kn", "pa"];
for (const l of LOCALES) {
  const out = `src/lib/i18n/messages/${l}.json`;
  const cur = existsSync(out) ? JSON.parse(readFileSync(out, "utf8")) : {};
  let added = 0, bad = 0;
  for (const f of readdirSync(dir).filter(f => f.startsWith(`${l}.part`) && f.endsWith(".json"))) {
    let d; try { d = JSON.parse(readFileSync(`${dir}/${f}`, "utf8")); } catch { console.error(`${l}: invalid JSON in ${f}`); continue; }
    for (const [k, v] of Object.entries(d)) {
      if (!keys.has(k) || typeof v !== "string" || !v.trim()) continue;
      // placeholders must survive translation
      const ph = s => (s.match(/\{\w+\}|<\/?[A-Za-z][\w-]*\s*\/?>/g) || []).map(t => t.replace(/\s+/g, "")).sort().join();
      if (ph(k) !== ph(v)) { bad++; continue; }
      cur[k] = v; added++;
    }
  }
  const sorted = Object.fromEntries(Object.keys(cur).filter(k => keys.has(k)).sort().map(k => [k, cur[k]]));
  writeFileSync(out, JSON.stringify(sorted, null, 1) + "\n");
  console.log(`${l}: ${Object.keys(sorted).length}/${keys.size} (${added} merged, ${bad} rejected for placeholder/tag mismatch)`);
}
