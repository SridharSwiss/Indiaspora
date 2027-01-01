"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useTr } from "@/lib/i18n/client";

// New Year greeting, shown once per browser session on any page, from now until the end of 6 January 2027 (Swiss time).
// It does not block the page. Outside the window nothing is rendered; ?newyear=1 previews it.
const UNTIL = Date.parse("2027-01-07T00:00:00+01:00");
export const isNewYear = (now = Date.now()) => now < UNTIL;

const KEY = "newyear2027_seen";
const HIDDEN = /^(\/[a-z]{2})?\/(login|join|signup|register|reset-password|admin|unsubscribe)(\/|$)/;
const COLORS = ["#F28C28", "#E0407F", "#2FB5AC", "#8B7FF0", "#FFD166", "#E85D5D"];
const CONFETTI = [5, 13, 22, 31, 39, 48, 57, 64, 72, 81, 89, 96];

const CSS = `
.ny-banner{position:fixed;top:84px;right:16px;z-index:45;width:min(380px,calc(100vw - 32px));border-radius:18px;overflow:hidden;background:#1A1410;color:#FFF8EA;border:1px solid rgba(255,209,102,.45);box-shadow:0 18px 50px rgba(0,0,0,.35);animation:ny-in .5s cubic-bezier(.16,1,.3,1) both}
.ny-stripe{display:flex;height:6px}.ny-stripe i{flex:1}
.ny-body{position:relative;z-index:1;padding:16px 56px 18px 18px}
.ny-title{margin:0;font-family:'Playfair Display',Georgia,serif;font-weight:700;font-size:25px;line-height:1.25;color:#FFD166}
.ny-wish{margin:8px 0 0;font-size:14px;line-height:1.55;color:#FFF8EA}
.ny-x{position:absolute;top:14px;right:8px;z-index:2;width:44px;height:44px;border:0;border-radius:999px;background:transparent;color:#FFF8EA;display:grid;place-items:center;cursor:pointer}
.ny-x:hover{background:rgba(255,255,255,.12)}.ny-x:focus-visible{outline:3px solid #FFD166;outline-offset:-3px}
.ny-confetti{position:absolute;inset:0;pointer-events:none}
.ny-confetti i{position:absolute;top:-12px;width:6px;height:10px;border-radius:1px;opacity:0;animation:ny-fall 3.2s linear 3}
.i18n-script .ny-title{font-size:21px;line-height:1.4}
@media (max-width:640px){.ny-banner{top:74px;right:12px;width:calc(100vw - 24px)}.ny-body{padding:10px 14px 12px}.ny-title{padding-right:40px;font-size:22px}.ny-wish{margin-top:4px}.ny-x{top:8px;right:4px}.i18n-script .ny-title{font-size:17px;line-height:1.35}.i18n-script .ny-wish{font-size:13px;line-height:1.5}}
@keyframes ny-in{from{opacity:0;transform:translateY(-14px)}to{opacity:1;transform:none}}
@keyframes ny-fall{0%{opacity:0}10%{opacity:.55}100%{opacity:0;transform:translateY(240px) rotate(420deg)}}
@media (prefers-reduced-motion:reduce){.ny-banner{animation:none}.ny-confetti{display:none}}
@media print{.ny-banner{display:none}}
`;

export default function NewYearBanner() {
  const pathname = usePathname() ?? "/";
  const { tr } = useTr();
  const [open, setOpen] = useState(false);
  const hidden = HIDDEN.test(pathname);

  useEffect(() => {
    if (hidden) return;
    const preview = new URLSearchParams(location.search).get("newyear") === "1";
    if (!preview) {
      if (!isNewYear()) return;
      try { if (sessionStorage.getItem(KEY)) return; } catch { return; }
    }
    const id = window.setTimeout(() => {
      setOpen(true);
      try { sessionStorage.setItem(KEY, "1"); } catch { /* private mode */ }
    }, 800);
    return () => window.clearTimeout(id);
  }, [hidden]);

  // Folds away by itself so it never stays in front of the page
  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => setOpen(false), 30000);
    return () => window.clearTimeout(id);
  }, [open]);

  if (!open || hidden) return null;

  return (
    <aside className="ny-banner" role="status">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="ny-stripe" aria-hidden>{COLORS.map((c) => <i key={c} style={{ background: c }} />)}</div>
      <div className="ny-confetti" aria-hidden>
        {CONFETTI.map((x, i) => <i key={x} style={{ left: `${x}%`, background: COLORS[i % COLORS.length], animationDelay: `${(i * 0.37) % 2.6}s` }} />)}
      </div>
      <div className="ny-body">
        <p className="ny-title">🎉 {tr("Happy New Year 2027")}</p>
        <p className="ny-wish">{tr("May 2027 bring you and your family good health, happiness and success, here in Switzerland and back in India. Warm wishes from all of us at Indiaspora.")}</p>
      </div>
      <button type="button" className="ny-x" onClick={() => setOpen(false)} aria-label={tr("Close greeting")}><X size={18} /></button>
    </aside>
  );
}
