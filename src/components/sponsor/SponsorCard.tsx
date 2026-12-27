"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { useTr } from "@/lib/i18n/client";
import type { AdText, Placement } from "@/lib/sponsorShared";

type Props = { placement: Placement; slug: string; sponsor: string; image: string | null; text: AdText; lang: string; className?: string };

// Clearly marked advertisement. Counted as seen once per page view when at least half of it was visible for one second
// and nothing (a popup, the menu, the chat) was lying over it.
export default function SponsorCard({ placement, slug, sponsor, image, text, lang, className = "" }: Props) {
  const { tr } = useTr();
  const pathname = usePathname();
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el || !("IntersectionObserver" in window)) return;
    let timer: number | undefined;
    const io = new IntersectionObserver(([e]) => {
      window.clearTimeout(timer);
      if (e.intersectionRatio < 0.5) return;
      const check = () => {
        const r = el.getBoundingClientRect();
        const top = Math.max(r.top, 0), bottom = Math.min(r.bottom, window.innerHeight);
        const front = document.elementFromPoint(r.left + r.width / 2, (top + bottom) / 2);
        if (document.visibilityState !== "visible" || !front || !el.contains(front)) { timer = window.setTimeout(check, 1000); return; }
        io.disconnect();
        fetch("/api/sponsor/view", { method: "POST", keepalive: true, credentials: "omit", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ c: slug, p: placement, path: window.location.pathname }) }).catch(() => {});
      };
      timer = window.setTimeout(check, 1000);
    }, { threshold: [0, 0.5] });
    io.observe(el);
    return () => { window.clearTimeout(timer); io.disconnect(); };
  }, [pathname, placement, slug]);

  return (
    <aside ref={box} data-seo-open className={`sp-card ${className}`} aria-label={tr("Advertisement")}>
      <p className="sp-label"><strong>{tr("Advertisement")}</strong> · {tr("Paid for by {sponsor}", { sponsor })}</p>
      <div className="sp-body">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {image && <img src={image} alt="" loading="lazy" />}
        <div className="sp-text" lang={lang}>
          <h2>{text.headline}</h2>
          {text.text && <p>{text.text}</p>}
          <a href={`/go/${slug}?p=${placement}&from=${encodeURIComponent(pathname)}`} target="_blank" rel="sponsored nofollow noopener">{text.cta || sponsor}<ArrowUpRight size={18} aria-hidden /></a>
        </div>
      </div>
    </aside>
  );
}
