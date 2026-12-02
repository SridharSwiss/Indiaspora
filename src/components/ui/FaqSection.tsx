"use client";

import Link from "next/link";
import { useTr } from "@/lib/i18n/client";

export type Faq = { q: string; a: string; links?: { label: string; href: string }[] };

// Visible FAQ + FAQPage structured data (Google rich results and AI answer engines).
export default function FaqSection({ title = "Frequently asked questions", faqs }: { title?: string; faqs: Faq[] }) {
  const { tr, href } = useTr();
  const ld = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-labelledby="faq-h">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <h2 id="faq-h" className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr(title)}</h2>
      <div className="space-y-3">
        {faqs.map(f => (
          <details key={f.q} className="glass rounded-2xl p-5 group">
            <summary className="cursor-pointer font-semibold text-sm list-none flex justify-between gap-4" style={{ color: "var(--text)" }}>
              {tr(f.q)}<span aria-hidden className="transition-transform group-open:rotate-45" style={{ color: "var(--in)" }}>+</span>
            </summary>
            <p className="text-sm mt-3" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>{tr(f.a)}</p>
            {f.links && (
              <p className="text-xs mt-2 flex flex-wrap gap-x-4 gap-y-1">
                {f.links.map(l => <Link key={l.href} href={href(l.href)} style={{ color: "var(--in)", fontWeight: 700 }}>{tr(l.label)} →</Link>)}
              </p>
            )}
          </details>
        ))}
      </div>
    </section>
  );
}
