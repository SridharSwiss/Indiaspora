import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import SwissTourismExplorer from "@/components/tourism/SwissTourismExplorer";
import PassCalculator from "@/components/tourism/PassCalculator";
import Link from "next/link";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import { rich } from "@/lib/i18n/rich";

/*
 * Sources (checked 6 December 2026):
 * - Journey times: SBB timetable 2027 via transport.opendata.ch (fastest direct/1-change connection, weekday mid-morning). Check sbb.ch for your date.
 * - Saver Day Pass from CHF 29 (with Half Fare) / CHF 52 (without), 2nd class, booked 1 day to 6 months ahead, quotas: https://www.sbb.ch/en/tickets-offers/tickets/day-passes/saver-day-pass
 * - Day Pass for the Half Fare Travelcard: CHF 78 (2nd) until 12 Dec 2026, CHF 81 from 13 Dec 2026: https://www.sbb.ch/en/tickets-offers/tickets/day-passes/day-pass-for-the-half-fare-travelcard.html
 * - Jungfraujoch 3,454 m, ~1 h 30 from Interlaken Ost via Eiger Express, Bollywood restaurant: https://www.jungfrau.ch/en-gb/jungfraujoch-top-of-europe/
 * - Gornergrat 3,089 m, 33 min from Zermatt, 365 days a year: https://www.zermatt.ch/en/Media/Attractions/Valley-station-Gornergrat
 * - Titlis: TITLIS Tower top station 3,020 m: https://www.titlis.ch/en
 * - Swiss Travel Pass includes Rigi, Stanserhorn and Stoos: https://www.myswitzerland.com/en/planning/transport-accommodation/tickets-public-transport/swiss-travel-pass
 */
const SBB_SAVER = "https://www.sbb.ch/en/tickets-offers/tickets/day-passes/saver-day-pass";
const SBB_HF_DAY = "https://www.sbb.ch/en/tickets-offers/tickets/day-passes/day-pass-for-the-half-fare-travelcard.html";
const JUNGFRAU = "https://www.jungfrau.ch/en-gb/jungfraujoch-top-of-europe/";
const GORNERGRAT = "https://www.zermatt.ch/en/Media/Attractions/Valley-station-Gornergrat";
const SBB_TT = "https://www.sbb.ch/en";

// [from, to, time, note] — SBB timetable 2027 (transport.opendata.ch), fastest connection
const JOURNEYS: [string, string, string, string][] = [
  ["Zurich", "Lucerne (Rigi, Pilatus, lake boats)", "41 min", "Direct"],
  ["Zurich", "Schaffhausen (Rhine Falls)", "about 40 min", "Direct"],
  ["Zurich", "Arth-Goldau (Rigi cogwheel railway)", "40 min", "Direct"],
  ["Zurich", "Engelberg (Titlis)", "1 h 43 min", "1 change in Lucerne"],
  ["Zurich", "Interlaken Ost (Jungfrau region)", "1 h 57 min", "Direct"],
  ["Zurich", "Zermatt (Gornergrat)", "3 h 12 min", "1–2 changes"],
  ["Bern", "Interlaken Ost", "55 min", "Direct"],
  ["Bern", "Lucerne", "1 h 1 min", "Direct"],
  ["Bern", "Zermatt", "2 h 7 min", "1 change in Visp"],
  ["Basel", "Lucerne", "1 h 1 min", "Direct"],
  ["Basel", "Interlaken Ost", "1 h 58 min", "Direct"],
  ["Geneva", "Lausanne", "39 min", "Direct"],
  ["Geneva", "Montreux (Chillon, Rochers-de-Naye)", "1 h 4 min", "Direct"],
  ["Geneva", "Zermatt", "3 h 42 min", "1 change in Visp"],
  ["Lausanne", "Montreux", "about 20 min", "Direct"],
  ["Lausanne", "Zermatt", "3 h", "1 change in Visp"],
];

const SEASONS: [string, string][] = [
  ["Winter (Dec–Mar)", "Snow on the high summits and in many resorts. Short days: start early and plan to be back down before dark. See our winter snow trips guide."],
  ["Spring (Apr–May)", "Valleys turn green while summits still have snow. Some lifts and boats run reduced timetables between seasons, so check the operator's website."],
  ["Summer (Jun–Sep)", "Best time for lakes, boats and high-altitude walks. Popular summits get crowded in the middle of the day, so go early."],
  ["Autumn (Oct–Nov)", "Clear days and autumn colours, but many mountain railways close for maintenance in November. Always check before you travel."],
];


