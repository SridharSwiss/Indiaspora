import { NextResponse } from "next/server";
import { createHash } from "crypto";

// TEMPORARY (image review): server-side Pixabay search using PIXABAY_API_KEY.
// Only answers requests with the review token (only its SHA-256 is stored). Never returns the key.
const TOKEN_SHA256 = "38c0b89cd1c0c8addc1bb646c09f48b94e2fa831820c9264ee095b7359544d4a";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const u = new URL(req.url);
  if (createHash("sha256").update(u.searchParams.get("t") ?? "").digest("hex") !== TOKEN_SHA256) return new NextResponse("Not found", { status: 404 });
  const key = process.env.PIXABAY_API_KEY;
  if (!key) return NextResponse.json({ error: "PIXABAY_API_KEY not set" }, { status: 500 });
  const api = new URL("https://pixabay.com/api/");
  api.search = new URLSearchParams({ key, q: (u.searchParams.get("q") ?? "").slice(0, 100), image_type: "photo", per_page: String(Math.min(Number(u.searchParams.get("n") ?? 30) || 30, 200)), safesearch: "true", orientation: u.searchParams.get("o") ?? "horizontal", min_width: "3000", editors_choice: u.searchParams.get("ec") ?? "false", order: "popular" }).toString();
  const r = await fetch(api, { cache: "no-store" });
  if (!r.ok) return NextResponse.json({ error: "pixabay " + r.status }, { status: 502 });
  const j = await r.json();
  const hits = (j.hits ?? []).map((h: Record<string, unknown>) => ({ id: h.id, page: h.pageURL, tags: h.tags, user: h.user, w: h.imageWidth, h: h.imageHeight, preview: h.webformatURL, large: h.largeImageURL }));
  return NextResponse.json({ total: j.totalHits, hits }, { headers: { "Cache-Control": "no-store" } });
}
