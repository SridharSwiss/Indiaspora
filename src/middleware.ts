import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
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
    url.search = `?path=${encodeURIComponent(p)}`;
    return NextResponse.rewrite(url);
  }
  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
