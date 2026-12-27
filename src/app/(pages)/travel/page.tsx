import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SponsorSlot from "@/components/sponsor/SponsorSlot";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import { getTr, seoAlternates } from "@/lib/i18n/server";

// Travel hub: open index of all travel guides (not gated).
const GUIDES = [
  { href: "/travel/day-trips", img: "/images/cities/gallery/lausanne-3.webp", title: "Day trips in Switzerland", blurb: "Mountains, lakes and old towns by train from Zurich, Geneva, Basel, Bern and Lausanne." },
  { href: "/travel/itineraries-for-visiting-family", img: "/images/heroes/travel-itineraries.webp", title: "Itineraries for visiting family", blurb: "3, 5, 7 and 10-day plans for parents from India, at an easy pace, with vegetarian food on the way." },
  { href: "/travel/swiss-travel-passes", img: "/images/heroes/travel-passes.webp", title: "Swiss travel passes and tickets", blurb: "Half Fare, GA, Saver Day Pass and the Swiss Travel Pass for visitors, compared." },
  { href: "/travel/winter-snow-trips", img: "/images/heroes/travel-winter.webp", title: "Winter and first snow trips", blurb: "Snow, sledging and beginner ski schools for families, reachable by train." },
  { href: "/travel/europe-from-switzerland", img: "/images/heroes/travel-europe.webp", title: "Travelling in Europe from Switzerland", blurb: "Schengen rules with a Swiss permit, UK and US visas, and weekend trips by train." },
  { href: "/travel/trips-to-india", img: "/images/heroes/travel-trips-to-india.webp", title: "Trips to India from Switzerland", blurb: "Flights from Zurich and Geneva, OCI and e-Visa, what to pack and Swiss customs on return." },
];

const FAQS: Faq[] = [
  { q: "Which travel pass should my parents buy when they visit?", a: "It depends on how many days they travel and where. Our passes guide compares the Swiss Travel Pass, the Swiss Half Fare Card and day passes with worked examples.", links: [{ label: "Swiss travel passes", href: "/travel/swiss-travel-passes" }] },
  { q: "Can I travel to other European countries with my Swiss permit?", a: "A valid Swiss residence permit with your Indian passport lets you visit other Schengen countries for short stays. The UK, Ireland and non-Schengen countries need their own visa.", links: [{ label: "Europe from Switzerland", href: "/travel/europe-from-switzerland" }] },
  { q: "What is a good first Switzerland trip for visiting family?", a: "Pick one base town and do day trips from it, so older family members don't change hotels every night. Our itineraries guide has 3 to 10-day plans.", links: [{ label: "Itineraries for visiting family", href: "/travel/itineraries-for-visiting-family" }] },
  { q: "What can I bring back from India through Swiss customs?", a: "There are duty-free limits for goods, alcohol, tobacco and meat. Our trips to India guide lists them with the official source.", links: [{ label: "Trips to India", href: "/travel/trips-to-india" }] },
];

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Travel Guides for Indians in Switzerland"),
    description: tr("Travel guides for Indians in Switzerland: day trips, itineraries for visiting parents, rail passes, snow trips, Europe with a Swiss permit and trips to India."),
    alternates: await seoAlternates("/travel"),
  };
}

export default async function TravelHubPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader width="6xl"
        title={tr("Travel")}
        subtitle={tr("Explore Switzerland, plan trips for visiting family, travel around Europe with your Swiss permit, and fly home to India.")}
        badge={tr("Travel guides")}
        gradient="from-sky-500 to-indigo-600"
        heroImage="/images/ai/travel.webp"
        heroImageAlt={tr("Snow-capped Alps above a Swiss valley")}
        heroImagePosition="center 45%"
        breadcrumbs={[{ label: tr("Travel") }]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 empty:hidden"><SponsorSlot placement="travel_hub" className="mt-12" /></div>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14" aria-labelledby="travel-guides-h">
        <h2 id="travel-guides-h" className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Travel guides")}</h2>
        <p className="text-sm mb-8 max-w-2xl" style={{ color: "var(--text-2)" }}>{tr("Practical guides built from the questions Indians in Switzerland ask most, with facts checked against official sources.")}</p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((g) => (
            <Link key={g.href} href={tr.href(g.href)} className="group block overflow-hidden rounded-2xl border no-underline" style={{ borderColor: "var(--border)", background: "var(--glass-bg)", textDecoration: "none" }}>
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image src={g.img} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg mb-1" style={{ color: "var(--text)" }}>{tr(g.title)}</h3>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(g.blurb)}</p>
                <span className="mt-3 inline-block text-sm font-semibold" style={{ color: "var(--gold)" }}>{tr("Read the guide")} →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <FaqSection faqs={FAQS.map((f) => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map((l) => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />
    </div>
  );
}
