import { NextRequest, NextResponse } from "next/server";
import { splitPage, words } from "@/lib/agent/openPart";
import { isGatedPath } from "@/lib/gating";

// Local extraction only (I18N_EXTRACT=1): turns one English page into search chunks for the assistant.
// `npm run i18n:extract` collects them into src/lib/chat/index.json before every release.
export const dynamic = "force-dynamic";
type Chunk = { h: string; t: string; m?: 1 }; // heading, text, members-only

function chunks(blocks: string[], locked: boolean, start = ""): { out: Chunk[]; last: string } {
  const out: Chunk[] = [];
  let h = start, buf: string[] = [], n = 0;
  const flush = () => { const t = buf.join("\n"); if (words(t) >= 4) out.push({ h, t, ...(locked ? { m: 1 as const } : {}) }); buf = []; n = 0; };
  for (const b of blocks) {
    const head = b.match(/^#{1,4} (.+)$/);
    if (head) { flush(); h = head[1].replace(/\*/g, ""); continue; }
    // long tables and lists are split by line so no chunk grows too large
    for (const part of words(b) > 170 ? b.split("\n") : [b]) {
      const w = words(part);
      if (n && n + w > 170) flush();
      buf.push(part); n += w;
    }
  }
  flush();
  return { out, last: h };
}

export async function GET(req: NextRequest) {
  if (process.env.I18N_EXTRACT !== "1") return NextResponse.json({ error: "disabled" }, { status: 404 });
  const path = req.nextUrl.searchParams.get("path") || "/";
  const port = process.env.PORT || "3299";
  const res = await fetch(`http://localhost:${port}${path}`, { cache: "no-store" });
  const html = await res.text();
  const dec = (s: string) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
  const pageTitle = dec((html.match(/<title>([^<]*)<\/title>/) || [])[1] ?? "").replace(/\s*[|—]\s*Indiaspora\s*$/, "");
  const desc = dec((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] ?? "");
  const main = (html.match(/<main[^>]*id="main-content"[^>]*>([\s\S]*)<\/main>/) || [])[1] ?? "";
  // Pages without a title of their own carry the site title; their main heading says more
  const h1 = dec(((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] ?? "").replace(/<[^>]+>/g, "")).trim();
  const title = path !== "/" && /^Indiaspora:/.test(pageTitle) && h1 ? h1 : pageTitle;
  const { open, locked, faqs } = splitPage(main, "", isGatedPath(path));
  const a = chunks(open, false), b = chunks(locked, true, a.last);
  const f = faqs.flatMap((x) => chunks(x.split(/\n{2,}/), false, "FAQ").out);
  // Questions and answers written on the page (its FAQPage data); their translations exist in every language
  const faq = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => {
    try { const d = JSON.parse(m[1]); return d["@type"] === "FAQPage" ? d.mainEntity.map((q: { name: string; acceptedAnswer: { text: string } }) => ({ q: q.name, a: q.acceptedAnswer.text })) : []; } catch { return []; }
  });
  return NextResponse.json({ path, title, desc: title === pageTitle || path === "/" ? desc : "", chunks: [...a.out, ...b.out, ...f], faq }, { status: res.status });
}
