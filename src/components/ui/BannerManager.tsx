"use client";
import { useTr } from "@/lib/i18n/client";

import { useState, useEffect, useRef, useMemo } from "react";
import { usePathname } from "next/navigation";
import { X, Mail, Loader2, CheckCircle2, LogIn, UserPlus } from "lucide-react";
import Link from "next/link";
import { getSupabase } from "@/lib/supabase/lazy";

// Never interrupt people on account, form or conversion pages
const SUPPRESSED_PATHS = [
  "/login", "/join", "/signup", "/register", "/reset-password", "/admin",
  "/contact", "/advice", "/events/submit", "/account", "/gated-preview",
];
function isSuppressed(pathname: string): boolean {
  return SUPPRESSED_PATHS.some(p => pathname === p || pathname.startsWith(p + "/"));
}

const STORAGE_SIGNIN   = "signin_banner_dismissed"; // timestamp (ms) of dismissal
const STORAGE_NL       = "nl_banner_dismissed";
const STORAGE_CONSENT  = "indiaspora_cookie_consent"; // written by CookieBanner
const SESSION_PV       = "is_banner_pv";               // page views this session
const DISMISS_MS       = 7 * 24 * 60 * 60 * 1000;      // remember dismissal for 7 days

function hasConsent(): boolean {
  try { return !!localStorage.getItem(STORAGE_CONSENT); } catch { return false; }
}
function recentlyDismissed(key: string): boolean {
  try {
    const ts = Number(localStorage.getItem(key));
    return ts > 1_000_000_000_000 && Date.now() - ts < DISMISS_MS;
  } catch { return false; }
}
function markDismissed(key: string) {
  try { localStorage.setItem(key, String(Date.now())); } catch { /* noop */ }
}

type ActiveBanner = "signin" | "newsletter" | null;

