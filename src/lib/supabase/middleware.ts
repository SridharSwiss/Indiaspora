import { siteOrigin } from "@/lib/siteOrigin";
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { LOCALES, LOCALE_COOKIE, NATIVE_LOCALIZED_PATHS, DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/i18n/config";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder",
    {
      cookies: {
        getAll() { return request.cookies.getAll(); },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();
  // ── Language: /<locale>/path is served from /path with x-locale set (URL unchanged) ──
  const rawPath = request.nextUrl.pathname;
  const seg = rawPath.split("/")[1];
  const prefixed = isLocale(seg) && seg !== DEFAULT_LOCALE && !NATIVE_LOCALIZED_PATHS.some(p => rawPath.startsWith(p));
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  const nativeLocale = NATIVE_LOCALIZED_PATHS.find(p => rawPath.startsWith(p))?.split("/")[1];
  const locale: Locale = prefixed ? (seg as Locale) : isLocale(nativeLocale) ? nativeLocale : isLocale(cookieLocale) ? cookieLocale : DEFAULT_LOCALE;
  const pathname = prefixed ? rawPath.slice(seg.length + 1) || "/" : rawPath;
  void LOCALES;

  // Protect /admin routes
  if (pathname.startsWith("/admin")) {
    if (!user) {
      return NextResponse.redirect(new URL(`/login?redirect=/admin`, siteOrigin(request)));
    }
    const adminEmail = process.env.ADMIN_EMAIL;
    if (adminEmail && user.email !== adminEmail) {
      return NextResponse.redirect(new URL("/", siteOrigin(request)));
    }
  }

  // Members-only sub-pages: signed-out visitors (and search engines) get an open SEO summary
  // rendered by app/(pages)/gated-preview (a rewrite, so the full page is never sent); members get the full page. SEO target pages stay fully open.
  const GATED_ROOTS = ["/community", "/living", "/food", "/business", "/culture", "/events", "/cities", "/resources"];
  const FULLY_PUBLIC = [
    "/food/grocery", "/food/zurich", "/food/geneva", "/food/basel", "/food/bern", "/food/lausanne",
    "/living/indian-passport-renewal-switzerland", "/cities/zurich",
  ];
  const path = pathname.replace(/\/$/, "");
  const isSubPage = GATED_ROOTS.some(root => path.startsWith(root + "/"));
  if (isSubPage && !user && !FULLY_PUBLIC.includes(path) && process.env.I18N_EXTRACT !== "1") {
    const url = request.nextUrl.clone();
    url.pathname = "/gated-preview";
    url.search = `?path=${encodeURIComponent(path)}`;
    const res = NextResponse.rewrite(url, { request: { headers: withLocale(request, locale, rawPath) } });
    supabaseResponse.cookies.getAll().forEach(c => res.cookies.set(c));
    return res;
  }

  // Pass the language to the app; rewrite prefixed URLs to their English route
  const headers = withLocale(request, locale, rawPath);
  let res: NextResponse;
  if (prefixed) {
    const url = request.nextUrl.clone();
    url.pathname = pathname;
    res = NextResponse.rewrite(url, { request: { headers } });
  } else {
    res = NextResponse.next({ request: { headers } });
  }
  supabaseResponse.cookies.getAll().forEach(c => res.cookies.set(c));
  if (prefixed && cookieLocale !== locale) res.cookies.set(LOCALE_COOKIE, locale, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  return res;
}

function withLocale(request: NextRequest, locale: Locale, rawPath: string) {
  const h = new Headers(request.headers);
  h.set("x-locale", locale);
  h.set("x-pathname", rawPath);
  return h;
}
