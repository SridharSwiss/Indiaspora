/*
 * Sources (checked 6 December 2026):
 * - Swiss Travel Pass 2026 prices (2nd class adult: 3 days CHF 254, 4 days CHF 309, 8 days CHF 439; 1st class 405 / 492 / 697;
 *   Flex 3 days CHF 289, Flex 4 days CHF 349, 2nd class), SBB price table valid until 31 Dec 2026:
 *   https://www.sbb.ch/en/tickets-offers/tickets/guests-abroad/swiss-travel-pass.html
 * - Swiss Travel Pass includes Rigi, Stanserhorn and Stoos; up to 50% on many other mountain railways; only for residents outside CH/FL:
 *   https://www.myswitzerland.com/en/planning/transport-accommodation/tickets-public-transport/swiss-travel-pass
 * - Swiss Family Card (free, children 6 to 16th birthday free with a paying parent):
 *   https://www.myswitzerland.com/en/planning/transport-accommodation/tickets-public-transport/swiss-family-card/
 * - Swiss Half Fare Card for visitors CHF 150, 1 month, Swiss Family Card included: https://www.sbb.ch/en/offers/swiss-half-fare-card
 * - Half Fare Travelcard: first purchase CHF 190 (adult 25+, price until 12 Dec 2026), CHF 120 for 16–24; prices change 13 Dec 2026:
 *   https://www.sbb.ch/en/tickets-offers/travelcards/half-fare-travelcard.html
 * - Saver Day Pass from CHF 29 (with Half Fare) / CHF 52 (without), 2nd class, 1 day–6 months ahead, quotas:
 *   https://www.sbb.ch/en/tickets-offers/tickets/day-passes/saver-day-pass
 * - Day Pass for Half Fare: CHF 78 2nd class, CHF 81 from 13 Dec 2026: https://www.sbb.ch/en/tickets-offers/tickets/day-passes/day-pass-for-the-half-fare-travelcard.html
 * - Junior travelcard CHF 30 per child per year (with a parent); Children's Co-Travelcard CHF 30 (named companion):
 *   https://www.sbb.ch/en/tickets-offers/travelcards/travelcards-children/junior-travelcard.html
 *   https://www.sbb.ch/en/travelcards-and-tickets/railpasses/children-co-travelcard.html
 * - Jungfraujoch return "from CHF 129.60", seat reservation CHF 10: https://www.jungfrau.ch/en-gb/jungfraujoch-top-of-europe/
 */
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import KeyFacts from "@/components/guide/KeyFacts";
import HowToSchema from "@/components/guide/HowToSchema";
import RelatedGuides from "@/components/guide/RelatedGuides";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import { rich } from "@/lib/i18n/rich";

const STP = "https://www.sbb.ch/en/tickets-offers/tickets/guests-abroad/swiss-travel-pass.html";
const STP_MS = "https://www.myswitzerland.com/en/planning/transport-accommodation/tickets-public-transport/swiss-travel-pass";
const FAMILY = "https://www.myswitzerland.com/en/planning/transport-accommodation/tickets-public-transport/swiss-family-card/";
const SHFC = "https://www.sbb.ch/en/offers/swiss-half-fare-card";
const HALBTAX = "https://www.sbb.ch/en/tickets-offers/travelcards/half-fare-travelcard.html";
const SAVER = "https://www.sbb.ch/en/tickets-offers/tickets/day-passes/saver-day-pass";
const HF_DAY = "https://www.sbb.ch/en/tickets-offers/tickets/day-passes/day-pass-for-the-half-fare-travelcard.html";
const JUNIOR = "https://www.sbb.ch/en/tickets-offers/travelcards/travelcards-children/junior-travelcard.html";
const COTRAVEL = "https://www.sbb.ch/en/travelcards-and-tickets/railpasses/children-co-travelcard.html";
const GA = "https://www.sbb.ch/en/tickets-offers/travelcards/ga-travelcard.html";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Swiss Travel Passes and Tickets Compared"),
    description: tr("Which Swiss train ticket to buy: Half Fare, GA and Saver Day Pass for residents, Swiss Travel Pass and Half Fare Card for family visiting from India."),
    alternates: await seoAlternates("/travel/swiss-travel-passes"),
  };
}

const A = "text-sky-400 hover:underline";

