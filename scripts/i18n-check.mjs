// Translation coverage check. Usage: node scripts/i18n-check.mjs [--strict]
// Compares scripts/i18n/keys.json (from i18n-extract) with each locale file.
import { readFileSync } from "fs";
const keys = JSON.parse(readFileSync("scripts/i18n/keys.json", "utf8"));
const LOCALES = ["de", "fr", "it", "rm", "hi", "ta", "te", "ml", "bn", "gu", "mr", "kn", "pa"];
let worst = 100;
for (const l of LOCALES) {
  const m = JSON.parse(readFileSync(`src/lib/i18n/messages/${l}.json`, "utf8"));
  const missing = keys.filter(k => !m[k] || !String(m[k]).trim());
  const pct = keys.length ? Math.round((1 - missing.length / keys.length) * 1000) / 10 : 100;
  worst = Math.min(worst, pct);
  console.log(`${l}: ${pct}% translated (${missing.length} missing)`);
}
if (process.argv.includes("--strict") && worst < 100) { console.error("i18n: missing translations — run the translation step before release"); process.exit(1); }
