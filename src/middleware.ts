import { NextResponse, type NextRequest, type NextFetchEvent } from "next/server";

// Server-side page-view count: every real page load or in-app navigation, minus known bots,
// prefetches, API/admin calls and files. Feeds the "page views in 2026" footer counter.
const BOT_UA = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|preview|monitor|uptime|pingdom|headless|lighthouse|python|curl|wget|go-http|java\/|axios|node-fetch|okhttp|scrapy|semrush|ahrefs|mj12|dataforseo|petal|bytespider|gptbot|claude|anthropic|perplexity|ccbot|chatgpt|meta-external|applebot|yandex|baidu/i;
function isCountableView(req: NextRequest) {
  if (req.method !== "GET") return false;
  const h = req.headers, p = req.nextUrl.pathname;
  if (/^\/(api|admin|_next|\.well-known|auth)(\/|$)/.test(p) || /\.[a-z0-9]{2,5}$/i.test(p)) return false;
  if (h.get("next-router-prefetch") || h.get("purpose") === "prefetch" || h.get("sec-purpose")?.includes("prefetch")) return false;
  const ua = h.get("user-agent") || "";
  if (!ua || BOT_UA.test(ua)) return false;
  return /text\/html/.test(h.get("accept") || "") || h.get("rsc") === "1";
}
function countView() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return Promise.resolve();
  return fetch(`${url}/rest/v1/rpc/bump_server_view`, { method: "POST", headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: "{}" }).then(() => {}, () => {});
}
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest, event: NextFetchEvent) {
  // One canonical host: send indiaspora.ch (no www) permanently to www.indiaspora.ch, keeping path and query
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "").split(":")[0].toLowerCase();
  if (host === "indiaspora.ch") {
    const url = new URL(request.nextUrl.pathname + request.nextUrl.search, "https://www.indiaspora.ch");
    return NextResponse.redirect(url, 308);
  }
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
  if (isCountableView(request)) event.waitUntil(countView());
  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
