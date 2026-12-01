"use client";

import EmojiIcon from "@/components/ui/EmojiIcon";
import { useState, useEffect, useCallback } from "react";

export type EventItem = {
  title: string;
  date: string;
  location: string;
  category: string;
  description: string;
  organiser?: string;
  color: string;
  url: string;
  image: string;
  daysUntil?: number; // undefined = no urgency highlight
};

function EventCard({
  event,
  muted,
  onOpen,
}: {
  event: EventItem;
  muted?: boolean;
  onOpen: (e: EventItem) => void;
}) {
  return (
    <button
      onClick={() => onOpen(event)}
      className={`glass rounded-2xl overflow-hidden card-hover block group text-left w-full${muted ? " opacity-55" : ""}`}
      style={{ textDecoration: "none", border: "none", padding: 0, cursor: "pointer" }}
    >
      {event.image && (
        <div className="relative h-44 overflow-hidden">
          <img
            src={event.image}
            alt={event.title}
            width={600}
            height={352}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3">
            <span
              className="text-xs px-2 py-1 rounded-full font-medium text-white"
              style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }}
            >
              {event.category}
            </span>
          </div>
        </div>
      )}
      <div className="p-5 flex flex-col gap-3">
        <h3 className="font-bold text-base leading-snug group-hover:text-violet-400 transition-colors" style={{ color: "var(--text)" }}>
          {event.title}
        </h3>
        {event.date && (() => {
          const d = event.daysUntil;
          const urgent  = d !== undefined && d <= 3;
          const soon    = d !== undefined && d <= 7  && !urgent;
          const near    = d !== undefined && d <= 14 && !urgent && !soon;
          const color   = urgent ? "#ef4444" : soon ? "#f97316" : near ? "#eab308" : "var(--accent, #a855f7)";
          const bg      = urgent ? "rgba(239,68,68,0.10)" : soon ? "rgba(249,115,22,0.10)" : near ? "rgba(234,179,8,0.10)" : "transparent";
          const label   = urgent ? ` · in ${d}d` : soon ? ` · in ${d}d` : near ? ` · in ${d}d` : "";
          return (
            <div className="flex items-center gap-2">
              <span className="rounded-full shrink-0" style={{ width: 3, minHeight: "2rem", background: color }} />
              <div style={{ display: "flex", alignItems: "center", gap: 6, padding: urgent || soon || near ? "2px 8px" : "0", borderRadius: 999, background: bg }}>
                <p className="text-sm font-semibold" style={{ color }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 7 }}><EmojiIcon e="📅" size={17} /></span>{event.date}</p>
                {label && <span style={{ fontSize: 10, fontWeight: 800, color, letterSpacing: "0.05em" }}>{label}</span>}
              </div>
            </div>
          );
        })()}
        {event.location && (
          <p className="text-xs" style={{ color: "var(--text-2)" }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 7 }}><EmojiIcon e="📍" size={17} /></span>{event.location}</p>
        )}
        {event.description && (
          <p className="text-xs leading-relaxed line-clamp-3" style={{ color: "var(--text-2)" }}>{event.description}</p>
        )}
        <div className="flex items-center justify-between pt-1 border-t" style={{ borderColor: "var(--border, rgba(255,255,255,0.08))" }}>
          {event.organiser && (() => { const org = event.organiser.replace(/^by[:\s]+/i, "").trim(); return org ? <span className="text-xs font-medium" style={{ color: "var(--text-2)" }}>by {org}</span> : <span />; })()}
          <span className="text-xs font-semibold text-violet-400 group-hover:text-violet-300 transition-colors">
            View details ↗
          </span>
        </div>
      </div>
    </button>
  );
}

