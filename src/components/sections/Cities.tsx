"use client";
import { opt, optSet } from "@/lib/img";
import { useTr } from "@/lib/i18n/client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, ArrowRight, Users } from "lucide-react";
import { CITIES } from "@/lib/data";
import AnimateIn from "@/components/ui/AnimateIn";

import { rich } from "@/lib/i18n/rich";
const CITY_PALETTE = [
  { bg: "rgba(201,169,110,0.14)", accent: "#CEB07A", dot: "#C9A96E", header: "rgba(40,28,10,0.95)" },
  { bg: "rgba(80,120,180,0.14)",  accent: "#80A8D0", dot: "#7AAAD0", header: "rgba(10,18,34,0.95)" },
  { bg: "rgba(200,140,80,0.14)",  accent: "#D4906A", dot: "#C88860", header: "rgba(36,18,8,0.95)"  },
  { bg: "rgba(140,90,170,0.14)",  accent: "#B880C8", dot: "#A870C0", header: "rgba(22,10,28,0.95)" },
  { bg: "rgba(80,150,110,0.14)",  accent: "#70BC92", dot: "#60AE82", header: "rgba(10,22,14,0.95)" },
  { bg: "rgba(190,90,100,0.14)",  accent: "#C87880", dot: "#B86870", header: "rgba(26,8,10,0.95)"  },
];

