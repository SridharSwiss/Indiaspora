"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, CalendarDays, ShoppingBasket, Compass, BookOpen } from "lucide-react";
import JoinModal from "@/components/JoinModal";

// Neutral, unbranded royalty-free photos (no staged "Indiaspora" events or signage)
const BG_IMAGE = "/images/cities/gallery/zurich-3.webp";
const SIDE_IMAGE = "/images/cities/gallery/zurich-1.webp";

// Small rotating accent under the stable headline
const ACCENT_WORDS = ["events", "grocery stores", "temples", "associations", "practical guides"];

const SHORTCUTS = [
  { href: "/events", label: "Events", icon: CalendarDays },
  { href: "/food/grocery", label: "Indian grocery", icon: ShoppingBasket },
  { href: "/living/first-30-days", label: "Moving guide", icon: Compass },
  { href: "/living/indian-passport-renewal-switzerland", label: "Passport renewal", icon: BookOpen },
];

const SANS = "'Plus Jakarta Sans', system-ui, sans-serif";

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [joinOpen, setJoinOpen] = useState(false);
  // The 4 MB intro video only loads on wide screens, without reduced motion, after first paint.
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!reduce && desktop && !conn?.saveData) {
      const id = window.setTimeout(() => setShowVideo(true), 2500);
      return () => window.clearTimeout(id);
    }
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setWordIndex((p) => (p + 1) % ACCENT_WORDS.length), 3200);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden" style={{ minHeight: "100svh", background: "#0E0C09" }}>
      {/* Static neutral background photo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        aria-hidden
        src={BG_IMAGE}
        alt=""
        fetchPriority="high"
        style={{
          position: "absolute", inset: 0, width: "100%", height: "100%",
          objectFit: "cover", objectPosition: "center 40%",
          opacity: 0.22, filter: "saturate(0.6)",
        }}
      />

      {showVideo && (
        <video
          aria-hidden
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster={BG_IMAGE}
          style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", objectPosition: "center 30%",
            opacity: 0.22, filter: "saturate(0.6) brightness(0.9)",
          }}
        >
          <source src="/intro.mp4" type="video/mp4" />
        </video>
      )}

      {/* Dark overlay for legibility */}
      <div
        aria-hidden
        style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(160deg, rgba(22,16,8,0.94) 0%, rgba(14,12,9,0.86) 35%, rgba(18,14,8,0.82) 60%, rgba(14,12,9,0.94) 100%)",
        }}
      />

      <div
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 hero-grid"
        style={{
          minHeight: "100svh",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          alignItems: "center",
          gap: "clamp(32px, 5vw, 80px)",
          paddingTop: "clamp(100px, 14vw, 140px)",
          paddingBottom: "clamp(80px, 10vw, 120px)",
        }}
      >
        <div style={{ maxWidth: 680 }}>
          <p style={{
            display: "inline-block", marginBottom: 24,
            padding: "6px 16px", borderRadius: 999,
            background: "rgba(201,169,110,0.10)", border: "1px solid rgba(201,169,110,0.30)",
            fontSize: 12, fontWeight: 700, color: "#E0C48E", fontFamily: SANS, letterSpacing: "0.06em",
          }}>
            Free, independent community guide
          </p>

          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(2.2rem, 5.2vw, 4.6rem)",
              fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.02em",
              color: "rgba(245,240,230,0.97)", marginBottom: 20,
            }}
          >
            Everything Indians in Switzerland need, <em style={{ color: "var(--in-hi)" }}>in one place</em>
          </h1>

          <p style={{ fontSize: "clamp(0.95rem, 1.6vw, 1.1rem)", color: "rgba(225,215,198,0.92)", lineHeight: 1.7, maxWidth: 520, marginBottom: 10, fontFamily: SANS }}>
            Upcoming events, Indian grocery stores and restaurants, temples and associations,
            and step-by-step guides for permits, insurance and passports.
          </p>
          <p aria-live="off" style={{ fontSize: 14, color: "rgba(225,215,198,0.80)", marginBottom: 36, fontFamily: SANS }}>
            Find{" "}
            <span key={wordIndex} style={{ display: "inline-block", color: "var(--in-hi)", fontWeight: 700, animation: "word-in 0.45s cubic-bezier(0.16,1,0.3,1) both" }}>
              {ACCENT_WORDS[wordIndex]}
            </span>{" "}
            near you.
          </p>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 36 }}>
            <Link
              href="/events"
              className="hero-cta-primary"
              style={{
                display: "inline-flex", alignItems: "center", gap: 9,
                padding: "14px clamp(20px,4vw,32px)", borderRadius: 999,
                background: "var(--in)", color: "var(--on-in)",
                fontSize: 13, fontWeight: 800, letterSpacing: "0.06em",
                fontFamily: SANS, textDecoration: "none",
                boxShadow: "0 4px 28px rgba(201,169,110,0.30)",
              }}
            >
              Explore upcoming events
              <ArrowRight style={{ width: 15, height: 15 }} />
            </Link>
            <button
              type="button"
              onClick={() => setJoinOpen(true)}
              className="hero-cta-secondary"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "13px clamp(18px,3.5vw,28px)", borderRadius: 999,
                background: "rgba(201,169,110,0.08)", color: "rgba(240,228,205,0.95)",
                fontSize: 13, fontWeight: 700, letterSpacing: "0.06em", fontFamily: SANS,
                border: "1px solid rgba(201,169,110,0.40)", cursor: "pointer",
              }}
            >
              Join free
            </button>
          </div>

          {/* Task shortcuts */}
          <nav aria-label="Popular pages" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {SHORTCUTS.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 7,
                  padding: "8px 14px", borderRadius: 999,
                  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,169,110,0.22)",
                  color: "rgba(240,235,224,0.92)", fontSize: 13, fontWeight: 600,
                  fontFamily: SANS, textDecoration: "none",
                }}
              >
                <Icon style={{ width: 14, height: 14, color: "var(--in-hi)" }} aria-hidden />
                {label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right: neutral Zurich photo */}
        <div className="hero-img-wrap" style={{ alignSelf: "center", flexShrink: 0, position: "relative" }}>
          <div style={{
            width: "clamp(320px, 32vw, 520px)", aspectRatio: "1", borderRadius: "50%", padding: 5,
            background: "linear-gradient(135deg, rgba(201,169,110,0.65) 0%, rgba(206,176,122,0.20) 50%, rgba(176,128,112,0.50) 100%)",
            boxShadow: "0 0 80px rgba(201,169,110,0.18)",
          }}>
            <div style={{ width: "100%", height: "100%", borderRadius: "50%", overflow: "hidden" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SIDE_IMAGE}
                alt="Zurich old town and the Grossmünster across the Limmat"
                loading="lazy"
                decoding="async"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
              />
            </div>
          </div>
        </div>
      </div>

      <a
        href="#categories"
        aria-label="Scroll to explore"
        style={{
          position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
          color: "rgba(224,196,142,0.75)", fontSize: 11, fontWeight: 700,
          letterSpacing: "0.3em", textTransform: "uppercase", fontFamily: SANS, textDecoration: "none",
        }}
      >
        <span>Explore</span>
        <ChevronDown className="animate-bob" style={{ width: 16, height: 16 }} />
      </a>

      <style>{`
        @keyframes word-in { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }
        .hero-cta-primary:hover { background: var(--in-hi) !important; }
        .hero-cta-secondary:hover { border-color: rgba(206,176,122,0.75) !important; }
        @media (max-width: 900px) {
          .hero-img-wrap { display: none !important; }
          .hero-grid { grid-template-columns: 1fr !important; }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-bob { animation: none !important; }
        }
      `}</style>

      <JoinModal open={joinOpen} onClose={() => setJoinOpen(false)} />
    </section>
  );
}