function EventLightbox({ event, onClose }: { event: EventItem; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal
      aria-label={event.title}
      style={{ position: "fixed", inset: 0, zIndex: 500 }}
    >
      <style>{`
        @keyframes lbIn    { from { opacity:0; transform:scale(0.93) translateY(12px); } to { opacity:1; transform:none; } }
        @keyframes lbUp    { from { opacity:0; transform:translateY(100%); } to { opacity:1; transform:translateY(0); } }

        /* ── Desktop: centered dialog ─────────────────────────────── */
        .lb-outer {
          display: flex; align-items: center; justify-content: center;
          position: absolute; inset: 0; padding: 16px;
        }
        .lb-panel {
          position: relative; z-index: 1;
          display: flex; flex-direction: column;
          background: var(--surface);
          border-radius: 20px;
          border: 1px solid var(--border-2);
          box-shadow: 0 32px 80px rgba(0,0,0,0.45);
          max-width: 900px; width: 100%;
          max-height: 92vh;
          overflow: hidden;
          animation: lbIn 0.22s cubic-bezier(0.16,1,0.3,1) both;
        }
        .lb-body {
          display: flex; flex-direction: row; flex-wrap: wrap;
          flex: 1; overflow: hidden;
        }
        .lb-img-pane {
          flex: 0 0 45%; min-width: 220px; max-width: 45%;
          position: relative; overflow: hidden;
        }
        .lb-img-pane img { width:100%; height:100%; object-fit:cover; min-height:240px; display:block; }
        .lb-text-pane {
          flex: 1; min-width: 260px;
          padding: clamp(16px,3.5vw,32px) clamp(16px,3vw,28px) clamp(16px,3vw,28px);
          overflow-y: auto;
          display: flex; flex-direction: column; gap: 16px;
        }

        /* ── Mobile: full-height bottom sheet ────────────────────── */
        @media (max-width: 640px) {
          .lb-outer { align-items: flex-end; padding: 0; }
          .lb-panel {
            border-radius: 20px 20px 0 0;
            max-width: 100%; max-height: 92svh;
            height: auto;
            overflow-y: auto; overflow-x: hidden;
            animation: lbUp 0.3s cubic-bezier(0.16,1,0.3,1) both;
          }
          .lb-body { flex-direction: column; overflow: visible; }
          /* Image: full width, natural height, never cropped */
          .lb-img-pane {
            flex: none; width: 100%; max-width: 100%;
            height: auto; min-height: unset;
            position: relative; overflow: hidden;
          }
          .lb-img-pane img {
            width: 100%; height: auto;
            min-height: unset; max-height: 60svh;
            object-fit: contain;
            background: #000;
            display: block;
          }
          .lb-text-pane { overflow-y: visible; min-width: unset; padding: 20px 18px 32px; }
        }
      `}</style>

      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "absolute", inset: 0,
          background: "rgba(0,0,0,0.78)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
        }}
      />

      <div className="lb-outer">
        {/* Panel */}
        <div className="lb-panel">
          {/* Close */}
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              position: "absolute", top: 14, right: 14, zIndex: 10,
              width: 36, height: 36, borderRadius: "50%",
              background: "rgba(0,0,0,0.55)", backdropFilter: "blur(6px)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#fff", fontSize: 18, lineHeight: 1,
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer",
            }}
          >×</button>

          {/* Content */}
          <div className="lb-body">
            {/* Image */}
            {event.image && (
              <div className="lb-img-pane">
                <img src={event.image} alt={event.title} width={1200} height={800} loading="lazy" decoding="async" />
                <span style={{
                  position: "absolute", top: 14, left: 14,
                  fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                  padding: "4px 10px", borderRadius: 999,
                  background: "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)", color: "#fff",
                }}>{event.category}</span>
              </div>
            )}

            {/* Text */}
            <div className="lb-text-pane">
              <h2 style={{
                margin: 0, fontSize: 22, fontWeight: 800, lineHeight: 1.2,
                fontFamily: "'Playfair Display', Georgia, serif", color: "var(--text)",
              }}>{event.title}</h2>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {event.date && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 16 }}>📅</span>
                    <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>{event.date}</span>
                  </div>
                )}
                {event.location && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 16 }}>📍</span>
                    <span style={{ fontSize: 14, color: "var(--text-2)" }}>{event.location}</span>
                  </div>
                )}
                {event.organiser && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 16 }}>🏛️</span>
                    <span style={{ fontSize: 13, color: "var(--text-2)" }}>by {event.organiser.replace(/^by[:\s]+/i, "").trim()}</span>
                  </div>
                )}
              </div>

              {event.description && (
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.7, color: "var(--text-2)" }}>{event.description}</p>
              )}

              {event.url && (
                <div style={{ marginTop: "auto", paddingTop: 8, borderTop: "1px solid var(--border-2)" }}>
                  <p style={{ margin: "0 0 10px", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-3)" }}>
                    Official event page
                  </p>
                  <a
                    href={event.url} target="_blank" rel="noopener noreferrer"
                    style={{
                      display: "flex", alignItems: "center", gap: 8,
                      padding: "13px 20px", borderRadius: 12,
                      background: "linear-gradient(135deg,#7c3aed,#a855f7)",
                      color: "#fff", fontSize: 14, fontWeight: 700,
                      textDecoration: "none",
                      boxShadow: "0 4px 18px rgba(124,58,237,0.35)",
                      transition: "opacity 0.15s, transform 0.15s",
                    }}
                    onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.opacity = "0.88"; el.style.transform = "translateY(-1px)"; }}
                    onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.opacity = "1"; el.style.transform = "none"; }}
                  >
                    <span style={{ fontSize: 18, flexShrink: 0 }}>🔗</span>
                    <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {event.url.replace(/^https?:\/\//, "")}
                    </span>
                    <span style={{ flexShrink: 0 }}>↗</span>
                  </a>
                </div>
              )}

              <p style={{ margin: "4px 0 0", fontSize: 11, color: "var(--text-3)" }}>
                Press <kbd style={{ padding: "1px 5px", borderRadius: 4, border: "1px solid var(--border-2)", fontSize: 10, fontFamily: "monospace" }}>Esc</kbd> or tap outside to close
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const BANNER_DURATION = 15000;

