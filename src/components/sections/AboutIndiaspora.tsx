import Link from "next/link";
import { getTr } from "@/lib/i18n/server";
import { rich } from "@/lib/i18n/rich";
import { LOCALES, LOCALE_INFO } from "@/lib/i18n/config";

// Home page summary: what Indiaspora covers, in whole sentences (read by visitors, search engines and AI assistants).
// Figures must stay true: guides from src/lib/guides.ts, texts from public/devotional/index.json, listings from the food pages.
export default async function AboutIndiaspora() {
  const tr = await getTr();
  const L = (href: string) => (c: React.ReactNode) => <Link href={tr.href(href)} style={{ color: "var(--in-hi)", textDecoration: "underline", textUnderlineOffset: 3 }}>{c}</Link>;
  const P = (k: string) => tr(k); // sentences are unchanged, so their translations still apply
  const cards: { icon: string; title: string; href: string; text: React.ReactNode }[] = [
    { icon: "🍛", title: tr("Food & Dining"), href: "/food", text: rich(P("For food, Indiaspora lists <l1>Indian restaurants</l1> in Zurich, Bern, Basel, Geneva, Lausanne and other cities, with more than 40 verified entries, and <l2>Indian grocery stores</l2> with addresses and map links, plus online shops that deliver across Switzerland. A <l3>supermarket decoder</l3> explains which Swiss products replace the Indian ingredients you know."), { l1: L("/food/restaurants"), l2: L("/food/grocery"), l3: L("/food/supermarket") }) },
    { icon: "🪔", title: tr("Community"), href: "/community", text: rich(P("For community life, you will find <l1>upcoming Indian events</l1> such as Diwali, Navratri, Durga Puja and Onam celebrations, <l2>associations and clubs</l2> for every region of India, <l3>Hindu temples, gurdwaras and spiritual centres</l3>, cricket and sports clubs, Indian language classes for children, and student and women's networks."), { l1: L("/events"), l2: L("/community/associations"), l3: L("/community/spiritual") }) },
    { icon: "🏔️", title: tr("Living in Switzerland"), href: "/living", text: rich(P("More than 60 practical guides, checked against official Swiss and Indian sources, cover the questions newcomers ask most: <l1>residence permits</l1>, the first 30 days, health insurance, taxes and the India–Switzerland tax treaty, pensions, banking and sending money to India, schools, driving licences, and <l2>Indian passport and OCI services</l2> at the Embassy in Bern and the Consulate in Geneva."), { l1: L("/living/permits"), l2: L("/living/embassy-consulate-services") }) },
    { icon: "🕉️", title: tr("Panchang"), href: "/panchang", text: rich(P("Indiaspora also offers a <l1>panchang calculated for Swiss cities</l1>, with tithi, nakshatra, Rahu Kalam and festival dates for your own sunrise, and a library of more than 370 stotras, aartis, chalisas and mantras and 35 traditional <l2>bhajans</l2>, readable in ten scripts. <l3>Travel guides</l3> help you plan day trips, itineraries for visiting family and trips home to India."), { l1: L("/panchang"), l2: L("/community/spiritual?tab=bhajans"), l3: L("/travel") }) },
  ];
  return (
    <section aria-labelledby="about-h" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-bold uppercase mb-3" style={{ letterSpacing: "0.14em", color: "var(--in-hi)" }}>Indiaspora</p>
        <h2 id="about-h" className="text-3xl sm:text-4xl font-bold mb-5" style={{ color: "var(--text)", fontFamily: "'Playfair Display', Georgia, serif", lineHeight: 1.15, textWrap: "balance" }}>{tr("About Indiaspora: the Indian community in Switzerland, in 14 languages")}</h2>
        <p className="text-lg" style={{ color: "var(--text)", lineHeight: 1.7 }}>{tr("Indiaspora is a free, independent guide for Indians living in Switzerland and for everyone moving here from India. It brings together everything the community needs in one place: where to eat, where to shop, where to pray, what is happening this month, and how Swiss life works, from your first permit to your pension.")}</p>
      </div>

      <div className="mt-8 rounded-2xl p-5 sm:p-6" style={{ background: "var(--surface)", border: "1px solid var(--border-2)" }}>
        <p className="text-sm mb-4" style={{ color: "var(--text-2)", lineHeight: 1.7, maxWidth: "none" }}>{tr("The site is published in 14 languages: English, the Swiss languages German, French, Italian and Romansh, and nine Indian languages, Hindi, Tamil, Telugu, Malayalam, Bengali, Gujarati, Marathi, Kannada and Punjabi. Every page can be read in your own language with the language switcher at the top, so parents visiting from India can use it too.")}</p>
        <ul className="flex flex-wrap gap-2" aria-label={tr("Languages")}>
          {LOCALES.map((l) => (
            <li key={l}>
              <a href={l === "en" ? "/" : `/${l}`} lang={l} hrefLang={LOCALE_INFO[l].hreflang} className="inline-flex items-center px-3 rounded-full text-sm font-semibold" style={{ minHeight: 36, background: LOCALE_INFO[l].group === "Indian" ? "var(--in-bg)" : "var(--bg)", color: "var(--text)", border: "1px solid var(--border-2)", textDecoration: "none" }}>{LOCALE_INFO[l].native}</a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {cards.map((c) => (
          <article key={c.href} className="rounded-2xl p-6 flex flex-col" style={{ background: "var(--surface)", border: "1px solid var(--border-2)" }}>
            <h3 className="flex items-center gap-3 text-xl font-bold mb-3" style={{ color: "var(--text)" }}>
              <span aria-hidden className="inline-flex items-center justify-center rounded-xl text-xl" style={{ width: 44, height: 44, background: "var(--in-bg)" }}>{c.icon}</span>
              <Link href={tr.href(c.href)} style={{ color: "inherit", textDecoration: "none" }}>{c.title}</Link>
            </h3>
            <p className="text-sm flex-1" style={{ color: "var(--text-2)", lineHeight: 1.75, maxWidth: "none" }}>{c.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
