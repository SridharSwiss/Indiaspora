import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import KeyFacts from "@/components/guide/KeyFacts";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import PanchangApp from "@/components/panchang/PanchangApp";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import { rich } from "@/lib/i18n/rich";
import { todayIso } from "@/lib/panchang/engine";
import { DEFAULT_PLACE } from "@/lib/panchang/names";

import type { Tab } from "@/components/panchang/shared";

/** Sections of the panchang, each with its own address: /panchang, /panchang/muhurta, … */
export const SECTION_TAB: Record<string, Tab> = { muhurta: "muhurta", month: "month", festivals: "festivals", planets: "sky", kundali: "kundali", stotras: "library" };

export async function panchangMetadata(tab: Tab): Promise<Metadata> {
  const tr = await getTr();
  const t: Record<Tab, [string, string, string]> = {
    today: [tr("Panchang for Switzerland: tithi, nakshatra, muhurta and festivals for your city"), tr("Daily Hindu panchang calculated for Zurich, Geneva, Basel, Bern and any place: tithi, nakshatra, Rahu Kalam, Choghadiya, festival and Ekadashi dates, planets, eclipses, plus stotras in ten scripts."), "/panchang"],
    muhurta: [tr("Choghadiya, Hora, Lagna and Rahu Kalam today in Switzerland"), tr("Today's Choghadiya, planetary hours, rising signs, Bhadra, Panchaka and your Tarabalam, calculated for Zurich, Geneva, Basel, Bern or your own location."), "/panchang/muhurta"],
    month: [tr("Hindu month calendar for Switzerland: tithi and nakshatra for every day"), tr("A month view with the tithi, nakshatra, Moon phase, Ekadashi and festivals of every day, calculated for your Swiss city."), "/panchang/month"],
    festivals: [tr("Hindu festival, Ekadashi and vrat dates calculated for Switzerland"), tr("Festivals, Ekadashi, Purnima, Amavasya, Pradosh, Sankashti and Sankranti dates for any year, calculated for your city and compared with India."), "/panchang/festivals"],
    sky: [tr("Planet positions, transits, retrograde periods and eclipses"), tr("Sidereal positions of the nine grahas, the year's sign changes and retrograde periods, and the next solar and lunar eclipses with visibility from Switzerland."), "/panchang/planets"],
    kundali: [tr("Free Kundali: birth chart, rising sign and Vimshottari dasha"), tr("Enter a date, time and place of birth to get the rashi chart, Lagna, graha positions and dasha periods, calculated privately on your own device."), "/panchang/kundali"],
    library: [tr("Stotras, aartis, chalisas and mantras in ten Indian scripts"), tr("104 devotional texts, including Hanuman Chalisa, Vishnu Sahasranama and Lalita Sahasranama, readable in Devanagari, Telugu, Tamil, Kannada, Malayalam, Bengali, Gujarati, Gurmukhi, Odia or Latin letters."), "/panchang/stotras"],
  };
  const [title, description, path] = t[tab];
  return {
    title, description, alternates: await seoAlternates(path),
    keywords: ["Panchang Switzerland", "Panchang Zurich", "today tithi Zurich", "Rahu Kalam Zurich", "Ekadashi 2027 Switzerland", "Choghadiya Zurich", "Hindu calendar Switzerland", "Kundali", "Hanuman Chalisa Telugu", "stotras"],
    openGraph: { images: ["/opengraph-image.jpg"], title, description },
  };
}

const ASTRONOMY_ENGINE = "https://github.com/cosinekitty/astronomy";
const SANSCRIPT = "https://github.com/indic-transliteration/sanscript.js";
const TEXTS = "https://www.npmjs.com/package/hindu-devotional-texts";

const faqs: Faq[] = [
  { q: "Why is the panchang for Zurich different from the one for India?", a: "A panchang day runs from local sunrise to the next sunrise, and Switzerland is 3.5 to 4.5 hours behind India. The tithi or nakshatra running at sunrise in Zurich can therefore differ from the one at sunrise in Delhi, and Rahu Kalam always depends on your own sunrise and sunset." },
  { q: "Why can a festival date here differ from my family's calendar?", a: "A festival is kept on the day its tithi is running at a prescribed time, such as sunrise, midday, dusk or midnight. Calculated for Switzerland this can be a day earlier than in India. Many temples and associations in Switzerland follow the date used in India, so check with your temple.", links: [{ label: "Temples and spiritual centres", href: "/community/spiritual" }] },
  { q: "How accurate are the times?", a: "Positions of the Sun and Moon come from the open-source Astronomy Engine library, which is accurate to about one arcminute. An error of that size moves the end of a tithi by about two minutes at most." },
  { q: "Which ayanamsa and which sunrise does this panchang use?", a: "It uses the Lahiri (Chitrapaksha) ayanamsa, the official one of the Indian national calendar, and the moment the upper edge of the Sun appears on the horizon, with standard atmospheric refraction." },
  { q: "What is the difference between Amanta and Purnimanta months?", a: "In the Amanta system, used in South and West India, a lunar month ends at the new moon. In the Purnimanta system, used in North India, it ends at the full moon. The bright fortnight has the same month name in both; the dark fortnight is named one month ahead in Purnimanta." },
  { q: "Can I read a stotra in my own script?", a: "Yes. Every text is stored once in Devanagari and can be shown in Telugu, Tamil, Kannada, Malayalam, Bengali, Gujarati, Gurmukhi, Odia or Latin letters. Choose the script at the top of the page or inside the reader." },
  { q: "Does this page offer horoscopes or kundali matching?", a: "No. The Kundali section calculates a birth chart, the rising sign and the dasha periods, but this page makes no predictions, gives no compatibility score and does not pick wedding dates." },
];

