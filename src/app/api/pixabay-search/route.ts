import { NextResponse } from "next/server";
import { createHash } from "crypto";

// TEMPORARY (image review): server-side Pixabay search using PIXABAY_API_KEY.
// Only answers requests with the review token (only its SHA-256 is stored). Never returns the key.
const TOKEN_SHA256 = "0d8135ff5458c454ae7aeea6fba84fa1aa20c24325d0a7662eff862a37db4542";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const u = new URL(req.url);
  if (createHash("sha256").update(u.searchParams.get("t") ?? "").digest("hex") !== TOKEN_SHA256) return new NextResponse("Not found", { status: 404 });
  const key = process.env.PIXABAY_API_KEY;
  if (!key) return NextResponse.json({ error: "PIXABAY_API_KEY not set" }, { status: 500 });
  const api = new URL("https://pixabay.com/api/");
  api.search = new URLSearchParams({ key, q: (u.searchParams.get("q") ?? "").slice(0, 100), image_type: "photo", per_page: String(Math.min(Number(u.searchParams.get("n") ?? 30) || 30, 200)), safesearch: "true", orientation: u.searchParams.get("o") ?? "all", order: "popular" }).toString();
  const r = await fetch(api, { cache: "no-store" });
  if (!r.ok) return NextResponse.json({ error: "pixabay " + r.status }, { status: 502 });
  const j = await r.json();
  const hits = (j.hits ?? []).map((h: Record<string, unknown>) => ({ id: h.id, page: h.pageURL, tags: h.tags, user: h.user, w: h.imageWidth, h: h.imageHeight, preview: h.webformatURL, large: h.largeImageURL }));
  return NextResponse.json({ total: j.totalHits, hits }, { headers: { "Cache-Control": "no-store" } });
}
