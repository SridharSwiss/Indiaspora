import { NextRequest, NextResponse } from "next/server";
import { isBot } from "@/lib/bots";
import { count, findForLink, splitPath } from "@/lib/sponsors";
import { isPlacement, isRunning, taggedUrl } from "@/lib/sponsorShared";

// Sponsor links: /go/emirates?p=home_banner counts one anonymous click (day, placement, page, language) and forwards to the
// sponsor with campaign tags. The target always comes from the database, never from the address, so the link cannot be misused.
export const dynamic = "force-dynamic";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const q = req.nextUrl.searchParams;
  const c = await findForLink(slug.toLowerCase());
  const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "origin" };
  if (!c) return new NextResponse(null, { status: 302, headers: { ...headers, Location: "https://www.indiaspora.ch/" } });
  const p = q.get("p"), placement = isPlacement(p) ? p : "feature";
  const prefetch = req.headers.get("purpose") === "prefetch" || req.headers.get("sec-purpose")?.includes("prefetch");
  if (isRunning(c) && q.get("e") !== "test" && !prefetch && !isBot(req.headers.get("user-agent"))) {
    const mail = q.get("e"), from = splitPath(q.get("from"));
    await count(c.id, "click", placement, mail && UUID.test(mail) ? `mail:${mail}` : from.path, from.locale).catch(() => {});
  }
  return new NextResponse(null, { status: 302, headers: { ...headers, Location: taggedUrl(c, placement) } });
}
// Link checkers often ask with HEAD: forwarded, not counted
export async function HEAD(_: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const c = await findForLink((await params).slug.toLowerCase());
  return new NextResponse(null, { status: 302, headers: { "Cache-Control": "no-store", Location: c?.destination_url ?? "https://www.indiaspora.ch/" } });
}