export default function BannerManager() {
  const pathname = usePathname();
  const { tr, href } = useTr();
  const [active, setActive]     = useState<ActiveBanner>(null);
  const choosing = useRef(false); // the visitor is changing the cookie choice: no prompt may cover it
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null); // null = unknown

  // Newsletter form state
  const [email, setEmail]       = useState("");
  const [consent, setConsent]   = useState(false);
  const [nlStatus, setNlStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [nlError, setNlError]   = useState("");

  // Track whether signed-in user is an active subscriber (for dismissSignin logic)
  const isActiveSubscriberRef = useRef<boolean>(false);


  useEffect(() => {
    // 8s fallback — generous enough for Supabase auth to resolve on slow connections
    const timeout = setTimeout(() => setIsLoggedIn(prev => prev === null ? false : prev), 8000);
    getSupabase().then((supabase) => supabase.auth.getUser()).then(({ data: { user } }) => {
      clearTimeout(timeout);
      setIsLoggedIn(!!user);
    }).catch(() => {
      clearTimeout(timeout);
      setIsLoggedIn(false);
    });
    return () => clearTimeout(timeout);
  }, []);

  // Count page views in this session (one per route change)
  const pageViewsRef = useRef(0);
  useEffect(() => {
    try {
      const n = Number(sessionStorage.getItem(SESSION_PV) || "0") + 1;
      sessionStorage.setItem(SESSION_PV, String(n));
      pageViewsRef.current = n;
    } catch { pageViewsRef.current += 1; }
  }, [pathname]);

  useEffect(() => {
    const open = () => { choosing.current = true; setActive(null); }, done = () => { choosing.current = false; };
    window.addEventListener("indiaspora:consent-open", open); window.addEventListener("indiaspora:consent", done);
    return () => { window.removeEventListener("indiaspora:consent-open", open); window.removeEventListener("indiaspora:consent", done); };
  }, []);

  useEffect(() => {
    if (isLoggedIn === null) return; // still loading auth
    setActive(null);
    if (isSuppressed(pathname)) return;

    let cancelled = false;
    let detachScroll: (() => void) | null = null;
    let consentPoll: ReturnType<typeof setInterval> | null = null;

    // Show only on the 2nd+ page view of the session, or once the reader scrolls past 50% of this page
    const whenEngaged = (show: () => void) => {
      if (pageViewsRef.current >= 2) { show(); return; }
      const onScroll = () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        if (max > 0 && window.scrollY / max >= 0.5) { detachScroll?.(); show(); }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      detachScroll = () => { window.removeEventListener("scroll", onScroll); detachScroll = null; };
    };

    const start = async () => {
      if (cancelled) return;

      if (isLoggedIn) {
        if (recentlyDismissed(STORAGE_NL)) return;
        // Signed-in path: check subscription status via API (uses admin client, bypasses RLS)
        const { data: { user } } = await (await getSupabase()).auth.getUser();
        if (cancelled) return;
        if (user?.email) {
          setEmail(user.email);
          try {
            const res = await fetch(`/api/newsletter/status?email=${encodeURIComponent(user.email)}`);
            if (cancelled) return;
            if (res.ok) {
              const json = await res.json();
              if (json.active === true) {
                // Active subscriber — never show any banner
                isActiveSubscriberRef.current = true;
                return;
              }
            }
          } catch { /* network error — fall through and show banner */ }
        }
        if (cancelled) return;
        whenEngaged(() => { if (!cancelled && !choosing.current) setActive("newsletter"); });
        return;
      }

      // Not logged in — sign-in prompt only
      if (!recentlyDismissed(STORAGE_SIGNIN)) {
        whenEngaged(() => { if (!cancelled && !choosing.current) setActive("signin"); });
      }
    };

    if (hasConsent()) {
      start();
    } else {
      consentPoll = setInterval(() => {
        if (hasConsent()) { if (consentPoll) clearInterval(consentPoll); start(); }
      }, 500);
    }

    return () => { cancelled = true; detachScroll?.(); if (consentPoll) clearInterval(consentPoll); };
  }, [isLoggedIn, pathname]);

  const dismissSignin = () => {
    setActive(null);
    markDismissed(STORAGE_SIGNIN);
  };

  const dismissNewsletter = () => {
    setActive(null);
    markDismissed(STORAGE_NL);
  };

  // Escape dismisses whichever prompt is showing
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (active === "signin") dismissSignin(); else dismissNewsletter();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const submitNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) { setNlError(tr("Please tick the consent box to continue.")); return; }
    setNlStatus("loading");
    setNlError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent }),
      });
      const json = await res.json();
      if (!res.ok) { setNlStatus("error"); setNlError(json.error || tr("Something went wrong.")); return; }
      setNlStatus("success");
      setTimeout(dismissNewsletter, 3000);
    } catch {
      setNlStatus("error");
      setNlError(tr("Network error — please try again."));
    }
  };

  if (!active) return null;
  if (isSuppressed(pathname)) return null;

  const bannerStyle: React.CSSProperties = {
    position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
    zIndex: 9999, width: "min(520px, calc(100vw - 32px))",
    background: "var(--surface)",
    border: "1px solid var(--border-2)",
    borderRadius: 16,
    boxShadow: "0 16px 48px rgba(0,0,0,0.22)",
    animation: "bmSlideUp 0.35s cubic-bezier(.22,1,.36,1) both",
  };

  return (
    <>
      <style>{`
        @keyframes bmSlideUp {
          from { opacity: 0; transform: translateX(-50%) translateY(24px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        @keyframes bmSpin { to { transform: rotate(360deg); } }
        .bm-signin { display: grid; grid-template-columns: 1fr auto; gap: 12px 8px; padding: 18px 20px; }
        .bm-signin .bm-close { grid-column: 2; grid-row: 1; align-self: start; }
        .bm-signin .bm-text { grid-column: 1; grid-row: 1; padding-top: 6px; }
        .bm-signin .bm-title { font-size: 15px; }
        .bm-signin .bm-actions { grid-column: 1 / -1; }
        .bm-signin .bm-actions > a { flex: 1; }
        @media (max-width: 1023px) {
          /* Slim one-line bar sitting just above the bottom nav */
          .bm-signin {
            left: 0 !important; right: 0; transform: none !important; width: auto !important;
            bottom: calc(72px + env(safe-area-inset-bottom, 0px)) !important;
            border-radius: 0 !important; border-left: none !important; border-right: none !important;
            box-shadow: 0 -4px 16px rgba(0,0,0,0.10) !important;
            animation: bmFade 0.25s ease both !important;
            grid-template-columns: 1fr auto auto; align-items: center; gap: 8px; padding: 8px 8px 8px 14px;
          }
          .bm-signin .bm-text { grid-column: 1; padding-top: 0; min-width: 0; }
          .bm-signin .bm-title { font-size: 13px; font-family: inherit !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
          .bm-signin .bm-sub, .bm-signin .bm-login { display: none !important; }
          .bm-signin .bm-actions { grid-column: 2; grid-row: 1; }
          .bm-signin .bm-close { grid-column: 3; align-self: center; }
        }
        @keyframes bmFade { from { opacity: 0; } to { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .bm-signin { animation: none !important; } }
      `}</style>

      {/* ── SIGN-IN PROMPT — card on desktop, slim bar on mobile ── */}
      {active === "signin" && (
        <div role="region" aria-label={tr("Join Indiaspora")} className="bm-signin" data-banner style={bannerStyle}>
          <button onClick={dismissSignin} aria-label={tr("Dismiss")} className="bm-close" style={{
            background: "none", border: "none", cursor: "pointer",
            color: "var(--text-2)", padding: 0, borderRadius: 6, lineHeight: 1,
            width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <X size={18} />
          </button>

          <div className="bm-text">
            <p className="bm-title" style={{ margin: 0, fontWeight: 800, color: "var(--text)", fontFamily: "'Playfair Display',Georgia,serif" }}>
              {tr("Join the Swiss-Indian community")}
            </p>
            <p className="bm-sub" style={{ margin: 0, fontSize: 12, color: "var(--text-2)", marginTop: 2 }}>
              {tr("Free account: save listings, post events and get the weekly digest.")}
            </p>
          </div>

          <div className="bm-actions" style={{ display: "flex", gap: 8 }}>
            <Link href={href("/join")} onClick={dismissSignin} style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              padding: "8px 14px", borderRadius: 10, minHeight: 40,
              background: "#B08D57", color: "#1A1410",
              fontWeight: 700, fontSize: 13, textDecoration: "none", whiteSpace: "nowrap",
            }}>
              <UserPlus size={14} aria-hidden /> {tr("Join free")}
            </Link>
            <Link href={href("/login")} onClick={dismissSignin} className="bm-login" style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              padding: "8px 14px", borderRadius: 10, minHeight: 40,
              border: "1px solid var(--border-hi)", color: "var(--text)",
              fontWeight: 700, fontSize: 13, textDecoration: "none", whiteSpace: "nowrap",
            }}>
              <LogIn size={14} aria-hidden /> {tr("Sign in")}
            </Link>
          </div>
        </div>
      )}

      {/* ── NEWSLETTER BANNER ── */}
      {active === "newsletter" && (
        <div role="region" aria-label={tr("Newsletter subscription")} style={{ ...bannerStyle, padding: "22px 24px 20px" }}>
          <button onClick={dismissNewsletter} aria-label={tr("Dismiss")} style={{
            position: "absolute", top: 14, right: 14,
            background: "none", border: "none", cursor: "pointer",
            color: "var(--text-3, rgba(200,185,165,0.5))", padding: 4, borderRadius: 6, lineHeight: 1,
          }}>
            <X size={16} />
          </button>

          {nlStatus === "success" ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "8px 0", textAlign: "center" }}>
              <CheckCircle2 size={36} style={{ color: "#10b981" }} />
              <p style={{ margin: 0, fontWeight: 700, fontSize: 15, color: "var(--text, #f5ede0)" }}>{tr("You're subscribed!")}</p>
              <p style={{ margin: 0, fontSize: 13, color: "var(--text-3, rgba(200,185,165,0.7))" }}>{tr("Weekly digest of Indian community events and news in Switzerland.")}</p>
            </div>
          ) : (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                  background: "linear-gradient(135deg,#B08D57,#d4a853)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Mail size={18} style={{ color: "#1A1410" }} />
                </div>
                <div>
                  <p style={{ margin: 0, fontWeight: 800, fontSize: 15, color: "var(--text, #f5ede0)", fontFamily: "'Playfair Display',Georgia,serif" }}>
                    {tr("Stay in the loop")}
                  </p>
                  <p style={{ margin: 0, fontSize: 12, color: "var(--text-3, rgba(200,185,165,0.65))", marginTop: 1 }}>
                    {tr("Weekly digest — events, community news & more across Switzerland")}
                  </p>
                </div>
              </div>

              <form onSubmit={submitNewsletter}>
                <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                  <input
                    type="email" required placeholder="your@email.com"
                    value={email} onChange={e => setEmail(e.target.value)}
                    style={{
                      flex: 1, padding: "10px 14px", borderRadius: 10, fontSize: 13,
                      border: "1px solid rgba(176,141,87,0.25)",
                      background: "rgba(255,255,255,0.04)",
                      color: "var(--text, #f5ede0)", outline: "none",
                    }}
                  />
                  <button type="submit" disabled={nlStatus === "loading"} style={{
                    padding: "10px 20px", borderRadius: 10, border: "none", cursor: "pointer",
                    background: "#B08D57", color: "#1A1410",
                    fontWeight: 700, fontSize: 13, whiteSpace: "nowrap",
                    display: "flex", alignItems: "center", gap: 6,
                    opacity: nlStatus === "loading" ? 0.7 : 1,
                  }}>
                    {nlStatus === "loading" && <Loader2 size={14} style={{ animation: "bmSpin 1s linear infinite" }} />}
                    {tr("Subscribe")}
                  </button>
                </div>
                <label style={{ display: "flex", alignItems: "flex-start", gap: 8, cursor: "pointer" }}>
                  <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)}
                    style={{ marginTop: 2, accentColor: "#B08D57", flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: "var(--text-3, rgba(200,185,165,0.6))", lineHeight: 1.5 }}>
                    {tr("I agree to receive the weekly Indiaspora newsletter. It may contain clearly marked advertising. I can unsubscribe at any time.")}
                  </span>
                </label>
                {nlError && <p style={{ margin: "8px 0 0", fontSize: 12, color: "#f87171" }}>{nlError}</p>}
              </form>
            </>
          )}
        </div>
      )}
    </>
  );
}