export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    alternates: await seoAlternates("/travel/day-trips"),
  title: tr("Switzerland Travel Guide for Indians"),
  description:
    tr("Switzerland day trips for Indians and visiting parents: Jungfraujoch, Titlis, Rhine Falls, Rigi, with senior tips, vegetarian food stops and pass advice."),
  keywords: [
    "Switzerland day trips for Indians",
    "Jungfraujoch from Zurich Indian guide",
    "Swiss Travel Pass vs Half Fare Card",
    "senior friendly Switzerland Alps",
    "Indian vegetarian food Switzerland mountains",
    "Mt Titlis Indian food",
    "Bollywood filming locations Switzerland",
    "parents visiting Switzerland day trips",
    "Rhine Falls from Zurich",
    "Glacier 3000 Geneva",
    "Stoos funicular Zug",
    "Rigi mountain Switzerland",
    "Switzerland travel pass calculator",
    "DDLJ filming locations Gstaad Switzerland",
    "Swiss rail pass Indians",
    "Lindt Home of Chocolate tour",
  ],
  openGraph: { images: ["/opengraph-image.jpg"],
    title: tr("Switzerland Travel Guide for Indians | Indiaspora"),
    description:
      tr("Curated day trips and Alpine excursions from all Swiss hub cities — with senior mobility notes, Indian food stops, and official pass advice."),
  },
  };
}

const travelSchema = {
  "@context": "https://schema.org",
  "@type": "TouristDestination",
  name: "Switzerland — Indian Diaspora Travel Guide",
  description:
    "Comprehensive travel guide for Indians visiting or living in Switzerland, covering Alpine excursions, Swiss Travel Pass advice, senior-friendly routes, and Indian dining near mountain destinations.",
  url: "https://www.indiaspora.ch/travel/day-trips",
  touristType: ["Family", "Indian diaspora", "Senior travellers", "First-time visitors"],
  includesAttraction: [
    {
      "@type": "TouristAttraction",
      name: "Jungfraujoch — Top of Europe",
      url: "https://www.jungfrau.ch/en-gb/jungfraujoch-top-of-europe/",
    },
    {
      "@type": "TouristAttraction",
      name: "Mt. Titlis (3,020m) Engelberg",
      url: "https://www.titlis.ch/en",
    },
    {
      "@type": "TouristAttraction",
      name: "Mt. Rigi — Queen of the Mountains",
      url: "https://www.rigi.ch/en",
    },
    {
      "@type": "TouristAttraction",
      name: "Rhine Falls — Europe's Largest Waterfall",
      url: "https://rheinfall.ch/en/",
    },
    {
      "@type": "TouristAttraction",
      name: "Glacier 3000 Peak Walk",
      url: "https://www.glacier3000.ch/en",
    },
    {
      "@type": "TouristAttraction",
      name: "Stoosbahnen — World's Steepest Funicular",
      url: "https://www.stoos.ch/en",
    },
  ],
};

const GOLDEN_RULES = [
  {
    number: "01",
    title: "Check the Summit Webcam Before Buying Any Mountain Ticket",
    body: "Never buy non-refundable Jungfraujoch, Titlis, or Matterhorn tickets days in advance. Check MeteoSwiss or the mountain's live webcam at 7:00 AM on travel day — if the summit is in cloud, swap to a lake boat or chocolate factory day.",
    link: { label: "MeteoSwiss Live Webcams", url: "https://www.meteoswiss.admin.ch/" },
  },
  {
    number: "02",
    title: "Download the 3 Essential Swiss Apps Before You Arrive",
    body: "SBB Mobile (real-time platform numbers + EasyRide swipe-to-board ticketing), MeteoSwiss (postcode-level rain radar and alpine wind warnings), and Swisstopo (official federal offline hiking maps with elevation profiles). All free.",
    link: {
      label: "SBB Mobile App",
      url: "https://www.sbb.ch/en/travel-information/apps/sbb-mobile.html",
    },
  },
  {
    number: "03",
    title: "Never Pay for Bottled Water",
    body: "Every public fountain in Switzerland (unless marked 'Kein Trinkwasser / Pas eau potable') supplies pure glacial drinking water. Carry a reusable 1L bottle — you will drink it on Alpine hikes and it saves CHF 3–5 per bottle.",
    link: null,
  },
  {
    number: "04",
    title: "For Visiting Parents: Pick Summits You Reach Without Walking",
    body: "The Gornergrat railway from Zermatt runs 365 days a year and takes 33 minutes to 3,089 m, with the viewing platform next to the station. Rigi, Stoos and Stanserhorn are also reached entirely by train or cable car.",
    link: { label: "Gornergrat (Zermatt official)", url: "https://www.zermatt.ch/en/Media/Attractions/Valley-station-Gornergrat" },
  },
  {
    number: "05",
    title: "Indian Food at the Summit? Bollywood Restaurant at Jungfraujoch",
    body: "The self-service Bollywood restaurant at Jungfraujoch (3,454 m) serves Indian curries and vegetarian dishes with a view of the glacier. Elsewhere in the mountains, pack theplas, parathas or sandwiches for the journey.",
    link: {
      label: "Jungfraujoch Official",
      url: "https://www.jungfrau.ch/en-gb/jungfraujoch-top-of-europe/",
    },
  },
];

