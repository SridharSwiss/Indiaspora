"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Light theme only: many accent colours were designed for the dark theme (pastel gold, green, blue…).
// For text inside <main>, find the real background behind it; if contrast is below WCAG AA (4.5:1, or 3:1
// for large text), darken the text colour just enough. Text on photos/gradients is left alone.
// The original colour is kept in data-cg so switching to dark theme restores it.

type RGB = [number, number, number];
const parse = (c: string): [number, number, number, number] | null => {
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
  return [p[0], p[1], p[2], p[3] ?? 1];
};
const lum = ([r, g, b]: RGB) => {
  const f = (v: number) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const ratio = (a: RGB, b: RGB) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const blend = (top: number[], bot: RGB): RGB => [0, 1, 2].map((i) => top[i] * top[3] + bot[i] * (1 - top[3])) as RGB;

function background(el: Element): RGB | null {
  const layers: number[][] = [];
  for (let n: Element | null = el; n; n = n.parentElement) {
    const s = getComputedStyle(n);
    if (s.backgroundImage && s.backgroundImage !== "none") return null; // photo or gradient: skip
    const c = parse(s.backgroundColor);
    if (c && c[3] > 0) { layers.push(c); if (c[3] >= 0.99) break; }
  }
  let bg: RGB = [255, 255, 255];
  for (let i = layers.length - 1; i >= 0; i--) bg = blend(layers[i], bg);
  return bg;
}

function isLight() {
  const t = document.documentElement.getAttribute("data-theme");
  if (t) return t === "light";
  return !window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function run() {
  const main = document.getElementById("main-content");
  if (!main) return;
  const light = isLight();
  main.querySelectorAll<HTMLElement>("[data-cg]").forEach((el) => {
    if (!light) { el.style.color = el.dataset.cg === "-" ? "" : el.dataset.cg!; delete el.dataset.cg; }
  });
  if (!light) return;
  const els = main.querySelectorAll<HTMLElement>("p, span, a, li, h1, h2, h3, h4, h5, h6, div, td, th, dt, dd, strong, b, em, i, small, button, label, summary, figcaption, caption");
  els.forEach((el) => {
    if (el.dataset.cg) return;
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim().length > 0);
    if (!own) return;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const s = getComputedStyle(el);
    const fg0 = parse(s.color);
    if (!fg0) return;
    let op = 1;
    for (let n: Element | null = el; n && n !== main; n = n.parentElement) op *= Number(getComputedStyle(n).opacity) || 1;
    if (op < 0.2) return; // decorative or hidden
    const fg: [number, number, number, number] = [fg0[0], fg0[1], fg0[2], fg0[3] * op];
    const bg = background(el);
    if (!bg) return;
    const size = parseFloat(s.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(s.fontWeight) >= 700);
    const need = large ? 3.2 : 4.7; // small safety margin over AA
    let c: RGB = blend(fg, bg);
    if (ratio(c, bg) >= need) return;
    if (lum(bg) < 0.4) return; // dark surface inside light theme: leave as designed
    // darken the opaque colour, accounting for the element's opacity
    let base: RGB = [fg[0], fg[1], fg[2]];
    for (let k = 0; k < 30 && ratio(c, bg) < need; k++) { base = base.map((v) => v * 0.9) as RGB; c = blend([...base, fg[3]], bg); }
    if (ratio(c, bg) < need && fg[3] < 1) { el.style.opacity = "1"; c = base; }
    el.dataset.cg = el.style.color || "-";
    el.style.color = `rgb(${base.map(Math.round).join(",")})`;
  });
}

export default function ContrastGuard() {
  const pathname = usePathname();
  useEffect(() => {
    let t = 0;
    const schedule = () => { window.clearTimeout(t); t = window.setTimeout(run, 120); };
    schedule();
    const main = document.getElementById("main-content");
    const mo = new MutationObserver(schedule);
    if (main) mo.observe(main, { childList: true, subtree: true });
    const ho = new MutationObserver(schedule);
    ho.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", schedule);
    return () => { mo.disconnect(); ho.disconnect(); mq.removeEventListener("change", schedule); window.clearTimeout(t); };
  }, [pathname]);
  return null;
}