export default function Cities() {
  const { tr, href } = useTr();
  const [activeCity, setActiveCity] = useState(0);
  const city = CITIES[activeCity];
  const pal = CITY_PALETTE[activeCity % CITY_PALETTE.length];

  return (
    <section
      id="cities"
      style={{ background: "var(--surface)", padding: "clamp(48px,8vw,96px) 0", position: "relative", overflow: "hidden" }}
    >
      {/* Ambient orb */}
      <div aria-hidden style={{
        position: "absolute", top: "10%", right: "-5%",
        width: "45vw", height: "45vw",
        background: `radial-gradient(ellipse, ${pal.bg.replace("0.14", "0.08")} 0%, transparent 65%)`,
        pointerEvents: "none", filter: "blur(80px)",
        transition: "background 0.5s",
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ position: "relative" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <AnimateIn from="up">
            <span className="tag" style={{ marginBottom: 20, display: "inline-flex" }}>{tr("City Guides")}</span>
            <h2 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700, lineHeight: 1.1,
              color: "var(--text)", margin: "0 0 16px",
            }}>
              {rich(tr("Indians Across <em>Switzerland</em>"), { em: (chunk) => <em className="gradient-text" style={{ fontStyle: "italic" }}>{chunk}</em> })}
            </h2>
          </AnimateIn>
          <AnimateIn from="up" delay={80}>
            <p style={{
              fontSize: 15, color: "var(--text-2)", lineHeight: 1.7,
              maxWidth: 480, margin: "0 auto",
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
            }}>
              {tr("Tailored guides for each Swiss city where the Indian community thrives")}
            </p>
          </AnimateIn>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, alignItems: "start" }} className="cities-grid">

          {/* City detail — now LEFT column (reversed from LivingGuide) */}
          <AnimateIn from="left" threshold={0.1}>
            <div style={{
              background: "var(--surface)",
              border: `1px solid ${pal.accent}33`,
              borderRadius: 28, overflow: "hidden",
              boxShadow: `0 8px 40px ${pal.bg}`,
              transition: "border-color 0.35s, box-shadow 0.35s",
            }}>
              {/* Signature photo */}
              <div style={{ position: "relative", height: "clamp(150px,22vw,230px)", background: "var(--surface-2)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img key={city.slug} src={opt(`/images/cities/winter/${city.slug}.webp`, 1080)} srcSet={optSet(`/images/cities/winter/${city.slug}.webp`, [640, 1080, 1920])} sizes="(min-width: 1024px) 60vw, 100vw" alt={tr("{city} in winter, Switzerland", { city: city.name })} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <div aria-hidden style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 45%, rgba(0,0,0,0.45) 100%)" }} />
              </div>
              {/* Hero header */}
              <div style={{
                padding: "clamp(20px,4vw,36px) clamp(16px,3.5vw,32px)",
                background: pal.bg,
                borderBottom: `1px solid ${pal.accent}22`,
                position: "relative", overflow: "hidden",
              }}>
                <div aria-hidden style={{
                  position: "absolute", top: "-30%", right: "-10%",
                  width: "60%", height: "160%",
                  background: `radial-gradient(ellipse, ${pal.accent}22 0%, transparent 65%)`,
                  pointerEvents: "none",
                }} />
                <div style={{ position: "relative" }}>
                  <div style={{
                    display: "flex", alignItems: "center", gap: 6, marginBottom: 12,
                    fontSize: 12, fontWeight: 600, letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--text-2)",
                    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  }}>
                    <MapPin style={{ width: 12, height: 12 }} />
                    {tr("Switzerland")}
                  </div>
                  <h3 style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                    fontWeight: 700, color: "var(--text)", marginBottom: 10,
                  }}>
                    {city.name}
                  </h3>
                  <p style={{
                    fontSize: 14, color: "var(--text-2)", lineHeight: 1.65, maxWidth: 420,
                    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", marginBottom: 16,
                  }}>
                    {tr(city.description)}
                  </p>
                  <div style={{
                    display: "inline-flex", alignItems: "center", gap: 6,
                    padding: "5px 12px", borderRadius: 999,
                    background: `${pal.accent}18`, border: `1px solid ${pal.accent}33`,
                    fontSize: 12, fontWeight: 700, color: "var(--text)",
                    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                  }}>
                    <Users style={{ width: 11, height: 11 }} />
                    {tr(city.population)}
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div style={{ padding: "clamp(16px,3vw,28px) clamp(16px,3.5vw,32px)" }}>
                <div style={{
                  fontSize: 12, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase",
                  color: "var(--text-2)", marginBottom: 18,
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                }}>
                  {tr("Community Highlights")}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 28 }} className="city-highlights-grid">
                  {city.highlights.map((h) => (
                    <div key={h} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13 }}>
                      <span style={{
                        width: 20, height: 20, borderRadius: "50%", flexShrink: 0,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        background: `${pal.accent}18`, marginTop: 1,
                      }}>
                        <span style={{
                          width: 6, height: 6, borderRadius: "50%",
                          background: pal.accent, display: "block",
                        }} />
                      </span>
                      <span style={{ color: "var(--text-2)", lineHeight: 1.55, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
                        {tr(h)}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", gap: 10 }}>
                  {rich(tr("<link/><link2>Events in {city}</link2>", { city: city.name }), { link: () => <Link href={href(`/cities/${city.slug}`)} style={{
                    display: "inline-flex", alignItems: "center", gap: 8,
                    padding: "11px 22px", borderRadius: 999,
                    background: pal.accent, color: "#1A1410",
                    fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
                    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                    textDecoration: "none",
                    transition: "opacity 0.2s, transform 0.2s",
                  }}
                    onMouseEnter={e => (e.currentTarget.style.opacity = "0.88")}
                    onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
                  >
                    {tr("{city} Guide", { city: city.name })} <ArrowRight style={{ width: 12, height: 12 }} />
                  </Link>, link2: (chunk) => <Link href={href(`/events?city=${city.slug}`)} style={{
                    display: "inline-flex", alignItems: "center", gap: 8,
                    padding: "11px 22px", borderRadius: 999,
                    background: "var(--surface-2)",
                    color: "var(--text-2)",
                    fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase",
                    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                    border: "1px solid var(--border-2)", textDecoration: "none",
                    transition: "border-color 0.2s, color 0.2s",
                  }}>{chunk}</Link> })}
                </div>
              </div>
            </div>
          </AnimateIn>

          {/* City selector — now RIGHT column */}
          <AnimateIn from="right" threshold={0.1}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {CITIES.map((c, i) => {
                const p = CITY_PALETTE[i % CITY_PALETTE.length];
                const isActive = activeCity === i;
                return (
                  <button
                    key={c.name}
                    onClick={() => setActiveCity(i)}
                    style={{
                      display: "flex", alignItems: "center", gap: 14,
                      padding: "14px 18px", borderRadius: 16,
                      border: isActive ? `1px solid ${p.accent}44` : "1px solid var(--border)",
                      background: isActive ? p.bg : "var(--surface-2)",
                      cursor: "pointer", textAlign: "left",
                      transition: "all 0.25s cubic-bezier(0.16,1,0.3,1)",
                      boxShadow: isActive ? `0 4px 20px ${p.bg}` : "none",
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={opt(c.image, 96)} alt="" width={44} height={44} loading="lazy" style={{
                      width: 44, height: 44, borderRadius: 12, flexShrink: 0, objectFit: "cover",
                      boxShadow: isActive ? `0 0 0 2px ${p.accent}` : "0 0 0 1px var(--border)",
                      transition: "box-shadow 0.25s",
                    }} />
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontSize: 14, fontWeight: 700,
                        color: isActive ? "var(--text)" : "var(--text-2)",
                        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                        marginBottom: 2, transition: "color 0.25s",
                      }}>
                        {c.name}
                      </div>
                      <div style={{ fontSize: 12, color: "var(--text-2)", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
                        {tr(c.population)}
                      </div>
                    </div>
                    {isActive && (
                      <div style={{
                        width: 8, height: 8, borderRadius: "50%",
                        background: p.accent, flexShrink: 0,
                        boxShadow: `0 0 0 3px ${p.bg}`,
                        animation: "city-pulse 2s ease-in-out infinite",
                      }} />
                    )}
                  </button>
                );
              })}
            </div>
          </AnimateIn>

        </div>
      </div>

      <style>{`
        @keyframes city-pulse {
          0%,100% { box-shadow: 0 0 0 3px transparent; }
          50%      { box-shadow: 0 0 0 5px rgba(201,169,110,0.15); }
        }
        @media (max-width: 900px) {
          /* On mobile, show selector first, then detail */
          .cities-grid { grid-template-columns: 1fr !important; grid-template-areas: "selector" "detail" !important; }
          .cities-detail { grid-area: detail; }
          .cities-selector { grid-area: selector; }
          .city-highlights-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
