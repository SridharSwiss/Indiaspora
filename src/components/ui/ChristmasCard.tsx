"use client";

import type { RefObject } from "react";
import { X } from "lucide-react";
import { opt, optSet } from "@/lib/img";
import { useTr } from "@/lib/i18n/client";

// Christmas greeting, shown instead of the intro video on 25 and 26 December 2026 (Swiss time).
// From 27 December IntroVideoPopup goes back to the video by itself.
const FROM = Date.parse("2026-12-25T00:00:00+01:00");
const UNTIL = Date.parse("2026-12-27T00:00:00+01:00");
export const isChristmas = (now = Date.now()) => now >= FROM && now < UNTIL;

const IMG = "/images/christmas/christmas-2026.webp";
const FLAKES = [4, 11, 19, 27, 34, 42, 51, 58, 66, 73, 81, 88, 95];

const CSS = `
.xm-card{position:relative;width:min(980px,100%);max-height:calc(100dvh - 32px);overflow:auto;border-radius:18px;background:#0b1b33;border:1px solid rgba(201,169,110,.5);box-shadow:0 24px 80px rgba(0,0,0,.55);color:#fff8ea}
.xm-photo{position:relative;aspect-ratio:4/3;overflow:hidden}
.xm-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:78% center}
.xm-text{padding:22px 22px 26px}
.xm-brand{display:flex;align-items:center;gap:10px;font-family:'Playfair Display',Georgia,serif;font-weight:700;font-size:19px}
.xm-title{margin:14px 0 10px;font-family:'Playfair Display',Georgia,serif;font-weight:700;font-size:clamp(2rem,6vw,3.3rem);line-height:1.12;color:#f3d794;text-wrap:balance}
.xm-wish{margin:0;font-size:16px;line-height:1.65;color:#fff8ea}
.xm-go{margin-top:20px;min-height:46px;padding:0 24px;border:0;border-radius:999px;background:#c9a96e;color:#1a1410;font-weight:700;font-size:15px;cursor:pointer}
.xm-x{position:absolute;top:12px;right:12px;z-index:3;width:44px;height:44px;border-radius:999px;border:1px solid rgba(245,237,224,.5);background:rgba(8,16,30,.72);color:#fff8ea;display:flex;align-items:center;justify-content:center;cursor:pointer}
.xm-go:focus-visible,.xm-x:focus-visible{outline:3px solid #fff8ea;outline-offset:2px}
.xm-snow{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1}
.xm-snow i{position:absolute;top:-10px;border-radius:50%;background:#fff;opacity:.75;animation:xm-fall linear infinite}
@keyframes xm-fall{to{transform:translate3d(18px,720px,0)}}
@media (min-width:768px){
  .xm-photo{aspect-ratio:16/9}
  .xm-photo img{object-position:center}
  .xm-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(8,20,40,.9) 0%,rgba(8,20,40,.72) 34%,rgba(8,20,40,0) 60%)}
  .xm-text{position:absolute;z-index:2;left:0;top:0;bottom:0;width:47%;padding:36px 16px 36px 40px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}
}
.i18n-script .xm-title{font-size:clamp(1.5rem,3.4vw,2.2rem);line-height:1.35}
@media (min-width:768px){.xm-snow{left:46%}}
@media (min-width:768px) and (max-width:900px){.xm-text{padding:20px 12px 20px 26px}.xm-title{font-size:2rem;margin:10px 0 8px}.i18n-script .xm-title{font-size:1.4rem}.xm-wish{font-size:14.5px;line-height:1.5}.xm-go{margin-top:14px}}
@media (prefers-reduced-motion:reduce){.xm-snow{display:none}}
`;

export default function ChristmasCard({ onClose, closeRef }: { onClose: () => void; closeRef: RefObject<HTMLButtonElement | null> }) {
  const { tr } = useTr();
  return (
    <div className="xm-card" onClick={(e) => e.stopPropagation()}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <button ref={closeRef} className="xm-x" onClick={onClose} aria-label={tr("Close")}><X size={20} /></button>
      <div className="xm-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={opt(IMG, 1080)} srcSet={optSet(IMG, [640, 828, 1080, 1920])} sizes="(min-width: 1012px) 980px, 100vw" alt="" />
        <div className="xm-snow" aria-hidden>
          {FLAKES.map((x, i) => <i key={x} style={{ left: `${x}%`, width: 3 + (i % 3) * 2, height: 3 + (i % 3) * 2, animationDuration: `${8 + (i % 5) * 1.7}s`, animationDelay: `-${(i * 1.9) % 9}s` }} />)}
        </div>
      </div>
      <div className="xm-text">
        <span className="xm-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" style={{ height: 34, width: "auto" }} />
          <span>India<span style={{ color: "#e8c06a" }}>spora</span></span>
        </span>
        <h2 className="xm-title">{tr("Merry Christmas")}</h2>
        <p className="xm-wish">{tr("May your home be full of light, laughter and good food, here in Switzerland and back in India. Warm wishes from all of us at Indiaspora.")}</p>
        <button className="xm-go" onClick={onClose}>{tr("Explore the site")}</button>
      </div>
    </div>
  );
}