const STEPS = [
  { name: "Check where the traveller lives", text: "Residents of Switzerland buy SBB travelcards (Half Fare, GA). Swiss Travel System passes are only for people who live outside Switzerland and Liechtenstein." },
  { name: "List the trips day by day", text: "Write down each planned journey and mountain excursion, and look up the normal fare in the SBB app." },
  { name: "Add up the cost three ways", text: "Compare full fares, Half Fare Card plus half-price tickets, and a Swiss Travel Pass for the number of travel days." },
  { name: "Add mountain tickets", text: "Rigi, Stanserhorn and Stoos are included in the Swiss Travel Pass; most other mountains are discounted, not free. Check the operator's website." },
  { name: "Buy and carry it digitally", text: "Buy on sbb.ch or in the SBB Mobile app and carry the ticket on the phone together with the passport." },
];

const PAGE_FAQS: Faq[] = [
  { q: "Can my parents use my Half Fare Travelcard?", a: "No. Travelcards are personal. Visitors can buy the Swiss Half Fare Card (CHF 150, one month) or a Swiss Travel Pass." },
  { q: "Is the Swiss Travel Pass worth it for parents visiting for 8 days?", a: "It is worth it if they travel on most days and take long trips, such as Zurich–Interlaken–Zermatt. If they travel only 2 or 3 days, a Swiss Half Fare Card with half-price tickets is usually cheaper. Add up your own plan." },
  { q: "Can I, as a resident, buy a Swiss Travel Pass?", a: "No. Swiss Travel System passes are only sold to people who live outside Switzerland or Liechtenstein. Residents use the Half Fare Travelcard, Saver Day Passes or a GA." },
  { q: "Is Jungfraujoch free with the Swiss Travel Pass?", a: "No. The pass covers travel to Interlaken and gives a discount on the Jungfrau railways, but the summit ticket costs extra. Check the current offer on jungfrau.ch." },
  { q: "Do children travel free?", a: "Children under 6 travel free. Children aged 6 to 15 travel free with a parent holding a Swiss Travel Pass or Swiss Half Fare Card when you get the free Swiss Family Card. Resident families use the Junior travelcard (CHF 30 per child per year)." },
  { q: "Can grandparents living in Switzerland take the grandchildren for free?", a: "With a Children's Co-Travelcard (CHF 30 per year), a named adult such as a grandparent can take a child aged 6 to 15 free when the adult has a valid ticket." },
  { q: "What is the Saver Day Pass?", a: "A day of unlimited travel on most trains, buses and boats in Switzerland, sold in advance with quotas. In 2nd class it starts at CHF 29 with a Half Fare Travelcard and CHF 52 without." },
  { q: "Should I choose 1st or 2nd class?", a: "2nd class is comfortable and clean. 1st class is quieter on busy routes and can help seniors find a seat, but costs about 60% more." },
  { q: "Are prices changing?", a: "Yes. Public transport prices in Switzerland change with the new timetable on 13 December 2026. Always check sbb.ch before buying." },
];

