"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTr } from "@/lib/i18n/client";
import { Shield, ChevronDown, ChevronUp } from "lucide-react";

import { rich } from "@/lib/i18n/rich";
const CONSENT_KEY = "indiaspora_cookie_consent";
// Raised when the meaning of "Accept all" changes: everyone who accepted an older version is asked again.
const VERSION_KEY = "indiaspora_consent_v", VERSION = "2";

export type ConsentState = "all" | "necessary" | null;

export function getConsentState(): ConsentState {
  if (typeof window === "undefined") return null;
  try {
    return (localStorage.getItem(CONSENT_KEY) as ConsentState) || null;
  } catch {
    return null;
  }
}

export default function CookieBanner() {
  const { tr, href } = useTr();
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(CONSENT_KEY) === "all" && localStorage.getItem(VERSION_KEY) !== VERSION) localStorage.removeItem(CONSENT_KEY);
      if (!localStorage.getItem(CONSENT_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
    // "Change my cookie choice" on the privacy page
    const again = () => { setClosing(false); setExpanded(true); setVisible(true); };
    window.addEventListener("indiaspora:consent-open", again);
    return () => window.removeEventListener("indiaspora:consent-open", again);
  }, []);

  const accept = (level: "all" | "necessary") => {
    try {
      localStorage.setItem(CONSENT_KEY, level); localStorage.setItem(VERSION_KEY, VERSION);
      // Refusing also removes the analytics ID stored by an earlier "Accept all"
      if (level === "necessary") { localStorage.removeItem("indiaspora_vid"); sessionStorage.removeItem("indiaspora_sid"); sessionStorage.removeItem("indiaspora_sess_counted"); }
    } catch {}
    window.dispatchEvent(new Event("indiaspora:consent"));
    setClosing(true);
    setTimeout(() => setVisible(false), 350);
  };

  if (!visible) return null;

  const btn: React.CSSProperties = {
    flex: "1 1 140px", minHeight: 44, padding: "10px 12px", borderRadius: 12,
    border: "1px solid var(--text)", background: "var(--surface)",
    color: "var(--text)", cursor: "pointer", fontSize: 13, fontWeight: 700,
    whiteSpace: "nowrap",
  };

  // Non-modal bottom sheet: no backdrop, the page stays readable and usable.
  return (
    <>
      <div
        role="region"
        aria-label={tr("Cookie consent")}
        className="cookie-banner"
        style={{
          position: "fixed", left: "50%", zIndex: 9999,
          transform: "translateX(-50%)",
          width: "calc(100% - 24px)", maxWidth: 560,
          background: "var(--surface)",
          borderRadius: 16,
          border: "1px solid var(--border-2)",
          boxShadow: "0 12px 40px rgba(0,0,0,0.16)",
          animation: closing ? "cbSlideDown 0.35s ease forwards" : "cbSlideUp 0.3s ease",
        }}
      >
        <div className="cookie-banner-inner">
          <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 10 }}>
            <Shield className="cookie-banner-icon" size={18} aria-hidden style={{ color: "var(--sf)", flexShrink: 0, marginTop: 2 }} />
            <p style={{ margin: 0, fontSize: 13, color: "var(--text-2)", lineHeight: 1.5 }}>
              {rich(tr("<b>We use cookies</b> for essential site functions and, if you agree, to measure visits. If you are signed in, these visits are linked to your account. See our <link>Privacy Policy</link> and <link2>Cookie Policy</link2>."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: (chunk) => <Link href={href("/privacy")} style={{ color: "var(--sf)", textDecoration: "underline", fontWeight: 600 }}>{chunk}</Link>, link2: (chunk) => <Link href={href("/privacy#cookies")} style={{ color: "var(--sf)", textDecoration: "underline", fontWeight: 600 }}>{chunk}</Link> })}</p>
          </div>

          <button onClick={() => setExpanded(v => !v)} aria-expanded={expanded} style={{
            display: "flex", alignItems: "center", gap: 5, minHeight: 44,
            background: "none", border: "none", cursor: "pointer",
            fontSize: 13, color: "var(--text-2)", fontWeight: 600, padding: 0, marginBottom: 6,
          }}>
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            {expanded ? tr("Hide details") : tr("What cookies do we use?")}
          </button>

          {expanded && (
            <div style={{ marginBottom: 12, display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { name: "Essential cookies", desc: "Required for the site to function: authentication, security and session management. Always active.", required: true },
                { name: "Analytics cookies", desc: "Measure which pages are visited, with a random ID stored on your device. If you are signed in, visits are linked to your account. Deleted after 24 months. You can change your choice at any time on the privacy page.", required: false },
              ].map(({ name, desc, required }) => (
                <div key={name} style={{ padding: "10px 12px", borderRadius: 10, background: "var(--surface-2)", border: "1px solid var(--border-2)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "var(--text)" }}>{tr(name)}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: "var(--text-2)" }}>{required ? tr("Always on") : tr("Optional")}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 12, color: "var(--text-2)", lineHeight: 1.5 }}>{tr(desc)}</p>
                </div>
              ))}
            </div>
          )}

          {/* Equal visual weight for both choices */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <button onClick={() => accept("necessary")} style={btn}>{tr("Necessary only")}</button>
            <button onClick={() => accept("all")} style={btn}>{tr("Accept all")}</button>
          </div>
        </div>
      </div>

      <style>{`
        .cookie-banner { bottom: 24px; }
        .cookie-banner-inner { padding: 18px 20px 16px; }
        @media (max-width: 1023px) {
          .cookie-banner { bottom: calc(80px + env(safe-area-inset-bottom, 0px)); }
          .cookie-banner-inner { padding: 12px 14px; }
          .cookie-banner-icon { display: none; }
        }
        @keyframes cbSlideUp   { from { opacity:0; transform:translateX(-50%) translateY(20px) } to { opacity:1; transform:translateX(-50%) translateY(0) } }
        @keyframes cbSlideDown { from { opacity:1; transform:translateX(-50%) translateY(0) } to { opacity:0; transform:translateX(-50%) translateY(20px) } }
        @media (prefers-reduced-motion: reduce) { .cookie-banner { animation: none !important; } }
      `}</style>
    </>
  );
}
