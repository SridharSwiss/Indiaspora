import OrgLogo from "@/components/ui/OrgLogo";
import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import Link from "next/link";
import KeyFacts from "@/components/guide/KeyFacts";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import RelatedGuides from "@/components/guide/RelatedGuides";

import { rich } from "@/lib/i18n/rich";
export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    alternates: await seoAlternates("/culture/festivals"),
  title: tr("Indian Festivals in Switzerland: Diwali, Navratri"),
  description: tr("Indian festivals in Switzerland: Diwali and Navratri Garba in Zurich, SwissPuja Durga Puja, Holi and Onam, with official 2027 dates and organisers."),
  keywords: ["Diwali Zurich 2026", "Navratri Garba Switzerland", "Durga Puja Switzerland 2026", "Indian festival calendar Switzerland 2026", "Holi party Lausanne", "Diwali celebration Zurich tickets", "Navratri Dandiya Geneva", "SwissPuja Durga Puja schedule"],
  openGraph: { images: ["/opengraph-image.jpg"],
    title: tr("Diwali Zurich, Navratri & Indian Festivals 2026"),
    description: tr("Diwali Zurich 2026, Navratri Garba night, SwissPuja Durga Puja, Holi Lausanne — dates, venues, and event info for the Swiss Indian community."),
  },
  };
}

const festivals = [
  {
    name: "Diwali Celebration — IAGZ",
    date: "October / November 2026",
    location: "Zurich",
    organiser: "IAGZ (Indian Association of Greater Zurich)",
    organiserUrl: "https://iagz.ch",
    desc: "Annual Diwali celebration by IAGZ — one of the flagship events of the Indian community in Zurich. Cultural performances, food, and festivities. More than a third of attendees are non-Indian Indophiles. Over 100 member families. Source: iagz.ch",
    type: "Festival",
  },
  {
    name: "ICAS Diwali Night",
    date: "November 2026",
    location: "Basel",
    organiser: "ICAS (Indian Community Association Switzerland)",
    organiserUrl: "https://icas-online.com",
    desc: "Diwali celebration organised by ICAS in Basel. Cultural performances, Indian food, and community gathering for the Indian diaspora in Basel and the broader region. Past editions held at venues in Basel city.",
    type: "Festival",
  },
  {
    name: "IAGZ Holi Rang Barse",
    date: "March 2026 (29 March 2026)",
    location: "Zurich",
    organiser: "IAGZ (Indian Association of Greater Zurich)",
    organiserUrl: "https://iagz.ch",
    desc: "Holi celebration by IAGZ — 'Rang Barse' Holi event with organic colours, music, and community fun. Also organised with the Embassy of India. Additional Holi events across Switzerland: Sifaa Holi Fest (Adliswil), IAL Holi (Lausanne), BAB Holi Fest (Bern), IAB (Baden). Source: iagz.ch",
    type: "Festival",
  },
  {
    name: "IAGZ Raas Garba / Navratri",
    date: "October 2026",
    location: "Zurich",
    organiser: "IAGZ (Indian Association of Greater Zurich)",
    organiserUrl: "https://iagz.ch",
    desc: "IAGZ's annual Dandiya and Garba night — one of Switzerland's largest Navratri celebrations. Traditional chaniya choli and kurta-pyjama dress encouraged. Live music and community dancing. Source: iagz.ch",
    type: "Cultural",
  },
  {
    name: "Durga Puja — SwissPuja",
    date: "September / October 2026",
    location: "Zurich & Switzerland-wide",
    organiser: "SwissPuja (non-profit, est. 2003)",
    organiserUrl: "https://www.swisspuja.org/",
    desc: "SwissPuja is a non-profit socio-cultural organisation committed to promoting Indian culture in Switzerland, celebrating Durga Puja with traditional pandal, daily pujas, and cultural programmes. Multiple Swiss cities participate. Source: swisspuja.org",
    type: "Puja",
  },
  {
    name: "Durga Puja — Prangan@Swiss",
    date: "September / October 2026",
    location: "Le Mont-sur-Lausanne (Lausanne area)",
    organiser: "PrangaN@Swiss",
    organiserUrl: "https://www.pranganswiss.org",
    desc: "Bengali community Durga Pujo celebration held at Petit-Mont, Grande Salle (Place du Petit-Mont 2, 1052 Le Mont-sur-Lausanne). Shashthi to Dashami programme with traditional rituals, dhunuchi dance, and cultural performances.",
    type: "Puja",
  },
  {
    name: "Ganesh Chaturthi / Ganesh Utsav",
    date: "August 2026",
    location: "Geneva & Switzerland-wide",
    organiser: "Bruhan Maharashtra Mandal Switzerland",
    organiserUrl: "https://bruhan-mms.org/",
    desc: "10-day Ganesh Utsav celebration organised by Bruhan Maharashtra Mandal Switzerland. Aarti, modak prasad, and cultural events culminating in symbolic Ganesh visarjan (immersion). Events documented since 2021. Source: bruhan-mms.org",
    type: "Festival",
  },
  {
    name: "India Fest & Margazhi Utsav",
    date: "December 2026 (3 days)",
    location: "Zurich",
    organiser: "Embassy of India & SIFAA",
    organiserUrl: "https://www.indembassybern.gov.in",
    desc: "Three-day festival combining Indian classical arts with film screenings and cultural programmes. The 2024 edition ran 6–8 December in Zurich in collaboration with the Swiss India Fine Arts Association (SIFAA). Source: indembassybern.gov.in",
    type: "Arts",
  },
  {
    name: "India Day — Independence Day",
    date: "August 15, 2026",
    location: "Embassy of India, Berne",
    organiser: "Embassy of India",
    organiserUrl: "https://www.indembassybern.gov.in",
    desc: "India Independence Day hosted by the Embassy of India in Berne. Flag hoisting ceremony, cultural programme, and reception for the Indian community. Indian Associations across Switzerland also hold their own Independence Day events.",
    type: "National",
  },
];

