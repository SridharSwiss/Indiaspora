/*
 * Sources (checked 6 December 2026):
 * - Journey times: SBB timetable 2027 via transport.opendata.ch (fastest connection, weekday morning). Check sbb.ch for your date.
 * - Jungfraujoch 3,454 m; ~1 h 30 from Interlaken Ost via Eiger Express; Bollywood self-service restaurant (Indian curries, vegetarian):
 *   https://www.jungfrau.ch/en-gb/jungfraujoch-top-of-europe/
 * - Gornergrat 3,089 m, 33 min from Zermatt, runs 365 days: https://www.zermatt.ch/en/Media/Attractions/Valley-station-Gornergrat
 * - Titlis top station (TITLIS Tower) 3,020 m: https://www.titlis.ch/en
 * - Swiss Travel Pass incl. Rigi, Stanserhorn, Stoos; prices 3d CHF 254 / 4d 309 / 8d 439 (2nd, 2026):
 *   https://www.myswitzerland.com/en/planning/transport-accommodation/tickets-public-transport/swiss-travel-pass
 *   https://www.sbb.ch/en/tickets-offers/tickets/guests-abroad/swiss-travel-pass.html
 * - Swiss Half Fare Card CHF 150 / 1 month: https://www.sbb.ch/en/offers/swiss-half-fare-card
 * - Temples (verified on own websites, see /community/spiritual): sivankovil.ch (Industriestrasse 34, 8152 Glattbrugg),
 *   krishna.ch (Bergstrasse 54, 8032 Zurich), haus-der-religionen.ch/hindus/ (Europaplatz 1, 3008 Bern),
 *   gurdwarasahib.com (Dennliweg 31A, 4900 Langenthal), ammankovil.ch (Bahnhofstrasse 19a, 6037 Root).
 * - Altitude sickness basics: https://www.bag.admin.ch (general); MeteoSwiss forecasts: https://www.meteoswiss.admin.ch/
 */
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import { rich } from "@/lib/i18n/rich";

const JUNGFRAU = "https://www.jungfrau.ch/en-gb/jungfraujoch-top-of-europe/";
const GORNERGRAT = "https://www.zermatt.ch/en/Media/Attractions/Valley-station-Gornergrat";
const TITLIS = "https://www.titlis.ch/en";
const STP = "https://www.sbb.ch/en/tickets-offers/tickets/guests-abroad/swiss-travel-pass.html";
const STP_MS = "https://www.myswitzerland.com/en/planning/transport-accommodation/tickets-public-transport/swiss-travel-pass";
const SHFC = "https://www.sbb.ch/en/offers/swiss-half-fare-card";
const SBB = "https://www.sbb.ch/en";
const METEO = "https://www.meteoswiss.admin.ch/";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Switzerland Itineraries for Visiting Parents"),
    description: tr("3, 5, 7 and 10-day Switzerland itineraries for parents visiting from India: easy pace, base towns, which mountain to pick, vegetarian food and temples."),
    alternates: await seoAlternates("/travel/itineraries-for-visiting-family"),
  };
}

const A = "text-orange-400 hover:underline";

type Plan = { id: string; title: string; base: string; days: string[]; ticket: string };

