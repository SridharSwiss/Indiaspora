import { NextRequest } from "next/server";
import { siteOrigin } from "@/lib/siteOrigin";
import { htmlToMarkdown } from "@/lib/agent/htmlToMarkdown";
import { isGatedPath } from "@/lib/gating";
import { openPart, stripLocale } from "@/lib/agent/openPart";

// Markdown representation of any page, served when an agent sends "Accept: text/markdown"
// (the middleware rewrites those requests here). Uses the public page, so members-only
// guides return their open summary.
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const path = req.nextUrl.searchParams.get("path") || req.headers.get("x-md-path") || "/";
  if (!/^\/[\w\-/.%]*$/.test(path)) return new Response("Bad path\n", { status: 400 });
  const origin = siteOrigin(req);
  const res = await fetch(origin + path, { headers: { Accept: "text/html", "x-md-render": "1" }, cache: "no-store" });
  const html = await res.text();
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] ?? "Indiaspora";
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] ?? "";
  const main = (html.match(/<main[^>]*id="main-content"[^>]*>([\s\S]*?)<\/main>/) || [])[1] ?? html;
  const body = isGatedPath(stripLocale(path)) ? openPart(main, origin, path) : htmlToMarkdown(main, origin);
  const md = `---\ntitle: ${JSON.stringify(htmlToMarkdown(title, origin).trim())}\nurl: ${origin}${path}\ndescription: ${JSON.stringify(htmlToMarkdown(desc, origin).trim())}\n---\n\n${body}`;
  return new Response(md, {
    status: res.status,
    headers: { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept", "Cache-Control": "public, max-age=300", "X-Robots-Tag": "noindex" },
  });
}
