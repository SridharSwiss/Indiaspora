"use client";

import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useTr } from "@/lib/i18n/client";

import { rich } from "@/lib/i18n/rich";
const NAV_COLS = [
  {
    heading: "Community",
    links: [
      { label: "Associations & Clubs", href: "/community/associations" },
      { label: "Temples & Spiritual", href: "/community/spiritual" },
      { label: "Panchang & Stotras", href: "/panchang" },
      { label: "Women's Network", href: "/community/women" },
      { label: "Student Groups", href: "/community/students" },
      { label: "Daily Life Hub", href: "/community/hub" },
    ],
  },
  {
    heading: "Living",
    links: [
      { label: "Welcome Guide", href: "/living/welcome" },
      { label: "Housing & Rentals", href: "/living/housing" },
      { label: "Healthcare", href: "/living/healthcare" },
      { label: "Banking & Finance", href: "/living/banking" },
      { label: "Legal & Immigration", href: "/living/legal" },
    ],
  },
  {
    heading: "Food & Culture",
    links: [
      { label: "Indian Restaurants", href: "/food/restaurants" },
      { label: "Grocery & Spices", href: "/food/grocery" },
      { label: "Supermarket Decoder", href: "/food/supermarket" },
      { label: "Festivals & Events", href: "/culture/festivals" },
      { label: "Music & Dance", href: "/culture/arts" },
    ],
  },
  {
    heading: "Business & Cities",
    links: [
      { label: "Networking & Chambers", href: "/business/networking" },
      { label: "Startups", href: "/business/startups" },
      { label: "Professional Services", href: "/business/services" },
      { label: "Zurich", href: "/cities/zurich" },
      { label: "Geneva", href: "/cities/geneva" },
      { label: "Basel", href: "/cities/basel" },
      { label: "Bern", href: "/cities/bern" },
      { label: "Lausanne", href: "/cities/lausanne" },
    ],
  },
];