const PLANS: Plan[] = [
  {
    id: "3-days", title: "3 days: the classic short visit", base: "Base: your home or Lucerne",
    days: [
      "Day 1: Lucerne old town, Chapel Bridge and a lake boat (Zurich–Lucerne 41 min by train).",
      "Day 2: Rigi by boat and cogwheel railway, or Titlis (3,020 m) from Engelberg if they want snow.",
      "Day 3: Rhine Falls near Schaffhausen in the morning (about 40 min from Zurich), Zurich old town and lake in the afternoon.",
    ],
    ticket: "Ticket: Swiss Travel Pass 3 days (CHF 254, 2nd class) if Rigi is on the plan; otherwise the Swiss Half Fare Card.",
  },
  {
    id: "5-days", title: "5 days: lakes and one big mountain", base: "Base: Lucerne (2 nights) and Interlaken (2 nights)",
    days: [
      "Day 1: Arrive, rest, short walk by the lake. Jet lag is real for seniors; keep day 1 light.",
      "Day 2: Lucerne and Rigi or Pilatus.",
      "Day 3: Train to Interlaken (scenic route via the Brünig Pass), Lake Brienz or Lake Thun boat.",
      "Day 4: Jungfraujoch (3,454 m) if the forecast is clear, or Grindelwald and a lower viewpoint if cloudy.",
      "Day 5: Bern old town on the way home (Interlaken–Bern 55 min).",
    ],
    ticket: "Ticket: Swiss Travel Pass 4 days (CHF 309) plus one normal day, or the Swiss Half Fare Card (CHF 150).",
  },
  {
    id: "7-days", title: "7 days: mountains, lakes and the Matterhorn", base: "Base: Lucerne (2), Interlaken (2), Zermatt (2)",
    days: [
      "Day 1: Arrive and rest.",
      "Day 2: Lucerne, lake boat, Rigi.",
      "Day 3: To Interlaken; afternoon boat on Lake Brienz.",
      "Day 4: Jungfraujoch or a lower mountain depending on weather and budget.",
      "Day 5: To Zermatt (Interlaken–Zermatt via Spiez and Visp); evening walk in the car-free village.",
      "Day 6: Gornergrat railway (33 min to 3,089 m) for the Matterhorn view, back down for a slow lunch.",
      "Day 7: Back home via Montreux and Lake Geneva or directly (Zermatt–Zurich about 3 h 12 min).",
    ],
    ticket: "Ticket: Swiss Travel Pass 8 days (CHF 439) covers the whole week and one spare day.",
  },
  {
    id: "10-days", title: "10 days: the full loop at an easy pace", base: "Base: Lucerne, Interlaken, Zermatt, Montreux or Lausanne, plus rest days at home",
    days: [
      "Days 1–2: Arrive, rest, Zurich old town and lake, a temple visit.",
      "Day 3: Lucerne and Rigi.",
      "Day 4: Titlis or Stoos, or a rest day.",
      "Days 5–6: Interlaken, lake boats, Jungfraujoch on the clearest day.",
      "Days 7–8: Zermatt and Gornergrat.",
      "Day 9: Montreux, Chillon Castle and the Lake Geneva promenade.",
      "Day 10: Bern old town on the way home, early night before the flight.",
    ],
    ticket: "Ticket: Swiss Travel Pass 8 days for the travel days; rest days at home cost nothing.",
  },
];

const MOUNTAINS: [string, string, string, string][] = [
  ["Rigi", "1,797 m", "Included in the Swiss Travel Pass", "Gentle, good for seniors and cloudy-ish days"],
  ["Titlis", "3,020 m (top station)", "Discount with passes", "Snow all year, rotating cable car; cold and windy"],
  ["Gornergrat", "3,089 m", "Discount with passes", "Matterhorn view right by the station; trains all year"],
  ["Jungfraujoch", "3,454 m", "Discount with passes; most expensive", "Highest railway station in Europe; Indian restaurant; only on a clear day"],
];

