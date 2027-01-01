"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useTr } from "@/lib/i18n/client";
import ChristmasCard, { isChristmas } from "@/components/ui/ChristmasCard";
import { isNewYear } from "@/components/ui/NewYearBanner";

// Shows the Indiaspora intro video in a popup once per day per visitor (stored in localStorage).
// It pauses until 6 January 2027, while the New Year banner greets visitors.
// The video file only downloads when the popup opens.
// On 25 and 26 December 2026 the Christmas card takes its place (also on phones: it is only one image).
const KEY = "intro-video-last-shown";
const XMAS_KEY = "christmas-card-last-shown";

export default function IntroVideoPopup() {
  const { tr } = useTr();
  const [open, setOpen] = useState(false);
  const [xmas, setXmas] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let today = "";
    const christmas = isChristmas();
    if (!christmas && isNewYear()) return;
    const key = christmas ? XMAS_KEY : KEY;
    try {
      today = new Date().toISOString().slice(0, 10);
      if (localStorage.getItem(key) === today) return;
    } catch { return; }
    // Skip on phones and on data-saving or slow connections: the page itself loads first
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (!christmas && (window.innerWidth < 768 || conn?.saveData || /(^|-)2g|3g/.test(conn?.effectiveType ?? ""))) return;
    // Wait until the cookie choice is made, so the two don't overlap
    let id = 0;
    const start = () => {
      id = window.setTimeout(() => {
        setXmas(christmas);
        setOpen(true);
        try { localStorage.setItem(key, today); } catch {}
      }, 1200);
    };
    let decided = false;
    try { decided = !!localStorage.getItem("indiaspora_cookie_consent"); } catch {}
    if (decided) start();
    else window.addEventListener("indiaspora:consent", start, { once: true });
    return () => { window.clearTimeout(id); window.removeEventListener("indiaspora:consent", start); };
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div role="dialog" aria-modal="true" aria-label={xmas ? tr("Merry Christmas") : tr("Welcome to Indiaspora video")}
      onClick={() => setOpen(false)}
      style={{ position: "fixed", inset: 0, zIndex: 80, background: "rgba(10,8,5,0.72)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      {xmas ? <ChristmasCard onClose={() => setOpen(false)} closeRef={closeRef} /> : <div onClick={e => e.stopPropagation()}
        style={{ position: "relative", width: "min(920px, 100%)", borderRadius: 18, overflow: "hidden", background: "#0E0C09", border: "1px solid rgba(201,169,110,0.4)", boxShadow: "0 24px 80px rgba(0,0,0,0.5)" }}>
        <button ref={closeRef} onClick={() => setOpen(false)} aria-label={tr("Close video")}
          style={{ position: "absolute", top: 10, right: 10, zIndex: 2, width: 40, height: 40, borderRadius: 999, border: "1px solid rgba(245,237,224,0.4)", background: "rgba(14,12,9,0.7)", color: "#F5EDE0", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <X size={18} />
        </button>
        <video src="/intro.mp4" autoPlay={!reduce} muted playsInline controls preload="auto"
          style={{ display: "block", width: "100%", height: "auto", maxHeight: "80vh", background: "#000" }} />
        <div style={{ padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", color: "#E3D8C8", fontSize: 13, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
          <span>{tr("Welcome to Indiaspora, the community hub for Indians in Switzerland.")}</span>
          <button onClick={() => setOpen(false)} style={{ padding: "8px 16px", borderRadius: 999, border: "none", background: "#C9A96E", color: "#1A1410", fontWeight: 700, cursor: "pointer" }}>{tr("Explore the site")}</button>
        </div>
      </div>}
    </div>
  );
}