export default function Footer() {
  const { tr, href } = useTr();
  const [views, setViews] = useState<number | null>(null);
  const [shown, setShown] = useState(0);
  const shownRef = useRef(0);
  // Live: fetch on load, then every 60 s while the tab is visible
  useEffect(() => {
    const load = () => { if (document.visibilityState === "visible") fetch("/api/stats", { cache: "no-store" }).then(r => r.ok ? r.json() : null).then(j => j && setViews(j.views)).catch(() => {}); };
    load();
    const id = setInterval(load, 60_000);
    document.addEventListener("visibilitychange", load);
    return () => { clearInterval(id); document.removeEventListener("visibilitychange", load); };
  }, []);
  // Count-up animation (instant for reduced-motion users)
  useEffect(() => {
    if (views === null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { shownRef.current = views; setShown(views); return; }
    const from = shownRef.current, start = performance.now(), dur = from ? 900 : 1800;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const v = Math.round(from + (views - from) * (1 - Math.pow(1 - p, 3)));
      shownRef.current = v; setShown(v);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [views]);
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="relative" style={{ background: "#1A1410", borderTop: "1px solid rgba(176,141,87,0.15)" }}>
      {/* Gold accent line */}
      <div aria-hidden style={{
        position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
        width: "40%", height: 1,
        background: "linear-gradient(90deg, transparent, rgba(176,141,87,0.6), transparent)",
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">

        {/* ── Main grid ─────────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">

          {/* Brand column — 2 cols on lg */}
          <div className="col-span-2 lg:col-span-2">
            <div className="mb-4 flex items-center gap-2.5">
              <img src="/logo.png" alt="Indiaspora" style={{ height: 34, width: "auto" }} />
              <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 18, fontWeight: 700, color: "rgba(245,237,224,0.95)" }}>
                India<span style={{ color: "#B08D57" }}>spora</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed mb-4" style={{ color: "rgba(200,185,165,0.9)" }}>
              {tr("The community hub for Indians living in Switzerland: community, culture, business and daily life.")}
            </p>
            <div className="space-y-1.5 mb-4">
              <div className="flex items-center gap-2 text-xs" style={{ color: "rgba(200,185,165,0.9)" }}>
                <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: "#B08D57" }} />
                <span>{tr("Zurich, Switzerland")}</span>
              </div>
              <div className="flex items-center gap-2 text-xs" style={{ color: "rgba(200,185,165,0.9)" }}>
                <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: "#B08D57" }} />
                <a href="mailto:hello@indiaspora.ch"
                  style={{ color: "rgba(200,185,165,0.9)", transition: "color 0.15s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#B08D57")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(200,185,165,0.9)")}>
                  hello@indiaspora.ch
                </a>
              </div>
            </div>
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/company/swiss-indiaspora/?viewAsMember=true"
              title="LinkedIn" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                width: 32, height: 32,
                color: "rgba(200,185,165,0.88)",
                border: "1px solid rgba(176,141,87,0.2)",
                borderRadius: 7, transition: "color 0.15s, border-color 0.15s, background 0.15s",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = "#0A66C2";
                (e.currentTarget as HTMLElement).style.borderColor = "#0A66C2";
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = "rgba(200,185,165,0.88)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(176,141,87,0.2)";
                (e.currentTarget as HTMLElement).style.background = "transparent";
              }}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            {/* Instagram */}
            <a
              href="https://www.instagram.com/indiaspora.ch"
              title="Instagram" aria-label="Instagram" target="_blank" rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                width: 32, height: 32,
                color: "rgba(200,185,165,0.88)",
                border: "1px solid rgba(176,141,87,0.2)",
                borderRadius: 7, marginLeft: 8, transition: "color 0.15s, border-color 0.15s, background 0.15s",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = "#E4405F";
                (e.currentTarget as HTMLElement).style.borderColor = "#E4405F";
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = "rgba(200,185,165,0.88)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(176,141,87,0.2)";
                (e.currentTarget as HTMLElement).style.background = "transparent";
              }}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
          </div>

          {/* Nav columns — each 1 col on lg */}
          {NAV_COLS.map((section) => (
            <nav key={section.heading} aria-label={tr("{section} links", { section: tr(section.heading) })}>
              <h2 className="text-xs font-bold mb-3 uppercase"
                style={{ color: "rgba(245,237,224,0.85)", letterSpacing: "0.10em", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
                {tr(section.heading)}
              </h2>
              <ul className="space-y-2" style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link href={href(link.href)} className="text-xs transition-colors"
                      style={{ color: "rgba(200,185,165,0.88)", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(245,237,224,0.9)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(200,185,165,0.88)")}>
                      {tr(link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* ── Advertise + Newsletter — combined compact strip ────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Advertise */}
          <div className="flex items-center justify-between gap-4 px-5 py-4"
            style={{ border: "1px solid rgba(176,141,87,0.22)", background: "linear-gradient(135deg, rgba(176,141,87,0.07) 0%, rgba(176,141,87,0.02) 100%)", borderRadius: 2 }}>
            <div>
              <p className="text-xs font-bold uppercase mb-0.5" style={{ color: "#B08D57", letterSpacing: "0.10em", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
                {tr("Advertise with Indiaspora")}
              </p>
              <p className="text-xs" style={{ color: "rgba(200,185,165,0.88)" }}>{tr("Banners, newsletter & city guide features")}</p>
            </div>
            <Link href={href("/advertise")}
              style={{
                display: "inline-flex", alignItems: "center",
                padding: "7px 16px", background: "#B08D57", color: "#1A1410",
                fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                textDecoration: "none", whiteSpace: "nowrap", flexShrink: 0,
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#CEB07A")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#B08D57")}>
              {tr("Advertise →")}
            </Link>
          </div>

          {/* Newsletter */}
          <div className="flex items-center gap-4 px-5 py-4"
            style={{ border: "1px solid rgba(176,141,87,0.15)", background: "rgba(255,255,255,0.02)", borderRadius: 2 }}>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold uppercase mb-0.5" style={{ color: "rgba(245,237,224,0.7)", letterSpacing: "0.10em", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
                {tr("Weekly digest")}
              </p>
              <p className="text-xs" style={{ color: "rgba(200,185,165,0.88)" }}>{tr("Events, news & community updates")}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <label htmlFor="footer-newsletter-email" className="sr-only">{tr("Email for newsletter")}</label>
              <input id="footer-newsletter-email" type="email" placeholder="your@email.com" aria-label={tr("Email for newsletter")}
                className="px-3 py-2 text-xs w-36 focus:outline-none"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(176,141,87,0.22)",
                  color: "rgba(245,237,224,0.9)",
                }} />
              <button style={{
                padding: "7px 14px", background: "#B08D57", color: "#1A1410",
                fontSize: 12, fontWeight: 700, letterSpacing: "0.10em", textTransform: "uppercase",
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                border: "none", cursor: "pointer", whiteSpace: "nowrap",
              }}>
                {tr("Go")}
              </button>
            </div>
          </div>
        </div>

        {/* ── Live visitor counter ───────────────────────────────────────── */}
        {views !== null && (
          <div className="flex justify-center mb-6">
            <div className="visit-counter">
              {rich(tr("<span/><span2>Live</span2><span3/><span2>page views in 2026</span2>"), { span: () => <span className="visit-dot" aria-hidden />, span2: (chunk) => <span className="visit-label">{chunk}</span>, span3: () => <span className="visit-num" aria-live="polite">{shown.toLocaleString("en-US")}</span> })}
            </div>
            <style>{`
              .visit-counter{display:inline-flex;align-items:center;gap:12px;padding:12px 22px;border-radius:999px;
                background:linear-gradient(135deg,rgba(201,169,110,.14),rgba(184,34,34,.12));
                border:1px solid rgba(201,169,110,.45);box-shadow:0 0 28px rgba(201,169,110,.18),inset 0 0 18px rgba(201,169,110,.08);
                font-family:'Plus Jakarta Sans',system-ui,sans-serif;position:relative;overflow:hidden}
              .visit-counter::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,rgba(255,240,210,.18) 50%,transparent 70%);
                transform:translateX(-100%);animation:visitShine 4s ease-in-out infinite}
              .visit-num{font-family:'Playfair Display',Georgia,serif;font-weight:800;font-size:clamp(1.5rem,4vw,2rem);line-height:1;
                font-variant-numeric:tabular-nums;background:linear-gradient(90deg,#F5D99A,#C9A96E,#E8B04A,#F5D99A);background-size:200% auto;
                -webkit-background-clip:text;background-clip:text;color:transparent;animation:visitGold 5s linear infinite}
              .visit-label{font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:rgba(232,220,200,.85)}
              .visit-dot{width:9px;height:9px;border-radius:50%;background:#22C55E;box-shadow:0 0 0 0 rgba(34,197,94,.7);animation:visitPulse 1.8s infinite}
              @keyframes visitPulse{0%{box-shadow:0 0 0 0 rgba(34,197,94,.7)}70%{box-shadow:0 0 0 10px rgba(34,197,94,0)}100%{box-shadow:0 0 0 0 rgba(34,197,94,0)}}
              @keyframes visitGold{to{background-position:200% center}}
              @keyframes visitShine{0%,60%{transform:translateX(-100%)}100%{transform:translateX(100%)}}
              @media (max-width:480px){.visit-counter{flex-wrap:wrap;justify-content:center;gap:8px;border-radius:20px}}
              @media (prefers-reduced-motion:reduce){.visit-counter::after,.visit-num,.visit-dot{animation:none}}
            `}</style>
          </div>
        )}

        {/* ── Bottom bar ────────────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-5"
          style={{ borderTop: "1px solid rgba(176,141,87,0.1)" }}>
          <p className="text-xs" style={{ color: "rgba(200,185,165,0.88)", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
            {tr("© 2026 Indiaspora Community Hub. All rights reserved.")}

          </p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            {[
              { label: "Privacy", href: "/privacy" },
              { label: "Image credits", href: "/credits" },
              { label: "Terms", href: "/terms" },
              { label: "Cookies", href: "/privacy#cookies" },
              { label: "Unsubscribe", href: "/unsubscribe" },
              { label: "Seek Advice", href: "/advice" },
              { label: "Contact", href: "/contact" },
            ].map((l) => (
              <Link key={l.label} href={href(l.href)} className="text-xs transition-colors"
                style={{ color: "rgba(200,185,165,0.88)", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(245,237,224,1)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(200,185,165,0.88)")}>
                {tr(l.label)}
              </Link>
            ))}
            <span className="text-xs" style={{ color: "rgba(200,185,165,0.88)" }}>🇮🇳🇨🇭</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