const PAGE_FAQS: Faq[] = [
  { q: "Is Jungfraujoch worth it for parents from India?", a: "It is a once-in-a-lifetime experience on a clear day, with snow all year and an Indian restaurant at the top. It is also the most expensive trip and is at 3,454 m, so skip it if a parent has heart or lung problems or the forecast is cloudy." },
  { q: "Which mountain should we choose if we can only do one?", a: "For the budget and an easy day, Rigi. For guaranteed snow, Titlis. For the Matterhorn view with little walking, Gornergrat. For the ultimate experience on a clear day, Jungfraujoch." },
  { q: "How many days do parents need to see Switzerland?", a: "Five to seven travel days cover Lucerne, the Jungfrau region and, with 7 days, Zermatt. Add rest days between travel days; seniors tire quickly after a long flight." },
  { q: "Where can my parents get vegetarian or Jain food on the trip?", a: "Indian restaurants exist in most cities, including Lucerne, Interlaken and Zurich, and there is an Indian restaurant at Jungfraujoch. For Jain food, carry home-cooked theplas, khakhra and fruit; mountain restaurants rarely know what Jain means." },
  { q: "Is high altitude safe for elderly parents?", a: "Most healthy seniors manage a few hours at 3,000 m, but they may feel short of breath or dizzy. Walk slowly, drink water, and go down if they feel unwell. Ask their doctor first if they have heart, lung or blood pressure problems." },
  { q: "Which Swiss pass should my parents buy?", a: "If they travel on most days, the Swiss Travel Pass; if only a few days, the Swiss Half Fare Card for CHF 150. Our passes guide has a worked 8-day example." },
  { q: "Can we visit a Hindu temple or gurdwara during the trip?", a: "Yes. There are temples in and around Zurich (Glattbrugg, Dürnten), in Bern (Haus der Religionen), in Root near Lucerne, and a gurdwara in Langenthal. Check opening and puja times on their websites." },
  { q: "What should parents pack?", a: "Layers, a warm jacket, gloves and cap for any mountain (even in summer), good walking shoes with grip, sunglasses, sunscreen, and their regular medicines with a prescription copy." },
  { q: "Is travel insurance needed?", a: "Yes. Schengen visa travel insurance must cover at least EUR 30,000 of medical costs. Medical care in Switzerland is very expensive without it." },
];