// Official 2027 dates: Government of India DoPT holiday list 2027 (checked 2026-12-05)
const DOPT_2027 = "https://dopt.gov.in/static/uploads/2026/08/2ffd159748162a48c025f7e6ca5807d5.pdf";

const faqs: Faq[] = [
  { q: "When is Diwali in 2027?", a: "Friday 29 October 2027, according to the Government of India's official holiday list. Swiss celebrations are usually on a nearby weekend.", links: [{ label: "Festival calendar 2027", href: "/culture/festival-calendar" }] },
  { q: "When is Holi in 2027?", a: "Tuesday 23 March 2027, with Holika Dahan the evening before, on Monday 22 March." },
  { q: "Are Indian festivals public holidays in Switzerland?", a: "No. They are normal working and school days, so associations hold their celebrations at weekends." },
  { q: "Where is Durga Puja celebrated in Switzerland?", a: "SwissPuja organises Durga Puja for the Bengali community; dates and venues are published on swisspuja.org." },
  { q: "Who organises Navratri Garba in Zurich?", a: "IAGZ lists Navratri Raas Garba and Dandiya among its yearly events on iagz.ch." },
  { q: "Where can I find dates and tickets?", a: "Our events page lists celebrations once the organiser has published the date and venue.", links: [{ label: "Upcoming events", href: "/events" }] },
];

const typeColors: Record<string, string> = {
  Festival: "bg-orange-500/20 text-orange-400",
  Cultural: "bg-purple-500/20 text-purple-400",
  Puja: "bg-rose-500/20 text-rose-400",
  National: "bg-blue-500/20 text-blue-400",
  Arts: "bg-teal-500/20 text-teal-400",
  Community: "bg-green-500/20 text-green-400",
};

