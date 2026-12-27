import { NextRequest } from "next/server";
import { isBot } from "@/lib/bots";
import { campaigns, count, splitPath } from "@/lib/sponsors";
import { SLOTS, isPlacement, isRunning } from "@/lib/sponsorShared";

// One anonymous "banner was seen" count (at least half visible for a second). No cookie, no identifier, nothing about the visitor.
export async function POST(req: NextRequest) {
  const done = () => new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
  const site = req.headers.get("sec-fetch-site");
  if ((site && site !== "same-origin") || isBot(req.headers.get("user-agent"))) return done();
  const b = await req.json().catch(() => null);
  const c = (await campaigns()).find((x) => x.slug === b?.c);
  if (!c || !isPlacement(b.p) || !SLOTS.includes(b.p) || !c.placements.includes(b.p) || !isRunning(c)) return done();
  const { path, locale } = splitPath(typeof b.path === "string" ? b.path : "");
  await count(c.id, "impression", b.p, path, locale).catch(() => {});
  return done();
}
