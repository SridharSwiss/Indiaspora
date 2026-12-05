"use client";

import Link from "next/link";
import { useTr } from "@/lib/i18n/client";
import { GUIDES } from "@/lib/guides";

/** Related guides block: pass the paths of related pages (must exist in GUIDES). */
export default function RelatedGuides({ paths, title = "Related guides" }: { paths: string[]; title?: string }) {
  const { tr, href } = useTr();
  const items = paths.map((p) => GUIDES.find((g) => g.path === p)).filter(Boolean) as typeof GUIDES;
  if (!items.length) return null;
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10" aria-labelledby="related-h">
      <h2 id="related-h" className="text-xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr(title)}</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((g) => (
          <Link key={g.path} href={href(g.path)} className="glass card-hover rounded-2xl p-4 block" style={{ textDecoration: "none" }}>
            <p className="text-xs font-bold uppercase" style={{ letterSpacing: "0.06em", color: "var(--in)" }}>{tr(g.category)}</p>
            <p className="font-semibold mt-1" style={{ color: "var(--text)" }}>{tr(g.title)}</p>
            <p className="text-sm mt-1" style={{ color: "var(--text-2)" }}>{tr(g.blurb)}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
