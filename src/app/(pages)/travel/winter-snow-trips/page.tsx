/*
 * Sources (checked 6 December 2026):
 * - SLF avalanche bulletin: issued daily at 17:00 in winter, update at 08:00 when danger level 3+ somewhere; five-level scale; White Risk app:
 *   https://www.slf.ch/en/avalanche-bulletin-and-snow-situation/ , https://www.slf.ch/en/services-and-products/white-risk-app/
 * - Preda–Bergün sledging run: about 6 km on the closed Albula Pass road, train back up: https://www.rhb.ch/en/excursions/sledging
 * - Big Pintenfritz: start at Faulhorn (2,680 m) reached on foot from First, down to Bussalp, bus back: https://www.jungfrau.ch/en-gb/sledging/big-pintenfritz/
 * - Rigi sledging: Rigi Kulm (1,797 m) – Klösterli (1,302 m); sledge rental next to Rigi Kulm station: https://www.rigi.ch/en/experience/activities/sledding
 *   and https://www.luzern.com/en/tour/toboggan-run-rigi-kulm-schwaendi-rigi-kloesterli
 * - Swiss Ski Schools / Swiss Snow League (Swiss Snow Kids Village from about age 3, Blue League for beginners):
 *   https://www.myswitzerland.com/en/planning/about-switzerland/organisation/swiss-ski-schools/
 * - Jungfraujoch 3,454 m, snow all year: https://www.jungfrau.ch/en-gb/jungfraujoch-top-of-europe/
 * - Titlis top station 3,020 m; Ice Flyer to the ski runs in winter: https://www.titlis.ch/en , https://titlis.ch/en/activities/ice-flyer
 * - Gornergrat 3,089 m, 365 days: https://www.zermatt.ch/en/Media/Attractions/Valley-station-Gornergrat
 * - Journey times: SBB timetable 2027 via transport.opendata.ch.
 */
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import { rich } from "@/lib/i18n/rich";

const SLF = "https://www.slf.ch/en/avalanche-bulletin-and-snow-situation/";
const WHITERISK = "https://www.slf.ch/en/services-and-products/white-risk-app/";
const RHB = "https://www.rhb.ch/en/excursions/sledging";
const PINTENFRITZ = "https://www.jungfrau.ch/en-gb/sledging/big-pintenfritz/";
const RIGI = "https://www.rigi.ch/en/experience/activities/sledding";
const SKISCHOOL = "https://www.myswitzerland.com/en/planning/about-switzerland/organisation/swiss-ski-schools/";
const JUNGFRAU = "https://www.jungfrau.ch/en-gb/jungfraujoch-top-of-europe/";
const TITLIS = "https://www.titlis.ch/en";
const GORNERGRAT = "https://www.zermatt.ch/en/Media/Attractions/Valley-station-Gornergrat";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Winter and First Snow Trips in Switzerland"),
    description: tr("First snow for Indian families in Switzerland: snow-sure summits by train, easy sledging runs, ski schools for kids, rental, clothing and avalanche safety."),
    alternates: await seoAlternates("/travel/winter-snow-trips"),
  };
}

const A = "text-sky-400 hover:underline";

const PAGE_FAQS: Faq[] = [
  { q: "Where can we see snow for sure, even in a mild winter?", a: "On the high summits: Jungfraujoch (3,454 m) has snow all year, and Titlis (3,020 m) and Gornergrat (3,089 m) are reachable by train or cable car all winter. In low-lying cities snow is rare and melts quickly." },
  { q: "Is sledging safe for children and seniors?", a: "Marked sledging runs are prepared and checked, but sledges can go fast. Children should wear a helmet, and seniors who are unsteady on their feet are better off enjoying the snow at the top station or on a short gentle slope." },
  { q: "Do we need to buy ski clothes for one trip?", a: "Not necessarily. Rent skis, boots, helmet and sledges at the resort. For clothes, waterproof trousers, a warm jacket, gloves, a cap and waterproof shoes are enough for sledging and snow play." },
  { q: "At what age can children start ski school?", a: "Swiss ski schools take children from about 3 years in the Swiss Snow Kids Village; each school sets its own minimum age. Book group lessons early for the Christmas and February school holidays." },
  { q: "How do I know if it is safe to go off the piste?", a: "Do not go off marked pistes or trails as a beginner. The SLF avalanche bulletin shows the danger level from 1 to 5 for every region and is published daily at 17:00 in winter." },
  { q: "Can we do a snow day trip without skiing?", a: "Yes. Ride a mountain railway to a summit, walk on prepared winter hiking trails, build a snowman and try sledging. Many resorts rent sledges near the station." },
  { q: "Which is the easiest first-snow trip from Zurich?", a: "Rigi: about 40 minutes to Arth-Goldau, then the cogwheel railway to Rigi Kulm, with sledge rental next to the station. From Lucerne, Titlis via Engelberg is the snow-sure option." },
  { q: "What about sunglasses and sunscreen in winter?", a: "Essential. Snow reflects sunlight, and the sun at altitude is strong; snow blindness and sunburn are common among first-time visitors." },
];