export default async function SwissTravelPassesPage() {
  const tr = await getTr();
  const b = (c: React.ReactNode) => <strong style={{ color: "var(--text)" }}>{c}</strong>;
  const th = (cols: string[]) => <thead><tr style={{ borderBottom: "2px solid var(--border)" }}>{cols.map((h) => <th key={h} className="text-left py-2 pr-3" style={{ color: "var(--text)" }}>{tr(h)}</th>)}</tr></thead>;
  const row = (cells: string[], i: number) => <tr key={i} style={{ borderBottom: "1px solid var(--border)" }}>{cells.map((c, j) => <td key={j} className={`py-2 pr-3 ${j === 0 ? "font-semibold" : ""}`} style={j === 0 ? { color: "var(--text)" } : undefined}>{tr(c)}</td>)}</tr>;
  return (
    <div>
      <HowToSchema name="How to choose a Swiss train pass" steps={STEPS} />
      <PageHeader width="4xl"
        title={tr("Swiss Travel Passes and Tickets")}
        subtitle={tr("Which ticket to buy if you live here, and which pass your family should buy when they visit from India.")}
        badge={tr("Travel Guide")}
        gradient="from-sky-500 to-blue-600"
        heroImage="/images/heroes/travel-passes.webp"
        heroImageAlt={tr("Swiss train passing through the mountains")}
        breadcrumbs={[{ label: tr("Travel & Excursions"), href: tr.href("/travel/day-trips") }, { label: tr("Swiss travel passes") }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)" }}>
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("If you live in Switzerland, the Half Fare Travelcard plus early-booked Saver Day Passes is the best deal for most families; the GA only pays off if you commute a lot. Parents and relatives visiting from India cannot use resident travelcards: they choose between the Swiss Travel Pass (unlimited travel) and the Swiss Half Fare Card (half price for a month).")}</p>

        <KeyFacts checked="2026-12-06" facts={[
          { text: "<b>Swiss Travel Pass</b> 2nd class (2026): 3 days CHF 254, 4 days CHF 309, 8 days CHF 439.", source: STP },
          { text: "The Swiss Travel Pass includes the Rigi, Stanserhorn and Stoos excursions and gives up to 50% off many other mountain railways.", source: STP_MS },
          { text: "The <b>Swiss Half Fare Card</b> for visitors costs CHF 150 and is valid for one month.", source: SHFC },
          { text: "With the free Swiss Family Card, children aged 6 to 15 travel free with a parent who holds a Swiss Travel Pass or Swiss Half Fare Card.", source: FAMILY },
          { text: "Residents: the adult <b>Half Fare Travelcard</b> costs CHF 190 for the first year (price until 12 December 2026).", source: HALBTAX },
          { text: "A 2nd-class <b>Saver Day Pass</b> starts at CHF 29 with a Half Fare Travelcard, CHF 52 without; limited quotas.", source: SAVER },
          { text: "The <b>Junior travelcard</b> costs CHF 30 per child per year; the child travels free with a parent.", source: JUNIOR },
        ]} />

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("For residents of Switzerland")}</h2>
          <table className="w-full text-sm">
            {th(["Ticket", "Price", "Best for"])}
            <tbody>{[
              ["Half Fare Travelcard", "CHF 190 first year (adult 25+); CHF 120 age 16–24", "Almost everyone who takes the train a few times a year"],
              ["Saver Day Pass", "From CHF 29 (with Half Fare) or CHF 52, 2nd class", "Day trips booked weeks ahead"],
              ["Day Pass for Half Fare holders", "CHF 78 (2nd class); CHF 81 from 13 Dec 2026", "Last-minute day trips when Saver Day Passes are sold out"],
              ["Supersaver tickets", "Varies by train and date", "Fixed trains at off-peak times; no refunds"],
              ["GA Travelcard", "Several thousand francs a year; see sbb.ch", "Daily commuters and frequent travellers"],
              ["Junior travelcard", "CHF 30 per child per year", "Children 6–15 travelling with a parent"],
              ["Children's Co-Travelcard", "CHF 30 per child per year", "Children 6–15 travelling with a named adult, e.g. a grandparent"],
            ].map(row)}</tbody>
          </table>
          <p className="mt-3">{rich(tr("Sources: <hf>Half Fare</hf>, <sd>Saver Day Pass</sd>, <dp>Day Pass for Half Fare</dp>, <ga>GA</ga>, <co>Children's Co-Travelcard</co>. Prices change on 13 December 2026."), {
            hf: (c) => <a href={HALBTAX} target="_blank" rel="noopener noreferrer" className={A}>{c}</a>,
            sd: (c) => <a href={SAVER} target="_blank" rel="noopener noreferrer" className={A}>{c}</a>,
            dp: (c) => <a href={HF_DAY} target="_blank" rel="noopener noreferrer" className={A}>{c}</a>,
            ga: (c) => <a href={GA} target="_blank" rel="noopener noreferrer" className={A}>{c}</a>,
            co: (c) => <a href={COTRAVEL} target="_blank" rel="noopener noreferrer" className={A}>{c}</a>,
          })}</p>
          <p className="mt-3">{rich(tr("More on commuting, city zones and the GA: <link>public transport guide</link>."), { link: (c) => <Link href={tr.href("/living/transport")} className={A}>{c}</Link> })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("For family visiting from India")}</h2>
          <table className="w-full text-sm">
            {th(["Pass", "2nd class", "1st class", "What it gives"])}
            <tbody>{[
              ["Swiss Travel Pass, 3 days", "CHF 254", "CHF 405", "Unlimited train, bus and boat travel; Rigi, Stanserhorn, Stoos included"],
              ["Swiss Travel Pass, 4 days", "CHF 309", "CHF 492", "Same, 4 consecutive days"],
              ["Swiss Travel Pass, 8 days", "CHF 439", "CHF 697", "Same, 8 consecutive days"],
              ["Swiss Travel Pass Flex, 3 days in 1 month", "CHF 289", "—", "3 travel days of your choice within a month"],
              ["Swiss Travel Pass Flex, 4 days in 1 month", "CHF 349", "—", "4 travel days of your choice within a month"],
              ["Swiss Half Fare Card", "CHF 150", "CHF 150", "Half price on most trains, buses, boats and many mountain railways for 1 month"],
              ["Swiss Family Card", "Free", "Free", "Children 6–15 free with a paying parent"],
            ].map(row)}</tbody>
          </table>
          <p className="mt-3">{rich(tr("2026 prices from <stp>SBB</stp> and <ms>Switzerland Tourism</ms>; youth passes (under 25) are cheaper. Prices for 2027 may differ."), {
            stp: (c) => <a href={STP} target="_blank" rel="noopener noreferrer" className={A}>{c}</a>,
            ms: (c) => <a href={STP_MS} target="_blank" rel="noopener noreferrer" className={A}>{c}</a>,
          })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("How to decide")}</h2>
          <ol className="glass rounded-2xl p-6 space-y-2 list-decimal list-inside">
            {STEPS.map((s) => <li key={s.name}><strong style={{ color: "var(--text)" }}>{tr(s.name)}:</strong> {tr(s.text)}</li>)}
          </ol>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Worked example: parents visiting for 8 days")}</h2>
          <p className="mb-3">{tr("Parents staying with you in Zurich for 3 weeks want 8 days of sightseeing: Lucerne and Rigi, Interlaken and the Jungfrau region, Zermatt, Montreux, and a few lazy days in between.")}</p>
          <ul className="glass rounded-2xl p-6 space-y-2 list-disc list-inside">
            <li>{rich(tr("<b>Option 1: two Swiss Travel Passes for 8 days</b> = 2 × CHF 439 = CHF 878 in 2nd class. Every train, bus and boat is covered, Rigi is free, and many other mountains are discounted."), { b })}</li>
            <li>{rich(tr("<b>Option 2: two Flex passes for 4 days</b> = 2 × CHF 349 = CHF 698. Good if the long trips are on 4 days and the other days are spent at home or in the city."), { b })}</li>
            <li>{rich(tr("<b>Option 3: two Swiss Half Fare Cards</b> = 2 × CHF 150 = CHF 300, then half-price tickets. Best if they travel on only 3 or 4 days or mainly to nearby places."), { b })}</li>
          </ul>
          <p className="mt-3">{tr("Tip: price your actual trips at half fare in the SBB app. If the half-price tickets plus CHF 150 per person come to less than the pass, take the Half Fare Card.")}</p>
          <p className="mt-3">{rich(tr("Ready-made plans for 3 to 10 days: <link>itineraries for visiting family</link>."), { link: (c) => <Link href={tr.href("/travel/itineraries-for-visiting-family")} className={A}>{c}</Link> })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Mountain tickets are extra")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-2 list-disc list-inside">
            <li>{tr("Included in the Swiss Travel Pass: Rigi, Stanserhorn and Stoos.")}</li>
            <li>{tr("Discounted, not free: most other mountain railways and cable cars, including Jungfraujoch, Titlis, Pilatus and Gornergrat. The discount differs by mountain.")}</li>
            <li>{rich(tr("Jungfraujoch: return tickets are shown <link>from CHF 129.60</link> depending on date and travel card, plus CHF 10 for a guaranteed seat on good-weather days."), { link: (c) => <a href="https://www.jungfrau.ch/en-gb/jungfraujoch-top-of-europe/" target="_blank" rel="noopener noreferrer" className={A}>{c}</a> })}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Checklist before buying")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-2 list-disc list-inside">
            <li>{tr("Passport number of each visitor (passes are personal).")}</li>
            <li>{tr("Exact first day of travel; consecutive passes start on that day.")}</li>
            <li>{tr("Children's ages, to add the free Swiss Family Card.")}</li>
            <li>{tr("SBB Mobile app installed on the phone that will carry the tickets.")}</li>
          </ul>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS.map((f) => ({ ...f, q: tr(f.q), a: tr(f.a) }))} />
      <RelatedGuides paths={["/travel/day-trips", "/travel/itineraries-for-visiting-family", "/travel/winter-snow-trips", "/living/transport", "/living/parents-visiting"]} />
    </div>
  );
}