export default async function ItinerariesPage() {
  const tr = await getTr();
  const b = (c: React.ReactNode) => <strong style={{ color: "var(--text)" }}>{c}</strong>;
  return (
    <div>
      <PageHeader width="4xl"
        title={tr("Itineraries for Visiting Family")}
        subtitle={tr("Senior-friendly 3, 5, 7 and 10-day plans for parents and relatives visiting from India.")}
        badge={tr("Travel Guide")}
        gradient="from-orange-500 to-rose-500"
        heroImage="/images/heroes/travel-itineraries.webp"
        heroImageAlt={tr("Family looking at a Swiss lake and mountains")}
        breadcrumbs={[{ label: tr("Travel & Excursions"), href: tr.href("/travel/day-trips") }, { label: tr("Itineraries for visiting family") }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)" }}>
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("For parents visiting from India, plan one main trip per day and a rest day after every two or three travel days. Lucerne, Interlaken and Zermatt are the easiest bases; choose the mountain on the morning of the trip based on the weather. With 7 days you can see lakes, the Jungfrau region and the Matterhorn without rushing.")}</p>

        <KeyFacts checked="2026-12-06" facts={[
          { text: "Jungfraujoch (3,454 m) is about 1 h 30 from Interlaken Ost and has a self-service Indian restaurant with vegetarian dishes.", source: JUNGFRAU },
          { text: "The Gornergrat railway takes 33 minutes from Zermatt to 3,089 m and runs all year.", source: GORNERGRAT },
          { text: "The Titlis top station is at 3,020 m.", source: TITLIS },
          { text: "Swiss Travel Pass 2nd class (2026): 3 days CHF 254, 4 days CHF 309, 8 days CHF 439.", source: STP },
          { text: "The Swiss Travel Pass includes the Rigi, Stanserhorn and Stoos excursions.", source: STP_MS },
          { text: "The Swiss Half Fare Card for visitors costs CHF 150 for one month.", source: SHFC },
        ]} />

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Before you plan: five rules for a senior-friendly trip")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-2 list-disc list-inside">
            <li>{tr("Keep the first day after the flight free.")}</li>
            <li>{tr("Change hotels as little as possible: two nights per base is the minimum.")}</li>
            <li>{tr("Travel outside rush hours (before 7:00 and 16:30–18:30) to get seats easily.")}</li>
            <li>{tr("Check the summit webcam and MeteoSwiss forecast in the morning before buying mountain tickets.")}</li>
            <li>{tr("Keep a plan B at lake level for cloudy days: boats, old towns, museums.")}</li>
          </ul>
        </section>

        {PLANS.map((p) => (
          <section key={p.id} id={p.id}>
            <h2 className="text-xl font-bold mb-1" style={{ color: "var(--text)" }}>{tr(p.title)}</h2>
            <p className="mb-3 italic">{tr(p.base)}</p>
            <ul className="glass rounded-2xl p-6 space-y-2 list-disc list-inside">
              {p.days.map((d) => <li key={d}>{tr(d)}</li>)}
            </ul>
            <p className="mt-2">{tr(p.ticket)}</p>
          </section>
        ))}
        <p>{rich(tr("Journey times are from the SBB timetable; check <link>sbb.ch</link> for your dates. More options: <dt>day trips from each city</dt>."), { link: (c) => <a href={SBB} target="_blank" rel="noopener noreferrer" className={A}>{c}</a>, dt: (c) => <Link href={tr.href("/travel/day-trips")} className={A}>{c}</Link> })}</p>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Which mountain to pick")}</h2>
          <table className="w-full text-sm">
            <thead><tr style={{ borderBottom: "2px solid var(--border)" }}>{["Mountain", "Altitude", "Cost", "Good to know"].map((h) => <th key={h} className="text-left py-2 pr-3" style={{ color: "var(--text)" }}>{tr(h)}</th>)}</tr></thead>
            <tbody>{MOUNTAINS.map(([m, alt, c, n]) => <tr key={m} style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3 font-semibold" style={{ color: "var(--text)" }}>{m}</td><td className="py-2 pr-3">{tr(alt)}</td><td className="py-2 pr-3">{tr(c)}</td><td className="py-2">{tr(n)}</td></tr>)}</tbody>
          </table>
          <p className="mt-3">{rich(tr("Altitudes from <j>jungfrau.ch</j>, <g>zermatt.ch</g> and <t>titlis.ch</t>. Compare passes in our <link>Swiss travel passes guide</link>."), {
            j: (c) => <a href={JUNGFRAU} target="_blank" rel="noopener noreferrer" className={A}>{c}</a>,
            g: (c) => <a href={GORNERGRAT} target="_blank" rel="noopener noreferrer" className={A}>{c}</a>,
            t: (c) => <a href={TITLIS} target="_blank" rel="noopener noreferrer" className={A}>{c}</a>,
            link: (c) => <Link href={tr.href("/travel/swiss-travel-passes")} className={A}>{c}</Link>,
          })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Vegetarian, Jain and Indian food on the way")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-2 list-disc list-inside">
            <li>{rich(tr("<b>Pack a food bag:</b> theplas, parathas, khakhra, roasted snacks, fruit and a flask of tea. Eating on trains is normal in Switzerland."), { b })}</li>
            <li>{rich(tr("<b>At the top:</b> Jungfraujoch has the self-service Bollywood restaurant with Indian curries and vegetarian dishes."), { b })}</li>
            <li>{rich(tr("<b>In mountain restaurants:</b> rösti, cheese fondue, raclette and Älplermagronen (pasta with potatoes and cheese) are usually vegetarian; ask if the cheese uses animal rennet if this matters to you."), { b })}</li>
            <li>{rich(tr("<b>Jain:</b> most dishes contain onion, garlic or potatoes. Home-cooked food is the safest option; supermarkets sell fruit, bread, yoghurt and nuts everywhere."), { b })}</li>
            <li>{rich(tr("<b>Indian restaurants:</b> see our <link>Indian restaurants list</link> for verified places by city."), { b, link: (c) => <Link href={tr.href("/food/restaurants")} className={A}>{c}</Link> })}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Temples and a gurdwara to add to the trip")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-2 list-disc list-inside">
            <li>{rich(tr("<link>Arulmihu Sivan Temple</link>, Industriestrasse 34, 8152 Glattbrugg, near Zurich Airport."), { link: (c) => <a href="https://sivankovil.ch" target="_blank" rel="noopener noreferrer" className={A}>{c}</a> })}</li>
            <li>{rich(tr("<link>Krishna Tempel Zürich (ISKCON)</link>, Bergstrasse 54, 8032 Zurich."), { link: (c) => <a href="https://www.krishna.ch" target="_blank" rel="noopener noreferrer" className={A}>{c}</a> })}</li>
            <li>{rich(tr("<link>Hindu temple in the Haus der Religionen</link>, Europaplatz 1, 3008 Bern: easy to combine with a Bern day."), { link: (c) => <a href="https://haus-der-religionen.ch/hindus/" target="_blank" rel="noopener noreferrer" className={A}>{c}</a> })}</li>
            <li>{rich(tr("<link>Arulmigu Durga Amman Temple</link>, Bahnhofstrasse 19a, 6037 Root, near Lucerne."), { link: (c) => <a href="https://www.ammankovil.ch" target="_blank" rel="noopener noreferrer" className={A}>{c}</a> })}</li>
            <li>{rich(tr("<link>Gurdwara Sahib Switzerland</link>, Dennliweg 31A, 4900 Langenthal, between Bern and Zurich."), { link: (c) => <a href="https://gurdwarasahib.com" target="_blank" rel="noopener noreferrer" className={A}>{c}</a> })}</li>
          </ul>
          <p className="mt-3">{rich(tr("Full list with opening times: <link>temples and spiritual centres</link>."), { link: (c) => <Link href={tr.href("/community/spiritual")} className={A}>{c}</Link> })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Packing by season")}</h2>
          <table className="w-full text-sm">
            <thead><tr style={{ borderBottom: "2px solid var(--border)" }}>{["Season", "What to pack"].map((h) => <th key={h} className="text-left py-2 pr-3" style={{ color: "var(--text)" }}>{tr(h)}</th>)}</tr></thead>
            <tbody>{[
              ["Winter (Dec–Mar)", "Thermal innerwear, down jacket, woollen cap, gloves, waterproof shoes with good grip, lip balm and moisturiser."],
              ["Spring and autumn", "Layers: sweater plus a windproof and rainproof jacket, umbrella, closed shoes."],
              ["Summer (Jun–Sep)", "Light clothes for the valleys, but a warm jacket, cap and gloves for any summit above 3,000 m; sunglasses and sunscreen."],
              ["All year", "Regular medicines with prescription copies, a small first-aid kit, refillable water bottle, power bank, European plug adapter (type J sockets also take type C plugs)."],
            ].map(([s, t]) => <tr key={s} style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3 font-semibold" style={{ color: "var(--text)" }}>{tr(s)}</td><td className="py-2">{tr(t)}</td></tr>)}</tbody>
          </table>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Health and altitude")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-2 list-disc list-inside">
            <li>{tr("Above about 3,000 m the air is thinner. Walk slowly, avoid stairs where there is a lift, and drink water.")}</li>
            <li>{tr("Signs to go down: headache, dizziness, breathlessness at rest, chest pain. Staff at summit stations can help.")}</li>
            <li>{tr("Ask the family doctor in India before the trip if a parent has heart disease, lung disease or uncontrolled blood pressure.")}</li>
            <li>{tr("Sun at altitude and on snow is strong: sunglasses and sunscreen even in winter.")}</li>
            <li>{rich(tr("Emergency numbers: 144 ambulance, 112 general. See <link>emergency numbers and helplines</link>."), { link: (c) => <Link href={tr.href("/living/emergencies-helplines")} className={A}>{c}</Link> })}</li>
            <li>{rich(tr("Check the weather on <link>MeteoSwiss</link> the evening before and in the morning."), { link: (c) => <a href={METEO} target="_blank" rel="noopener noreferrer" className={A}>{c}</a> })}</li>
          </ul>
        </section>

        <p>{rich(tr("Visa, invitation letter and insurance for parents: <link>parents visiting Switzerland</link>."), { link: (c) => <Link href={tr.href("/living/parents-visiting")} className={A}>{c}</Link> })}</p>
      </div>

      <FaqSection faqs={PAGE_FAQS.map((f) => ({ ...f, q: tr(f.q), a: tr(f.a) }))} />
      <RelatedGuides paths={["/living/parents-visiting", "/travel/swiss-travel-passes", "/travel/day-trips", "/travel/winter-snow-trips", "/community/spiritual", "/living/seniors-wellbeing"]} />
    </div>
  );
}