export default async function WinterSnowPage() {
  const tr = await getTr();
  const b = (c: React.ReactNode) => <strong style={{ color: "var(--text)" }}>{c}</strong>;
  const ext = (href: string) => (c: React.ReactNode) => <a href={href} target="_blank" rel="noopener noreferrer" className={A}>{c}</a>;
  return (
    <div>
      <PageHeader width="4xl"
        title={tr("Winter and First Snow Trips")}
        subtitle={tr("Snow play, sledging and first ski lessons for Indian families, all reachable by train.")}
        badge={tr("Travel Guide")}
        gradient="from-sky-400 to-indigo-600"
        heroImage="/images/heroes/travel-winter.webp"
        heroImageAlt={tr("Family playing in the snow in the Swiss Alps")}
        breadcrumbs={[{ label: tr("Travel & Excursions"), href: tr.href("/travel/day-trips") }, { label: tr("Winter and first snow trips") }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)" }}>
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("For a first experience of snow, take the train to a high summit such as Titlis, Gornergrat or Jungfraujoch, where snow is almost certain, or to Rigi for easy sledging close to Zurich and Lucerne. Rent equipment on the spot, dress in waterproof layers, stay on marked pistes and trails, and book a group ski lesson if the children want to learn.")}</p>

        <KeyFacts checked="2026-12-06" facts={[
          { text: "Jungfraujoch (3,454 m) has snow and ice all year.", source: JUNGFRAU },
          { text: "In winter the Titlis Ice Flyer chairlift takes skiers to the runs near the 3,020 m top station.", source: "https://titlis.ch/en/activities/ice-flyer" },
          { text: "The Gornergrat railway from Zermatt runs 365 days a year to 3,089 m.", source: GORNERGRAT },
          { text: "The Preda–Bergün sledging run is about 6 km on the closed Albula Pass road, and the train takes you back up.", source: RHB },
          { text: "On Rigi you can rent sledges next to the Rigi Kulm station (1,797 m).", source: RIGI },
          { text: "The SLF avalanche bulletin is published daily at 17:00 in winter and is free on slf.ch and in the White Risk app.", source: SLF },
        ]} />

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Snow-sure summits reachable by train")}</h2>
          <table className="w-full text-sm">
            <thead><tr style={{ borderBottom: "2px solid var(--border)" }}>{["Summit", "Altitude", "How to get there", "Good for"].map((h) => <th key={h} className="text-left py-2 pr-3" style={{ color: "var(--text)" }}>{tr(h)}</th>)}</tr></thead>
            <tbody>{[
              ["Titlis", "3,020 m", "Zurich–Engelberg 1 h 43 min, then cable cars", "Snow play, glacier views, skiing for confident beginners"],
              ["Gornergrat", "3,089 m", "Zurich–Zermatt about 3 h 12 min, then 33 min by train", "Matterhorn view, seniors (no walking needed)"],
              ["Jungfraujoch", "3,454 m", "Zurich–Interlaken Ost 1 h 57 min, then about 1 h 30", "Snow all year; most expensive"],
              ["Rigi", "1,797 m", "Zurich–Arth-Goldau 40 min, then cogwheel railway", "Sledging and winter walks; snow depends on the winter"],
            ].map(([m, a, h, g]) => <tr key={m} style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3 font-semibold" style={{ color: "var(--text)" }}>{m}</td><td className="py-2 pr-3">{tr(a)}</td><td className="py-2 pr-3">{tr(h)}</td><td className="py-2">{tr(g)}</td></tr>)}</tbody>
          </table>
          <p className="mt-3">{rich(tr("Sources: <t>titlis.ch</t>, <g>zermatt.ch</g>, <j>jungfrau.ch</j>, <r>rigi.ch</r>; train times from the SBB 2027 timetable."), { t: ext(TITLIS), g: ext(GORNERGRAT), j: ext(JUNGFRAU), r: ext(RIGI) })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Sledging runs for families")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-2 list-disc list-inside">
            <li>{rich(tr("<b>Rigi (Lucerne region):</b> runs from Rigi Kulm down towards Rigi Klösterli, with trains back up; sledge rental next to the Rigi Kulm station. <link>rigi.ch</link>"), { b, link: ext(RIGI) })}</li>
            <li>{rich(tr("<b>Preda–Bergün (Graubünden):</b> about 6 km on the closed Albula Pass road; the Rhaetian Railway takes you back to Preda. <link>rhb.ch</link>"), { b, link: ext(RHB) })}</li>
            <li>{rich(tr("<b>Big Pintenfritz (Grindelwald):</b> a long run from the Faulhorn (2,680 m) down to Bussalp. The start is reached on foot from First, so it suits fit teenagers and adults, not small children or seniors. <link>jungfrau.ch</link>"), { b, link: ext(PINTENFRITZ) })}</li>
          </ul>
          <p className="mt-3">{tr("Runs open only when there is enough snow. Check the operator's snow report on the morning of your trip.")}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Ski schools and first lessons")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-2 list-disc list-inside">
            <li>{rich(tr("Most resorts have a <link>Swiss Ski School</link>. Children follow the Swiss Snow League: the youngest start in the Swiss Snow Kids Village from about age 3, beginners in the Blue League."), { link: ext(SKISCHOOL) })}</li>
            <li>{tr("Group lessons usually run for several half-days in a row; one-off private lessons suit adults who only want to try.")}</li>
            <li>{tr("Book early for the Christmas and February school holidays, when classes fill up.")}</li>
            <li>{tr("Rental shops at the station or valley base rent skis, boots, helmets and sledges by the day; bring your own gloves and socks.")}</li>
            <li>{tr("Prices differ by resort and season, so compare on the ski school's and resort's own website.")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Clothing checklist")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-2 list-disc list-inside">
            <li>{tr("Thermal innerwear (top and bottom).")}</li>
            <li>{tr("Fleece or wool sweater as the middle layer.")}</li>
            <li>{tr("Waterproof jacket and waterproof trousers (jeans get wet and cold quickly).")}</li>
            <li>{tr("Waterproof gloves, woollen cap or helmet, neck warmer.")}</li>
            <li>{tr("Warm socks and waterproof boots with grip.")}</li>
            <li>{tr("Sunglasses or goggles, sunscreen and lip balm.")}</li>
            <li>{tr("A thermos of hot tea and snacks; mountain restaurants are expensive.")}</li>
          </ul>
          <p className="mt-3">{tr("Swiss sports shops and supermarkets sell affordable winter clothing, and many shops rent ski clothing too.")}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Safety in the snow")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-2 list-disc list-inside">
            <li>{tr("Stay on marked pistes, sledging runs and winter hiking trails. Closed means closed.")}</li>
            <li>{rich(tr("Check the <link>SLF avalanche bulletin</link> (danger levels 1 to 5) before any trip off the main routes; the free <wr>White Risk app</wr> shows it on your phone."), { link: ext(SLF), wr: ext(WHITERISK) })}</li>
            <li>{tr("Helmets for all children on skis and sledges.")}</li>
            <li>{tr("Short days: in December and January it gets dark before 17:00. Plan to be back down well before.")}</li>
            <li>{tr("Watch for cold fingers and toes in children and seniors; go inside to warm up regularly.")}</li>
            <li>{rich(tr("Emergencies: 144 ambulance, 112 general, 1414 Rega air rescue. See <link>emergency numbers</link>."), { link: (c) => <Link href={tr.href("/living/emergencies-helplines")} className={A}>{c}</Link> })}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Saving money on a snow day")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-2 list-disc list-inside">
            <li>{rich(tr("Residents: a Saver Day Pass booked early plus the Half Fare Travelcard is the cheapest way to get to the mountains. See <link>Swiss travel passes</link>."), { link: (c) => <Link href={tr.href("/travel/swiss-travel-passes")} className={A}>{c}</Link> })}</li>
            <li>{rich(tr("<b>Snow without skiing</b> costs only the mountain ticket and a sledge rental."), { b })}</li>
            <li>{tr("Go on weekdays outside school holidays: fewer queues and more space on the slopes.")}</li>
            <li>{tr("Pack lunch: theplas, sandwiches and a flask of chai travel well.")}</li>
          </ul>
        </section>

        <p>{rich(tr("Planning a winter visit for parents? See <link>itineraries for visiting family</link> and <dt>day trips</dt>."), { link: (c) => <Link href={tr.href("/travel/itineraries-for-visiting-family")} className={A}>{c}</Link>, dt: (c) => <Link href={tr.href("/travel/day-trips")} className={A}>{c}</Link> })}</p>
      </div>

      <FaqSection faqs={PAGE_FAQS.map((f) => ({ ...f, q: tr(f.q), a: tr(f.a) }))} />
      <RelatedGuides paths={["/travel/day-trips", "/travel/swiss-travel-passes", "/travel/itineraries-for-visiting-family", "/living/emergencies-helplines"]} />
    </div>
  );
}