const PAGE_FAQS: Faq[] = [
  { q: "Is Jungfraujoch worth it for visiting parents?", a: "It is the highest railway station in Europe (3,454 m) and has snow all year, but it is the most expensive and longest trip. Go only on a clear day; if budget or altitude is a worry, Rigi, Pilatus or Gornergrat give big views for less." },
  { q: "What is the cheapest way to do day trips if I live in Switzerland?", a: "With a Half Fare Travelcard, book a Saver Day Pass early: from CHF 29 in 2nd class (CHF 52 without Half Fare). It covers trains, buses and boats for a whole day, with quotas, so prices rise as the date gets closer." },
  { q: "What can we do on a rainy day?", a: "Choose indoor or lake-level trips: the Swiss Museum of Transport in Lucerne, the Lindt Home of Chocolate in Kilchberg near Zurich, Chillon Castle near Montreux, or a city walk in Bern's covered arcades." },
  { q: "Which mountains are good for seniors who cannot walk much?", a: "Gornergrat, Rigi, Stoos and Stanserhorn are reached entirely by train or cable car, with viewpoints close to the station. Avoid long walks at high altitude and take breaks." },
  { q: "What are the best day trips in Switzerland from Zurich, Geneva or Basel?", a: "Use the hub filter on this page to see day trips from Zürich, Basel, Geneva, Lausanne, Bern and Zug, with travel times and tips for each trip." },
  { q: "Which Swiss travel pass should I buy?", a: "It depends on how much you travel: the pass calculator on this page compares options such as the Half Fare Card and day passes against your planned trips." },
  { q: "Is Switzerland travel suitable for parents visiting from India?", a: "Yes. Many trips need little walking thanks to trains, cable cars and boats. See our Parents Visiting guide for visas, insurance and practical tips.", links: [{ label: "Parents visiting", href: "/living/parents-visiting" }] },
  { q: "How do I check the weather on a mountain before going?", a: "Check the summit webcam and the operator's website on the morning of your trip before buying tickets; cloud often sits on peaks even when the valley is clear." },
];

