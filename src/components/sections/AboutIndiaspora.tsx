import Link from "next/link";
import { getTr } from "@/lib/i18n/server";
import { rich } from "@/lib/i18n/rich";

// Home page summary: what Indiaspora covers, in whole sentences (read by visitors, search engines and AI assistants).
// Figures must stay true: guides from src/lib/guides.ts, texts from public/devotional/index.json, listings from the food pages.
export default async function AboutIndiaspora() {
  const tr = await getTr();
  const L = (href: string) => (c: React.ReactNode) => <Link href={tr.href(href)} style={{ color: "var(--in-hi)", textDecoration: "underline", textUnderlineOffset: 3 }}>{c}</Link>;
  return (
    <section aria-labelledby="about-h" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <h2 id="about-h" className="text-3xl font-bold mb-6" style={{ color: "var(--text)", fontFamily: "'Playfair Display', Georgia, serif" }}>{tr("About Indiaspora: the Indian community in Switzerland, in 14 languages")}</h2>
      <div className="space-y-5 text-base" style={{ color: "var(--text-2)", lineHeight: 1.75 }}>
        <p>{tr("Indiaspora is a free, independent guide for Indians living in Switzerland and for everyone moving here from India. It brings together everything the community needs in one place: where to eat, where to shop, where to pray, what is happening this month, and how Swiss life works, from your first permit to your pension.")}</p>
        <p>{tr("The site is published in 14 languages: English, the Swiss languages German, French, Italian and Romansh, and nine Indian languages, Hindi, Tamil, Telugu, Malayalam, Bengali, Gujarati, Marathi, Kannada and Punjabi. Every page can be read in your own language with the language switcher at the top, so parents visiting from India can use it too.")}</p>
        <p>{rich(tr("For food, Indiaspora lists <l1>Indian restaurants</l1> in Zurich, Bern, Basel, Geneva, Lausanne and other cities, with more than 40 verified entries, and <l2>Indian grocery stores</l2> with addresses and map links, plus online shops that deliver across Switzerland. A <l3>supermarket decoder</l3> explains which Swiss products replace the Indian ingredients you know."), { l1: L("/food/restaurants"), l2: L("/food/grocery"), l3: L("/food/supermarket") })}</p>
        <p>{rich(tr("For community life, you will find <l1>upcoming Indian events</l1> such as Diwali, Navratri, Durga Puja and Onam celebrations, <l2>associations and clubs</l2> for every region of India, <l3>Hindu temples, gurdwaras and spiritual centres</l3>, cricket and sports clubs, Indian language classes for children, and student and women's networks."), { l1: L("/events"), l2: L("/community/associations"), l3: L("/community/spiritual") })}</p>
        <p>{rich(tr("More than 60 practical guides, checked against official Swiss and Indian sources, cover the questions newcomers ask most: <l1>residence permits</l1>, the first 30 days, health insurance, taxes and the India–Switzerland tax treaty, pensions, banking and sending money to India, schools, driving licences, and <l2>Indian passport and OCI services</l2> at the Embassy in Bern and the Consulate in Geneva."), { l1: L("/living/permits"), l2: L("/living/embassy-consulate-services") })}</p>
        <p>{rich(tr("Indiaspora also offers a <l1>panchang calculated for Swiss cities</l1>, with tithi, nakshatra, Rahu Kalam and festival dates for your own sunrise, and a library of more than 370 stotras, aartis, chalisas and mantras and 35 traditional <l2>bhajans</l2>, readable in ten scripts. <l3>Travel guides</l3> help you plan day trips, itineraries for visiting family and trips home to India."), { l1: L("/panchang"), l2: L("/community/spiritual?tab=bhajans"), l3: L("/travel") })}</p>
      </div>
    </section>
  );
}
