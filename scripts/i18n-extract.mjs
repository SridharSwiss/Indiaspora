// Collects every phrase rendered through tr(): runs a production server with I18N_EXTRACT=1,
// crawls every internal page, then merges with tr("...") literals found in the source.
// Usage: npx next build && node scripts/i18n-extract.mjs   → writes scripts/i18n/keys.json
import { spawn } from "child_process";
import { readFileSync, writeFileSync, readdirSync, statSync } from "fs";
import { join } from "path";

const PORT = 3299, BASE = `http://localhost:${PORT}`;
const server = spawn("npx", ["next", "start", "-p", String(PORT)], { env: { ...process.env, I18N_EXTRACT: "1", PORT: String(PORT) }, stdio: "ignore", detached: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function up() { for (let i = 0; i < 60; i++) { try { await fetch(BASE + "/api/i18n-keys"); return; } catch {} await sleep(1000); } throw new Error("server did not start"); }

try {
  await up();
  const seen = new Set(), queue = ["/"];
  try { const sm = await (await fetch(BASE + "/sitemap.xml")).text(); for (const m of sm.matchAll(/<loc>https:\/\/www\.indiaspora\.ch([^<]*)<\/loc>/g)) queue.push(m[1] || "/"); } catch {}
  while (queue.length && seen.size < 600) {
    const p = queue.shift().split("#")[0].split("?")[0] || "/";
    if (seen.has(p) || /^\/(api|admin|_next)/.test(p) || /^\/(de|fr|it|rm|hi|ta|te|ml|bn|gu|mr|kn|pa)(\/|$)/.test(p) || /\.[a-z0-9]{2,5}$/i.test(p)) continue;
    seen.add(p);
    try {
      const html = await (await fetch(BASE + p)).text();
      for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) if (!seen.has(m[1])) queue.push(m[1]);
    } catch {}
  }
  const runtime = await (await fetch(BASE + "/api/i18n-keys")).json();
  // Search index for the website assistant (src/lib/chat): the text of every English page in the sitemap
  const sm2 = await (await fetch(BASE + "/sitemap.xml")).text();
  const pages = [];
  for (const m of sm2.matchAll(/<loc>https:\/\/www\.indiaspora\.ch([^<]*)<\/loc>/g)) {
    const p = m[1] || "/";
    if (/^\/(de|fr)\//.test(p)) continue;
    const r = await fetch(`${BASE}/api/chat/source?path=${encodeURIComponent(p)}`);
    if (!r.ok) throw new Error(`assistant index: ${p} answered ${r.status}`);
    pages.push(await r.json());
  }
  writeFileSync("src/lib/chat/index.json", JSON.stringify(pages, null, 0).replace(/\},\{"path"/g, '},\n{"path"'));
  console.log(`Assistant index: ${pages.length} pages, ${pages.reduce((n, p) => n + p.chunks.length, 0)} chunks → src/lib/chat/index.json`);
  // Static literals (catches client-only states)
  const lit = new Set();
  const walk = d => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (/\.tsx?$/.test(f)) { const s = readFileSync(p, "utf8"); for (const m of s.matchAll(/\btr\(\s*"((?:[^"\\]|\\.)*)"/g)) lit.add(JSON.parse(`"${m[1]}"`)); for (const m of s.matchAll(/\btr\(\s*'((?:[^'\\]|\\.)*)'/g)) lit.add(m[1].replace(/\\'/g, "'")); } } };
  walk("src");
  // SEO summaries shown to signed-out visitors on members-only pages (gated preview)
  const sum = readFileSync("src/lib/seoSummaries.ts", "utf8");
  for (const m of sum.matchAll(/"(title|description|heading|subtitle)": "((?:[^"\\]|\\.)*)"/g)) lit.add(JSON.parse(`"${m[2]}"`));
  const keys = [...new Set([...runtime, ...lit])].filter(k => k && /[A-Za-z]/.test(k)).sort();
  writeFileSync("scripts/i18n/keys.json", JSON.stringify(keys, null, 1));
  console.log(`Crawled ${seen.size} pages; ${keys.length} phrases → scripts/i18n/keys.json`);
} finally { try { process.kill(-server.pid); } catch {} }