function FeaturedEventBanner({ event, onClose }: { event: EventItem; onClose: () => void }) {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const start = Date.now();
    const tick = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.max(0, 100 - (elapsed / BANNER_DURATION) * 100);
      setProgress(pct);
      if (pct === 0) clearInterval(tick);
    }, 50);
    const timer = setTimeout(onClose, BANNER_DURATION);
    return () => { clearInterval(tick); clearTimeout(timer); };
  }, [onClose]);

  return (
    <div className="feat-wrap" style={{ position: "fixed", inset: 0, zIndex: 500 }}>
      <style>{`
        @keyframes featIn { from { opacity:0; transform:scale(0.94) translateY(12px); } to { opacity:1; transform:none; } }
        @media (max-width: 768px) { .feat-wrap { display: none !important; } }
        .feat-outer { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; padding:24px; pointer-events:none; }
        .feat-panel {
          position:relative; pointer-events:auto; display:flex; flex-direction:column;
          width:100%; max-width:860px; max-height:88vh; overflow:hidden;
          background:var(--surface); border:1px solid var(--border-2); border-radius:20px;
          box-shadow:0 32px 80px rgba(0,0,0,0.5);
          animation: featIn 0.3s cubic-bezier(0.16,1,0.3,1) both;
        }
        .feat-body { display:flex; flex-direction:row; flex:1; min-height:0; overflow:hidden; }
        .feat-img { flex:0 0 45%; max-width:45%; position:relative; overflow:hidden; }
        .feat-img img { width:100%; height:100%; min-height:320px; object-fit:cover; display:block; }
        .feat-text { flex:1; min-width:0; padding:36px 28px 28px; overflow-y:auto; display:flex; flex-direction:column; gap:16px; }
      `}</style>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.72)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }} />

      <div className="feat-outer">
        <div className="feat-panel" >
          {/* Featured badge */}
          <div className="feat-badge" style={{
            position: "absolute", top: 14, left: 14, zIndex: 10,
            display: "flex", alignItems: "center", gap: 6,
            padding: "4px 10px", borderRadius: 999,
            background: "linear-gradient(135deg,#7c3aed,#a855f7)",
            color: "#fff", fontSize: 10, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase",
          }}>✦ Featured Event</div>

          {/* Close */}
          <button onClick={onClose} aria-label="Close" style={{
            position: "absolute", top: 14, right: 14, zIndex: 10,
            width: 36, height: 36, borderRadius: "50%",
            background: "rgba(0,0,0,0.55)", backdropFilter: "blur(6px)",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "#fff", fontSize: 18, lineHeight: 1,
            display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
          }}>×</button>

          {/* Body */}
          <div className="feat-body">
            {event.image && (
              <div className="feat-img">
                <img src={event.image} alt={event.title} width={1200} height={800} loading="lazy" decoding="async" />
                <span style={{
                  position: "absolute", top: 14, left: 14,
                  fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                  padding: "4px 10px", borderRadius: 999,
                  background: "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)", color: "#fff",
                }}>{event.category}</span>
              </div>
            )}
            <div className="feat-text">
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, lineHeight: 1.2, fontFamily: "'Playfair Display', Georgia, serif", color: "var(--text)" }}>
                {event.title}
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {event.date && <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ fontSize: 15 }}>📅</span><span style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>{event.date}</span></div>}
                {event.location && <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ fontSize: 15 }}>📍</span><span style={{ fontSize: 13, color: "var(--text-2)" }}>{event.location}</span></div>}
                {event.organiser && <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ fontSize: 15 }}>🏛️</span><span style={{ fontSize: 12, color: "var(--text-2)" }}>by {event.organiser.replace(/^by[:\s]+/i, "").trim()}</span></div>}
              </div>
              {event.description && <p style={{ margin: 0, fontSize: 13, lineHeight: 1.7, color: "var(--text-2)" }}>{event.description}</p>}
              {event.url && (
                <div style={{ marginTop: "auto", paddingTop: 8, borderTop: "1px solid var(--border-2)" }}>
                  <a href={event.url} target="_blank" rel="noopener noreferrer" style={{
                    display: "flex", alignItems: "center", gap: 8,
                    padding: "11px 18px", borderRadius: 10,
                    background: "linear-gradient(135deg,#7c3aed,#a855f7)",
                    color: "#fff", fontSize: 13, fontWeight: 700,
                    textDecoration: "none", boxShadow: "0 4px 18px rgba(124,58,237,0.35)",
                  }}>
                    <span>🔗</span>
                    <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{event.url.replace(/^https?:\/\//, "")}</span>
                    <span>↗</span>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ height: 3, background: "var(--border-2, rgba(255,255,255,0.08))", flexShrink: 0 }}>
            <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg,#7c3aed,#a855f7)", transition: "width 0.05s linear" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function EventsGrid({ events, muted, featured }: { events: EventItem[]; muted?: boolean; featured?: EventItem }) {
  const [selected, setSelected] = useState<EventItem | null>(null);
  const [showFeatured, setShowFeatured] = useState(!!featured);

  const openEvent = useCallback((event: EventItem) => {
    setSelected(event);
    history.pushState({ eventLightbox: true }, "");
  }, []);

  const closeEvent = useCallback(() => {
    setSelected(null);
  }, []);

  const closeFeatured = useCallback(() => {
    setShowFeatured(false);
  }, []);

  // Handle browser back button
  useEffect(() => {
    const onPop = () => setSelected(null);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return (
    <>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {events.map((event) => (
          <EventCard key={event.title + event.date} event={event} muted={muted} onOpen={openEvent} />
        ))}
        {events.length === 0 && (
          <p className="col-span-3 text-sm" style={{ color: "var(--text-2)" }}>
            No upcoming events listed yet. Check back soon.
          </p>
        )}
      </div>
      {selected && <EventLightbox event={selected} onClose={closeEvent} />}
      {showFeatured && featured && !selected && <FeaturedEventBanner event={featured} onClose={closeFeatured} />}
    </>
  );
}