export async function PanchangBody({ tab }: { tab: Tab }) {
  const tr = await getTr();
  const initialDate = todayIso(DEFAULT_PLACE.tz);
  const link = (url: string) => (c: React.ReactNode) => <a href={url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)", fontWeight: 700 }}>{c}</a>;
  return (
    <div>
      <PageHeader
        title={tr("Panchang for Switzerland")}
        subtitle={tr("The Hindu almanac, calculated for where you actually live: your sunrise, your tithi, your Rahu Kalam.")}
        badge={tr("Calculated for your city")}
        breadcrumbs={[{ label: tr("Community"), href: tr.href("/community") }, { label: tr("Temples & Spiritual"), href: tr.href("/community/spiritual") }, { label: tr("Panchang") }]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        <p style={{ color: "var(--text-2)", lineHeight: 1.7, maxWidth: "75ch" }}>
          {tr("Most panchang websites default to a city in India. This one starts in Zurich and works for any Swiss or Indian city, or your exact location. Pick a place and a date, then move between the day, muhurta, month, festivals, planets and the text library.")}
        </p>

        <PanchangApp initialDate={initialDate} initialTab={tab} />

        <nav aria-label={tr("Panchang sections")}>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Everything in this panchang")}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {([
              ["/panchang", tr("Daily panchang"), tr("Tithi, nakshatra, yoga, karana, sunrise, Rahu Kalam and the sky dial.")],
              ["/panchang/muhurta", tr("Choghadiya & Muhurta"), tr("Choghadiya, Hora, Lagna, Bhadra, Panchaka, Tarabalam and Chandrabalam.")],
              ["/panchang/month", tr("Month calendar"), tr("Tithi, nakshatra and Moon phase for every day of the month.")],
              ["/panchang/festivals", tr("Festival, Ekadashi & vrat dates"), tr("Festivals, Ekadashi, Purnima, Amavasya, Pradosh, Sankashti and Sankranti for any year.")],
              ["/panchang/planets", tr("Planets & eclipses"), tr("Graha positions, sign changes, retrograde periods and the next eclipses.")],
              ["/panchang/kundali", tr("Kundali (birth chart)"), tr("Rashi chart, Lagna, graha positions and Vimshottari dasha.")],
              ["/panchang/stotras", tr("Stotras, aartis & chalisas"), tr("104 devotional texts in ten scripts.")],
            ] as const).map(([h, label, desc]) => (
              <li key={h}>
                <Link href={tr.href(h)} className="block rounded-2xl p-4 card-hover" style={{ background: "var(--surface)", border: "1px solid var(--border-2)" }}>
                  <span className="block font-bold" style={{ color: "var(--in)" }}>{label} →</span>
                  <span className="block text-sm mt-1" style={{ color: "var(--text-2)" }}>{desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <section className="space-y-3" style={{ color: "var(--text-2)", lineHeight: 1.7, maxWidth: "75ch" }}>
          <h2 className="text-2xl font-bold" style={{ color: "var(--text)" }}>{tr("How this panchang is calculated")}</h2>
          <p>{rich(tr("All values are computed in your browser with <link>Astronomy Engine</link>, an open-source astronomy library. Nothing is copied from another panchang website."), { link: link(ASTRONOMY_ENGINE) })}</p>
          <p>{tr("The tithi is the angle between the Moon and the Sun divided into 30 parts of 12 degrees. The nakshatra is the Moon's sidereal position divided into 27 parts. The yoga uses the sum of the Sun's and Moon's positions, and a karana is half a tithi.")}</p>
          <p>{rich(tr("Stotras, aartis, chalisas and mantras come from the open-source collection <texts>hindu-devotional-texts</texts>; other scripts are produced with <tool>Sanscript</tool>. Festival dates of the Government of India are on our <cal>festival calendar</cal>."), {
            texts: link(TEXTS), tool: link(SANSCRIPT),
            cal: (c) => <Link href={tr.href("/culture/festival-calendar")} style={{ color: "var(--in)", fontWeight: 700 }}>{c}</Link>,
          })}</p>
          <p className="text-sm">{tr("This page is a calendar and reading aid. For the timing of a wedding, a housewarming or another ceremony, please ask your priest or temple.")}</p>
        </section>

        <KeyFacts checked="2026-12-08" title="Method in brief" facts={[
          { text: "Sun and Moon positions come from Astronomy Engine, an open-source library accurate to about one arcminute.", source: ASTRONOMY_ENGINE, sourceLabel: "github.com/cosinekitty/astronomy" },
          { text: "Sidereal positions use the Lahiri (Chitrapaksha) ayanamsa, about 24° 14′ in December 2026." },
          { text: "The day runs from local sunrise to the next sunrise; Rahu Kalam, Yamaganda and Gulika are each one eighth of the daylight." },
          { text: "The text library holds 104 aartis, chalisas, stotras, mantras, name lists, Vedic suktas and daily prayers from an MIT-licensed open-source collection.", source: TEXTS, sourceLabel: "npmjs.com" },
        ]} />
      </div>

      <FaqSection faqs={faqs} />
    </div>
  );
}
