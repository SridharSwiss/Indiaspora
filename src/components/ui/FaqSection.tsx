"use client";

import { useId } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useTr } from "@/lib/i18n/client";

export type Faq = { q: string; a: string; links?: { label: string; href: string }[] };

// Visible FAQ + FAQPage structured data (Google rich results and AI answer engines).
export default function FaqSection({ title = "Frequently asked questions", faqs }: { title?: string; faqs: Faq[] }) {
  const { tr, href } = useTr();
  const ld = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const id = useId();
  return (
    <section data-seo-open className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-labelledby={id}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <h2 id={id} className="text-2xl font-bold mb-5" style={{ color: "var(--text)" }}>{tr(title)}</h2>
      <div className="faq-list rounded-2xl overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border-2)" }}>
        {faqs.map(f => (
          <details key={f.q} className="faq-item group">
            <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-base font-semibold" style={{ color: "var(--text)", minHeight: 56, lineHeight: 1.45 }}>
              <span>{tr(f.q)}</span>
              <ChevronDown size={20} aria-hidden className="shrink-0 transition-transform duration-200 group-open:rotate-180" style={{ color: "var(--in)" }} />
            </summary>
            <div className="px-5 sm:px-6 pb-5" style={{ maxWidth: "72ch" }}>
              <p className="text-base" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>{tr(f.a)}</p>
              {f.links && (
                <p className="text-sm mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  {f.links.map(l => <Link key={l.href} href={href(l.href)} style={{ color: "var(--in)", fontWeight: 700 }}>{tr(l.label)} →</Link>)}
                </p>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
