import type { Metadata } from "next";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import PageHeader from "@/components/ui/PageHeader";
import Link from "next/link";
import { getTr } from "@/lib/i18n/server";

const cities = [
  {
    name: "Zurich",
    slug: "zurich",
    population: "~10,000 Indians",
    desc: "Switzerland's financial capital and home to the largest Indian community. ETH Zurich, Google, UBS, and 150+ Indian associations.",
    highlights: ["IAGZ Community", "ETH & UZH Indian Students", "Bollywood nights", "Gujarati & Punjabi Associations"],
    color: "from-blue-600 to-indigo-700",
  },
  {
    name: "Geneva",
    slug: "geneva",
    population: "~5,000 Indians",
    desc: "International city with the UN, WHO, and WTO. Cosmopolitan Indian expat community in the heart of Europe.",
    highlights: ["Indian Consulate General (9 Rue du Valais)", "UN & Diplomatic Community", "CERN Scientists", "International Schools"],
    color: "from-purple-600 to-violet-700",
  },
  {
    name: "Basel",
    slug: "basel",
    population: "~3,500 Indians",
    desc: "Pharma and biotech hub — home to Novartis, Roche, and a growing Indian professional community.",
    highlights: ["Pharma & Biotech Pros", "ICAS Indian Association", "Sri Durga Temple", "Holi Festival Basel"],
    color: "from-orange-500 to-red-600",
  },
  {
    name: "Bern",
    slug: "bern",
    population: "~2,000 Indians",
    desc: "Swiss federal capital with the Indian Embassy, academic institutions, and a tight-knit Indian community.",
    highlights: ["Embassy of India (Kirchenfeldstrasse 28)", "Indian Association Berne", "University of Bern", "Bharatiya Association"],
    color: "from-teal-600 to-cyan-700",
  },
  {
    name: "Lausanne",
    slug: "lausanne",
    population: "~1,500 Indians",
    desc: "Olympic city on Lake Geneva — EPFL's global campus attracts hundreds of Indian students and researchers.",
    highlights: ["EPFL Indian Students", "IOC Indian Professionals", "PrangaN@Swiss (Durga Puja)", "Indian Restaurants"],
    color: "from-rose-600 to-pink-700",
  },
];

const PAGE_FAQS: Faq[] = [
  { q: "Which Swiss cities have the largest Indian communities?", a: "Zurich, Geneva, Basel, Bern and Lausanne all have active Indian communities, associations and Indian shops. Each city guide covers community groups, food, events and practical tips.", links: [{ label: "Zurich", href: "/cities/zurich" }, { label: "Geneva", href: "/cities/geneva" }, { label: "Basel", href: "/cities/basel" }] },
  { q: "Where can I find Indian groceries in my city?", a: "Each city has a grocery page with addresses and Google Maps links.", links: [{ label: "Zurich", href: "/food/zurich" }, { label: "Geneva", href: "/food/geneva" }, { label: "Basel", href: "/food/basel" }, { label: "Bern", href: "/food/bern" }, { label: "Lausanne", href: "/food/lausanne" }] },
  { q: "What is it like for Indians living in Zurich?", a: "Our Zurich guide covers the Indian community, associations, temples, Indian food and practical tips for living in Zurich.", links: [{ label: "Indians in Zurich", href: "/cities/zurich" }] },
];

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
  title: tr("Indian Community by City: Zurich, Geneva, Basel, Bern, Lausanne"),
  description: tr("City guides for Indians in Switzerland: Indian associations, temples, Indian grocery stores and restaurants, events and practical tips in Zurich, Geneva, Basel, Bern and Lausanne."),
  alternates: { canonical: "https://indiaspora.ch/cities" },
  };
}

export default async function CitiesPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader
        title={tr("Indians Across Swiss Cities")}
        subtitle={tr("Explore the Indian community in each Swiss city — from Zurich's financial district to Geneva's international arena and Basel's pharma corridor.")}
        badge={tr("26 Cantons")}
        gradient="from-blue-500 to-indigo-600"
        heroImage="/images/cities/gallery/zurich-6.webp"
        heroImageAlt={tr("Zurich old town on the Limmat")}
        heroImagePosition="center 40%"
        breadcrumbs={[{ label: tr("City Guides") }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {cities.map((city) => (
            <Link key={city.slug} href={tr.href(`/cities/${city.slug}`)} className="group glass rounded-2xl overflow-hidden card-hover">
              <div className="overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/cities/${city.slug}.webp`} alt={`${city.name}, Switzerland`} loading="lazy" className="w-full object-cover transition-transform duration-500 group-hover:scale-105" style={{ height: 170 }} />
              </div>
              <div className={`h-2 bg-gradient-to-r ${city.color}`} />
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h2 className="text-xl font-bold group-hover:text-blue-400 transition-colors" style={{ color: "var(--text)" }}>{city.name}</h2>
                  <span className="text-xs px-2 py-1 rounded-full" style={{ background: "var(--surface)", color: "var(--text-2)" }}>{tr(city.population)}</span>
                </div>
                <p className="text-sm mb-4" style={{ color: "var(--text-2)" }}>{tr(city.desc)}</p>
                <ul className="space-y-1">
                  {city.highlights.map((h) => (
                    <li key={h} className="text-xs flex items-center gap-2" style={{ color: "var(--text-2)" }}>
                      <span className="w-1 h-1 rounded-full bg-blue-400 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-blue-400 mt-4 group-hover:text-blue-300">{tr("Explore {city} guide →", { city: city.name })}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Canton Map Note */}
        <div className="glass rounded-2xl p-8 text-center">
          <h3 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Indians in All 26 Cantons")}</h3>
          <p className="mb-4 max-w-2xl mx-auto" style={{ color: "var(--text-2)" }}>{tr("Beyond the main cities, Indian communities exist in Zug (crypto/finance), Lugano (Italian-speaking), St. Gallen, Winterthur, and across all 26 Swiss cantons. Each canton has its own integration office to help new residents settle in.")}</p>
          <a href="https://www.ch.ch/en/cantons/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300">
            {tr("Find your canton's integration office at ch.ch →")}
          </a>
        </div>
      </div>
      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />
    </div>
  );
}
