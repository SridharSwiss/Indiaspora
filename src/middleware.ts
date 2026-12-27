import { NextResponse, type NextRequest, type NextFetchEvent } from "next/server";

// Server-side page-view count: every real page load or in-app navigation, minus known bots,
// prefetches, API/admin calls and files. Feeds the "page views in 2026" footer counter.
import { isBot } from "@/lib/bots";
import { LOCALES } from "@/lib/i18n/config";
function isCountableView(req: NextRequest) {
  if (req.method !== "GET") return false;
  const h = req.headers, p = req.nextUrl.pathname;
  if (/^\/(api|admin|go|_next|\.well-known|auth)(\/|$)/.test(p) || /\.[a-z0-9]{2,5}$/i.test(p)) return false;
  if (h.get("next-router-prefetch") || h.get("purpose") === "prefetch" || h.get("sec-purpose")?.includes("prefetch")) return false;
  const ua = h.get("user-agent") || "";
  if (isBot(ua)) return false;
  return /text\/html/.test(h.get("accept") || "") || h.get("rsc") === "1";
}
// Counted per day and page only (language prefix removed): no visitor, address or device is recorded
function countView(raw: string) {
  const seg = raw.split("/")[1];
  const path = ((LOCALES as readonly string[]).includes(seg) ? raw.slice(seg.length + 1) : raw).replace(/(?<=.)\/$/, "") || "/";
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return Promise.resolve();
  return fetch(`${url}/rest/v1/rpc/bump_page_view`, { method: "POST", headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({ p_path: path }) }).then(() => {}, () => {});
}
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest, event: NextFetchEvent) {
  // One canonical host: send indiaspora.ch (no www) permanently to www.indiaspora.ch, keeping path and query
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "").split(":")[0].toLowerCase();
  if (host === "indiaspora.ch") {
    const url = new URL(request.nextUrl.pathname + request.nextUrl.search, "https://www.indiaspora.ch");
    return NextResponse.redirect(url, 308);
  }
  // Sponsor links and counters need no session, language or page view
  if (/^\/(go|api\/sponsor)\//.test(request.nextUrl.pathname)) return NextResponse.next();
  // Agents asking for Markdown (Accept: text/markdown) get a Markdown rendering of the page
  const accept = request.headers.get("accept") || "";
  const p = request.nextUrl.pathname;
  if (/text\/markdown/i.test(accept) && !request.headers.get("x-md-render") && !/^\/(api|_next|\.well-known)\//.test(p) && !/\.[a-z0-9]{2,5}$/i.test(p)) {
    const url = request.nextUrl.clone();
    url.pathname = "/api/md";
    url.search = "";
    // The handler sees the original request URL, not the rewritten query, so the page path travels in a header
    const h = new Headers(request.headers);
    h.set("x-md-path", p);
    return NextResponse.rewrite(url, { request: { headers: h } });
  }
  if (isCountableView(request)) event.waitUntil(countView(p));
  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
