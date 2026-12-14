"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

// Member gate: signed-out visitors read roughly the first quarter of a guide (measured by content height, not
// counting the page header). The rest is locked behind sign-in. FAQ blocks ([data-seo-open]) always stay visible,
// so the question-and-answer text that search engines show stays outside the gate.
const SHARE = 0.25;
const SEO = "[data-seo-open]";

function lock(el: Element) {
  if (el.matches(SEO)) return;
  if (el.querySelector(SEO)) { for (const c of Array.from(el.children)) lock(c); return; }
  el.classList.add("mg-locked");
}

function cut(kids: HTMLElement[], budget: number): void {
  let used = 0;
  for (let i = 0; i < kids.length; i++) {
    const el = kids[i];
    if (el.matches(SEO)) continue;
    const h = el.offsetHeight;
    if (used + h <= budget) { used += h; continue; }
    const left = budget - used;
    const sub = Array.from(el.children).filter((c): c is HTMLElement => c instanceof HTMLElement && c.offsetHeight > 0);
    if (sub.length > 1) cut(sub, left);
    else if (left > 160) { el.classList.add("mg-edge"); el.style.setProperty("--mg-h", `${Math.round(left)}px`); }
    else lock(el);
    for (const rest of kids.slice(i + 1)) lock(rest);
    return;
  }
}

export default function GateTrim() {
  const path = usePathname();
  useLayoutEffect(() => {
    const main = document.querySelector<HTMLElement>("main[data-gated]");
    const root = main?.firstElementChild as HTMLElement | null;
    if (!main || !root) return;
    main.querySelectorAll(".mg-locked").forEach((e) => e.classList.remove("mg-locked"));
    main.querySelectorAll(".mg-edge").forEach((e) => e.classList.remove("mg-edge"));
    main.classList.add("mg-js");
    const blocks = Array.from(root.children).filter((c): c is HTMLElement => c instanceof HTMLElement && !["SCRIPT", "STYLE", "LINK"].includes(c.tagName));
    const body = blocks.slice(1); // the first block is the page header: always open
    const total = body.reduce((n, el) => n + (el.matches(SEO) ? 0 : el.offsetHeight), 0);
    cut(body, Math.max(600, total * SHARE));
  }, [path]);
  return null;
}
