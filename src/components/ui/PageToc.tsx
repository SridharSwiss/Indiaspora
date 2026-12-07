"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { List, X, ArrowUp } from "lucide-react";
import { useTr } from "@/lib/i18n/client";

// "On this page" navigator + reading progress for long pages (4+ visible section headings in <main>).
// Built from the page's own h2s after render, so every guide gets it without per-page work.
type Item = { id: string; text: string };

const slug = (s: string, i: number) =>
  (s.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "").slice(0, 60) || "section") + "-" + i;

export default function PageToc() {
  const { tr } = useTr();
  const pathname = usePathname();
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
    const collect = () => {
      const main = document.getElementById("main-content");
      if (!main) return;
      const hs = [...main.querySelectorAll<HTMLHeadingElement>("h2")].filter((h) => {
        const r = h.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && h.textContent!.trim().length > 1 && !h.closest("[aria-hidden='true'],dialog,.mg-cta");
      });
      hs.forEach((h, i) => { if (!h.id) h.id = slug(h.textContent!.trim(), i); });
      setItems(hs.length >= 4 ? hs.map((h) => ({ id: h.id, text: h.textContent!.trim() })) : []);
    };
    const t = window.setTimeout(collect, 300);
    return () => window.clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    if (!items.length) return;
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      let cur = items[0].id;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top < 140) cur = it.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const onClick = (e: MouseEvent) => { if (panelRef.current && !panelRef.current.contains(e.target as Node)) setOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("mousedown", onClick); };
  }, [open]);

  if (!items.length) return null;

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 88, behavior: reduce ? "auto" : "smooth" });
    history.replaceState(null, "", "#" + id);
    setOpen(false);
  };

  return (
    <div className="app-chrome">
      <div className="toc-progress" aria-hidden style={{ transform: `scaleX(${progress})` }} />
      <div ref={panelRef} className="toc-wrap">
        {open && (
          <nav className="toc-panel" aria-label={tr("On this page")}>
            <p className="toc-title">{tr("On this page")}</p>
            <ol>
              {items.map((it) => (
                <li key={it.id}>
                  <a href={"#" + it.id} aria-current={active === it.id ? "true" : undefined} onClick={(e) => { e.preventDefault(); go(it.id); }}>{it.text}</a>
                </li>
              ))}
            </ol>
            <button type="button" className="toc-top" onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); setOpen(false); }}>
              <ArrowUp size={14} aria-hidden /> {tr("Back to top")}
            </button>
          </nav>
        )}
        <button type="button" className="toc-btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? <X size={16} aria-hidden /> : <List size={16} aria-hidden />}
          <span>{tr("On this page")}</span>
        </button>
      </div>
    </div>
  );
}
