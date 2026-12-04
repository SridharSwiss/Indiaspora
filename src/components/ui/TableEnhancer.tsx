"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Makes every content table responsive without per-page markup:
 * - adds the shared "rt" design class and a scroll wrapper class
 * - copies each column header into data-label on its cells, so on phones
 *   tables with 3+ columns re-flow into labelled cards (see globals.css)
 */
function enhance(root: ParentNode) {
  root.querySelectorAll<HTMLTableElement>("#main-content table:not([data-rt])").forEach((t) => {
    t.dataset.rt = "1";
    t.classList.add("rt");
    const wrap = t.parentElement;
    if (wrap && wrap.tagName === "DIV") wrap.classList.add("rt-wrap");
    const headRow = t.tHead?.rows[0] ?? (t.rows[0] && [...t.rows[0].cells].every((c) => c.tagName === "TH") ? t.rows[0] : null);
    if (!headRow) return;
    const labels = [...headRow.cells].map((c) => (c.textContent || "").trim());
    if (labels.length >= 3) t.classList.add("rt-stack");
    [...t.rows].forEach((row) => {
      if (row === headRow) return;
      let i = 0;
      [...row.cells].forEach((cell) => {
        if (labels[i] && !cell.dataset.label) cell.dataset.label = labels[i];
        i += cell.colSpan || 1;
      });
    });
  });
}

export default function TableEnhancer() {
  const pathname = usePathname();
  useEffect(() => {
    enhance(document);
    const main = document.getElementById("main-content");
    if (!main) return;
    // Tabs and client-side lists can render tables later
    const mo = new MutationObserver(() => enhance(document));
    mo.observe(main, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [pathname]);
  return null;
}