export default async function FestivalsPage() {
  const tr = await getTr();
  const eventSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "Event",
      "name": "IAGZ Diwali Gala 2026",
      "startDate": "2026-11-14",
      "endDate": "2026-11-14",
      "location": { "@type": "Place", "name": "Mattenhofsaal, Zurich", "address": { "@type": "PostalAddress", "addressLocality": "Zurich", "addressCountry": "CH" } },
      "organizer": { "@type": "Organization", "name": "Indian Association of Greater Zurich (IAGZ)", "url": "https://iagz.ch" },
      "description": "IAGZ's annual Diwali Gala with cultural performances, gourmet Indian dinner, and awards.",
      "eventStatus": "https://schema.org/EventScheduled",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    },
    {
      "@context": "https://schema.org",
      "@type": "Event",
      "name": "IAGZ Navratri Garba 2026",
      "startDate": "2026-10-25",
      "endDate": "2026-10-25",
      "location": { "@type": "Place", "name": "Stadthalle Dietikon", "address": { "@type": "PostalAddress", "addressLocality": "Dietikon", "addressCountry": "CH" } },
      "organizer": { "@type": "Organization", "name": "Indian Association of Greater Zurich (IAGZ)", "url": "https://iagz.ch" },
      "description": "IAGZ's annual Dandiya and Garba night — one of Switzerland's largest Navratri celebrations with live music and community dancing.",
      "eventStatus": "https://schema.org/EventScheduled",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    },
    {
      "@context": "https://schema.org",
      "@type": "Event",
      "name": "SwissPuja Durga Puja 2026",
      "startDate": "2026-10-16",
      "endDate": "2026-10-21",
      "location": { "@type": "Place", "name": "Schwerzisaal, Langnau am Albis", "address": { "@type": "PostalAddress", "addressLocality": "Langnau am Albis", "addressCountry": "CH" } },
      "organizer": { "@type": "Organization", "name": "SwissPuja", "url": "https://www.swisspuja.org" },
      "description": "SwissPuja's annual Durga Puja celebration with traditional pandal, daily pujas, and cultural programmes.",
      "eventStatus": "https://schema.org/EventScheduled",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    },
    {
      "@context": "https://schema.org",
      "@type": "Event",
      "name": "SICC Diwali Evening 2026",
      "startDate": "2026-11-04",
      "endDate": "2026-11-04",
      "location": { "@type": "Place", "name": "Prime Tower Zurich", "address": { "@type": "PostalAddress", "addressLocality": "Zurich", "addressCountry": "CH" } },
      "organizer": { "@type": "Organization", "name": "Swiss Indian Chamber of Commerce (SICC)", "url": "https://sicc.ch" },
      "description": "SICC's annual Diwali Evening — celebrating the festival of lights with the Swiss-Indian business community.",
      "eventStatus": "https://schema.org/EventScheduled",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    },
    {
      "@context": "https://schema.org",
      "@type": "Event",
      "name": "InBa India Basel Festival 2026",
      "startDate": "2026-05-01",
      "endDate": "2026-06-30",
      "location": { "@type": "Place", "name": "Theater Basel", "address": { "@type": "PostalAddress", "addressLocality": "Basel", "addressCountry": "CH" } },
      "organizer": { "@type": "Organization", "name": "InBa India Basel", "url": "https://inba.ch" },
      "description": "InBa India Basel Festival — celebrating Indian culture, arts, and performances in Basel.",
      "eventStatus": "https://schema.org/EventScheduled",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchemas) }} />
      <div>
      <PageHeader

        title={tr("Indian Festivals in Switzerland")}
        subtitle={tr("Diwali, Navratri, Durga Puja, Holi and Onam: who celebrates them in Switzerland, and when.")}
        badge={tr("Festivals & Events")}
        gradient="from-rose-500 to-pink-600"
        heroImage="/images/heroes/culture-festivals.webp"
        heroImageAlt={tr("Indian festival cultural event Switzerland")}
        heroImagePosition="center 20%"
        breadcrumbs={[
          { label: tr("Culture & Arts"), href: tr.href("/culture") },
          { label: tr("Festivals & Events") },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mb-10 space-y-6">
          <p style={{ color: "var(--text-2)", lineHeight: 1.7 }}>{rich(tr("Diwali, Navratri, Durga Puja, Holi and Onam are all celebrated in Switzerland, mostly by community associations on weekends close to the date in India. For every 2027 date, see our <link>festival calendar</link>."), { link: (c) => <Link href={tr.href("/culture/festival-calendar")} style={{ color: "var(--in)", fontWeight: 700 }}>{c}</Link> })}</p>
          <KeyFacts checked="2026-12-05" facts={[
            { text: "Diwali 2027 is on Friday 29 October and Holi 2027 on Tuesday 23 March.", source: DOPT_2027, sourceLabel: "dopt.gov.in" },
            { text: "Dussehra 2027 is on Saturday 9 October and Onam (Thiruvonam) on Sunday 12 September.", source: DOPT_2027, sourceLabel: "dopt.gov.in" },
            { text: "IAGZ celebrates Holi, Navratri Raas Garba, Dandiya and Diwali in the Zurich area.", source: "https://iagz.ch" },
            { text: "SwissPuja organises Durga Puja, Diwali and Holi for the Bengali community in Switzerland.", source: "https://www.swisspuja.org/" },
            { text: "Keli Switzerland holds its Pononam (Onam) celebration each year; the 2026 edition was on 8 August.", source: "https://www.keliswiss.org/" },
          ]} />
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {festivals.map((f) => (
            <a key={f.name} href={f.organiserUrl!} target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-6 card-hover block group">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 mr-3">
                  <OrgLogo name={f.name} />
                  <h3 className="font-semibold group-hover:text-rose-400 transition-colors" style={{ color: "var(--text)" }}>{f.name}</h3>
                  <p className="text-xs text-rose-400 mt-0.5">{tr(f.date)} &middot; {tr(f.location)}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full shrink-0 ${typeColors[f.type] ?? " text-[color:var(--text-2)]"}`}>{tr(f.type)}</span>
              </div>
              <p className="text-sm mb-3" style={{ color: "var(--text-2)" }}>{tr(f.desc)}</p>
              <p className="text-xs" style={{ color: "var(--text-3)" }}>{tr("Organised by {organiser}", { organiser: f.organiser })}</p>
            </a>
          ))}
        </div>

        <div className="mt-10 glass rounded-2xl p-6 border border-rose-500/20">
          <p className="text-sm" style={{ color: "var(--text-2)" }}>
            {rich(tr("<span>Stay updated:</span> Most festival announcements come through <link>IAGZ (iagz.ch)</link>, <link2>Indian Association Geneva</link2> (est. 1947, 500+ members), and the <link3>Embassy of India diaspora events page</link3>. The Embassy of India Berne also maintains a diaspora events calendar at indembassybern.gov.in."), { span: (chunk) => <span className="text-rose-400 font-semibold">{chunk}</span>, link: (chunk) => <a href="https://iagz.ch" target="_blank" rel="noopener noreferrer" className="text-rose-400 hover:text-rose-300 underline">{chunk}</a>, link2: (chunk) => <a href="https://indianassociationgeneva.com" target="_blank" rel="noopener noreferrer" className="text-rose-400 hover:text-rose-300 underline">{chunk}</a>, link3: (chunk) => <a href="https://www.indembassybern.gov.in/page/diaspora-events/" target="_blank" rel="noopener noreferrer" className="text-rose-400 hover:text-rose-300 underline">{chunk}</a> })}
          </p>
        </div>
      </div>
      <FaqSection faqs={faqs} />
      <RelatedGuides paths={["/events", "/community/spiritual", "/community/associations", "/culture/arts"]} />
    </div>
    </>
  );
}