export default async function TravelPage() {
  const tr = await getTr();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(travelSchema) }}
      />
      <div>
        <PageHeader width="4xl"
          title={tr("Explore Switzerland")}
          subtitle={tr("Curated day trips and Alpine excursions from every Swiss hub city — with senior/parents mobility notes, Indian vegetarian food stops, and official pass guidance.")}
          badge={`🏔️ ${tr("Travel Guide")}`}
          gradient="from-teal-500 to-blue-600"
        heroImage="/images/cities/gallery/lausanne-3.webp"
        heroImageAlt={tr("Paddle steamer on Lake Geneva")}
        heroImagePosition="center 40%"
          breadcrumbs={[{ label: tr("Travel & Excursions") }]}
        />

        <div className="mg-open"><SwissTourismExplorer /></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)" }}>
          <p className="text-base" style={{ color: "var(--text)" }}>{tr("Switzerland is made for day trips: from Zurich, Bern, Basel, Geneva or Lausanne you can reach a lake, a castle or a mountain summit by train in one to three hours and be home for dinner. Pick the summit on the morning of the trip based on the webcam, and save money with a Saver Day Pass or the Half Fare Travelcard.")}</p>

          <KeyFacts checked="2026-12-06" facts={[
            { text: "Zurich to Lucerne takes 41 minutes and Zurich to Interlaken Ost 1 h 57 min by direct train (2027 timetable).", source: SBB_TT },
            { text: "With a Half Fare Travelcard, a 2nd-class <b>Saver Day Pass</b> starts at CHF 29 (CHF 52 without); book 1 day to 6 months ahead, limited quotas.", source: SBB_SAVER },
            { text: "The regular 2nd-class Day Pass for Half Fare holders costs CHF 78, rising to CHF 81 from 13 December 2026.", source: SBB_HF_DAY },
            { text: "Jungfraujoch is at 3,454 m, about 1 h 30 from Interlaken Ost via the Eiger Express, and has an Indian self-service restaurant.", source: JUNGFRAU },
            { text: "The Gornergrat railway takes 33 minutes from Zermatt to 3,089 m and runs 365 days a year.", source: GORNERGRAT },
          ]} />

          <section>
            <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Train times from the main cities")}</h2>
            <p className="mb-3">{tr("Fastest connections on a weekday morning in the 2027 timetable. Times vary by departure, so check the SBB app for your date.")}</p>
            <table className="w-full text-sm">
              <thead><tr style={{ borderBottom: "2px solid var(--border)" }}>{["From", "To", "Journey time", "Changes"].map((h) => <th key={h} className="text-left py-2 pr-3" style={{ color: "var(--text)" }}>{tr(h)}</th>)}</tr></thead>
              <tbody>{JOURNEYS.map(([f, t, d, n]) => <tr key={f + t} style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3 font-semibold" style={{ color: "var(--text)" }}>{f}</td><td className="py-2 pr-3">{tr(t)}</td><td className="py-2 pr-3">{tr(d)}</td><td className="py-2">{tr(n)}</td></tr>)}</tbody>
            </table>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Which season for which trip")}</h2>
            <ul className="glass rounded-2xl p-6 space-y-2 list-disc list-inside">
              {SEASONS.map(([h, t]) => <li key={h}><strong style={{ color: "var(--text)" }}>{tr(h)}:</strong> {tr(t)}</li>)}
            </ul>
            <p className="mt-3">{rich(tr("First snow with children or parents? See <link>winter and first snow trips</link>."), { link: (c) => <Link href={tr.href("/travel/winter-snow-trips")} className="text-orange-400 hover:underline">{c}</Link> })}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Budget tips")}</h2>
            <ul className="glass rounded-2xl p-6 space-y-2 list-disc list-inside">
              <li>{tr("Residents: the Half Fare Travelcard halves most train, bus, boat and many mountain railway fares, and unlocks the cheapest Saver Day Passes.")}</li>
              <li>{tr("Book Saver Day Passes and Supersaver tickets early; they are limited and cannot be refunded.")}</li>
              <li>{tr("Visitors from India: the Swiss Travel Pass includes Rigi, Stanserhorn and Stoos, so plan those on pass days.")}</li>
              <li>{tr("Carry home-made food and a water bottle; mountain restaurants are expensive and fountain water is free.")}</li>
              <li>{tr("Choose a lower summit on cloudy days instead of paying for a view you will not see.")}</li>
            </ul>
            <p className="mt-3">{rich(tr("Which ticket to buy is explained in <link>Swiss travel passes and tickets</link>."), { link: (c) => <Link href={tr.href("/travel/swiss-travel-passes")} className="text-orange-400 hover:underline">{c}</Link> })}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Rainy-day options")}</h2>
            <ul className="glass rounded-2xl p-6 space-y-2 list-disc list-inside">
              <li>{rich(tr("<link>Swiss Museum of Transport</link>, Lucerne: trains, planes and a planetarium, good for all ages."), { link: (c) => <a href="https://www.verkehrshaus.ch/en" target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:underline">{c}</a> })}</li>
              <li>{rich(tr("<link>Lindt Home of Chocolate</link>, Kilchberg near Zurich: chocolate museum and shop."), { link: (c) => <a href="https://lindt-home-of-chocolate.com/en" target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:underline">{c}</a> })}</li>
              <li>{tr("Bern old town: walk under the covered arcades and visit the Parliament building area.")}</li>
              <li>{tr("A lake boat with an indoor deck: you still see the scenery when the summits are in cloud.")}</li>
            </ul>
          </section>

          <p>{rich(tr("Parents visiting for a week or more? Use our <link>itineraries for visiting family</link>."), { link: (c) => <Link href={tr.href("/travel/itineraries-for-visiting-family")} className="text-orange-400 hover:underline">{c}</Link> })}</p>
        </div>


        {/* Golden Rules + Pass Calculator */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="border-t pt-12" style={{ borderColor: "var(--border)" }}>
            <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>
              {tr("5 Golden Rules — Save Hundreds of Francs & Ruined Days")}
            </h2>
            <p className="text-sm mb-8" style={{ color: "var(--text-2)" }}>
              {tr("Lessons learned by the Swiss-Indian community over years of hosting visiting family.")}
            </p>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 mb-12">
              {GOLDEN_RULES.map((rule) => (
                <div key={rule.number} className="glass rounded-xl p-5">
                  <div className="text-3xl font-black text-orange-400 mb-2">{rule.number}</div>
                  <h3 className="font-semibold mb-2 text-sm" style={{ color: "var(--text)" }}>
                    {tr(rule.title)}
                  </h3>
                  <p className="text-xs mb-3" style={{ color: "var(--text-2)" }}>
                    {tr(rule.body)}
                  </p>
                  {rule.link && (
                    <a
                      href={rule.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-orange-400 hover:text-orange-300 underline"
                    >
                      {tr(rule.link.label)} ↗
                    </a>
                  )}
                </div>
              ))}
            </div>

            <PassCalculator />
          </div>
        </div>
      </div>
      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />
      <RelatedGuides paths={["/travel/itineraries-for-visiting-family", "/travel/swiss-travel-passes", "/travel/winter-snow-trips", "/living/parents-visiting", "/living/transport", "/food/restaurants"]} />
    </>
  );
}
