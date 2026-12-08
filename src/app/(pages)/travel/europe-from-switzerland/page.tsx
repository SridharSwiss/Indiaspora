import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection from "@/components/ui/FaqSection";
import KeyFacts from "@/components/guide/KeyFacts";
import HowToSchema from "@/components/guide/HowToSchema";
import RelatedGuides from "@/components/guide/RelatedGuides";
import { getTr, seoAlternates } from "@/lib/i18n/server";

// Sources (checked 2026-12-06):
// Schengen 90/180 for third-country nationals, short-stay calculator: https://www.sem.admin.ch/sem/en/home/themen/einreise/faq.html
// EES fully operational since 10 April 2026; holders of residence permits not registered (except permits from Cyprus/Ireland):
//   https://home-affairs.ec.europa.eu/news/entry-exit-system-fully-operational-10-april-2026-who-exempt-2026-07-27_en
// ETIAS not in operation; start date to be announced months in advance:
//   https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/european-travel-information-authorisation-system_en
// ETIAS not needed by visa-required nationals (example: Indian citizen): https://home-affairs.ec.europa.eu/news/main-differences-between-ees-and-etias-what-travellers-need-know-2026-04-28_en
// UK: Indian nationals need a Standard Visitor visa: https://www.gov.uk/check-uk-visa/y/india/no/tourism/no ; https://www.gov.uk/standard-visitor/apply-standard-visitor-visa ; centres: https://www.gov.uk/find-a-visa-application-centre/switzerland
// Ireland: Embassy of Ireland Bern handles visas for residents of Switzerland; fees CHF 60 single / CHF 100 multiple:
//   https://www.ireland.ie/en/switzerland/berne/services/visas/visas-for-ireland/ ; https://www.ireland.ie/en/switzerland/berne/services/consular-fees/
// USA: apply in country of nationality or residence: https://travel.state.gov/content/travel/en/News/visas-news/adjudicating-niv-applicants-in-their-country-of-residence.html ; Bern: https://travel.state.gov/content/travel/en/us-visas/Supplements/Supplements_by_Post/BEN-Bern.html
// Canada: visa or eTA (eTA only if Canadian visa in last 10 years or valid US NIV, by air): https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/eligibility/eta-x.html
// Trains: Zurich–Milan 3 h 20, 14 direct/day: https://www.sbb.ch/en/leisure-holidays/europe/countries-cities/italy/zurich-milan.html
//   Zurich–Munich 3 h 32, eight direct/day: https://www.sbb.ch/en/leisure-holidays/europe/countries-cities/germany/zurich-munich.html
//   Zurich–Vienna 7 h 52, six direct/day + night train: https://www.sbb.ch/en/leisure-holidays/europe/countries-cities/austria/zurich-vienna.html
//   TGV Lyria Paris–Basel 3:04, Paris–Geneva 3:11, Paris–Zurich 4:04: https://www.tgv-lyria.com/fr/en/destination/train-route/paris-geneva ; https://www.tgv-lyria.com/fr/en/destination/train-route/paris-zurich
// Supersaver (up to 50%, fixed train, no refund, on sale up to 6 months ahead): https://www.sbb.ch/en/offers/supersaver-ticket
// Interrail for residents of European countries incl. non-citizens, carry residence document: https://www.interrail.eu/en/support/interested-in-interrailing/do-i-need-an-interrail-or-eurail-pass

const CHECKED = "2026-12-06";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    alternates: await seoAlternates("/travel/europe-from-switzerland"),
    title: tr("Travelling in Europe from Switzerland"),
    description: tr("For Indian passport holders with a Swiss permit: Schengen 90/180 rule, EES and ETIAS, UK, Ireland, US and Canada visas, and weekend train trips."),
  };
}

export default async function EuropeFromSwitzerlandPage() {
  const tr = await getTr();

  const steps = [
    { name: tr("Check your documents"), text: tr("Your Indian passport and your valid Swiss residence permit card must both be with you. Check that neither expires during the trip.") },
    { name: tr("Check the destination"), text: tr("Schengen countries need no visa with a Swiss permit. The UK, Ireland, the USA and Canada need their own visa or authorisation.") },
    { name: tr("Count your days"), text: tr("You may spend up to 90 days in any 180-day period in other Schengen countries. Use the official short-stay calculator for longer trips.") },
    { name: tr("Book transport"), text: tr("Book trains early for saver fares, or compare flights from Zurich, Geneva and Basel.") },
    { name: tr("Get travel insurance"), text: tr("Check that your health insurance and any travel insurance cover the trip, especially outside the EU/EFTA.") },
  ];

  const faqs = [
    { q: tr("Do I need a Schengen visa with a Swiss B or C permit?"), a: tr("No. With your Indian passport and a valid Swiss residence permit you can visit other Schengen countries for up to 90 days in any 180-day period without a visa.") },
    { q: tr("My permit has expired and the renewal is in progress. Can I travel?"), a: tr("Be careful. The renewal receipt is not a Schengen travel document, and you may be refused boarding or re-entry. Ask your cantonal migration office about a return visa before you travel.") },
    { q: tr("Do I need ETIAS?"), a: tr("No. ETIAS is for visa-free travellers and is not yet in operation. Indian citizens are visa-required, and your Swiss permit already allows Schengen travel.") },
    { q: tr("Will my fingerprints be taken under the new EES?"), a: tr("Holders of a Swiss residence permit are not registered in the Entry/Exit System. Show your permit at the border. Family visitors on a Schengen visa are registered.") },
    { q: tr("Do I need a visa for the UK with a Swiss permit?"), a: tr("Yes. Indian nationals need a UK Standard Visitor visa, even when living in Switzerland. Apply online and give biometrics at a visa application centre.") },
    { q: tr("Where do I apply for a US visa?"), a: tr("The US asks applicants to apply in their country of nationality or residence, so you can apply at the US Embassy in Bern as a Swiss resident.") },
    { q: tr("Can I get a Canadian eTA instead of a visa?"), a: tr("Only if you fly and have held a Canadian visitor visa in the last 10 years or hold a valid US nonimmigrant visa. Otherwise you need a Canadian visitor visa.") },
    { q: tr("Can I buy an Interrail pass as an Indian citizen?"), a: tr("Yes, if you live in Switzerland. Interrail is for residents of European countries; carry your residence permit with your passport.") },
    { q: tr("Do days in Switzerland count towards the 90 days?"), a: tr("No. Days in Switzerland, where you live, do not count. Only days in other Schengen countries count.") },
  ];

  const facts = [
    { text: tr("With a valid Swiss residence permit, you can stay up to 90 days in any 180-day period in other Schengen countries without a visa."), source: "https://www.sem.admin.ch/sem/en/home/themen/einreise/faq.html" },
    { text: tr("The EU Entry/Exit System (EES) has been fully operational since 10 April 2026; holders of residence permits are not registered."), source: "https://home-affairs.ec.europa.eu/news/entry-exit-system-fully-operational-10-april-2026-who-exempt-2026-07-27_en" },
    { text: tr("ETIAS is not yet in operation and does not apply to Indian citizens, who are visa-required."), source: "https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/european-travel-information-authorisation-system_en" },
    { text: tr("Indian nationals need a UK Standard Visitor visa, even with a Swiss residence permit."), source: "https://www.gov.uk/check-uk-visa/y/india/no/tourism/no" },
    { text: tr("The Embassy of Ireland in Bern handles visas for residents of Switzerland."), source: "https://www.ireland.ie/en/switzerland/berne/services/visas/visas-for-ireland/" },
    { text: tr("Direct trains run from Zurich to Milan in about 3 hours 20 minutes and to Munich in about 3 hours 30 minutes."), source: "https://www.sbb.ch/en/leisure-holidays/europe/countries-cities/italy/zurich-milan.html" },
    { text: tr("TGV Lyria takes about 3 hours from Basel or Geneva to Paris, and about 4 hours from Zurich."), source: "https://www.tgv-lyria.com/fr/en/destination/train-route/paris-geneva" },
    { text: tr("Interrail passes are available to residents of European countries, including non-citizens."), source: "https://www.interrail.eu/en/support/interested-in-interrailing/do-i-need-an-interrail-or-eurail-pass" },
  ];

  const h2 = "text-2xl font-bold mb-4";
  const p = { color: "var(--text-2)", lineHeight: 1.7 } as const;
  const link = { color: "var(--in)", textDecoration: "underline" } as const;
  const ext = (url: string, label: string) => <a href={url} target="_blank" rel="noopener noreferrer" style={link}>{label}</a>;

  return (
    <div>
      <HowToSchema name="Planning a trip in Europe from Switzerland with an Indian passport" steps={steps} />
      <PageHeader width="4xl"
        title={tr("Travelling in Europe from Switzerland")}
        subtitle={tr("Schengen rules with a Swiss permit, visas for the UK, Ireland, USA and Canada, and easy trips by train.")}
        badge={tr("Travel")}
        breadcrumbs={[{ label: tr("Travel"), href: tr.href("/travel") }, { label: tr("Europe from Switzerland") }]}
        heroImage="/images/heroes/travel-europe.webp"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        <p className="text-lg" style={p}>
          {tr("With your Indian passport and a valid Swiss residence permit, you can visit other Schengen countries without a visa for up to 90 days in any 180-day period. The UK, Ireland, the USA and Canada are different: you need their own visa. Paris, Milan and Munich are only three to four hours away by direct train.")}
        </p>

        <KeyFacts checked={CHECKED} facts={facts} />

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Step by step")}</h2>
          <ol className="space-y-3 list-decimal pl-5" style={p}>
            {steps.map((s) => (
              <li key={s.name}><strong style={{ color: "var(--text)" }}>{s.name}.</strong> {s.text}</li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Schengen travel with a Swiss permit")}</h2>
          <ul className="list-disc pl-5 space-y-2" style={p}>
            <li>{tr("Always carry both your passport and your Swiss permit card. The permit alone is not a travel document.")}</li>
            <li>{tr("The 90/180 rule applies to days in other Schengen countries. It is a rolling window, and the days of entry and exit both count.")}</li>
            <li>{tr("L, B and C permits work the same way for short trips. N and F permits are not valid for travel abroad.")}</li>
            <li>{tr("Your Swiss permit does not let you work in another Schengen country.")}</li>
            <li>{tr("A common question is what happens when the permit expires while the renewal is in progress. The receipt is not valid for Schengen travel, so ask your cantonal migration office about a return visa before you leave Switzerland.")}</li>
          </ul>
          <p className="mt-3">{ext("https://www.sem.admin.ch/sem/en/home/themen/einreise/faq.html", "sem.admin.ch")}</p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("EES and ETIAS: what changes for you")}</h2>
          <p className="mb-3" style={p}>{tr("The EU Entry/Exit System (EES) registers non-EU short-stay visitors with fingerprints and a photo at the border. It has been fully operational since 10 April 2026. As a holder of a Swiss residence permit you are not registered, but you must show your permit.")}</p>
          <p style={p}>{tr("ETIAS is a travel authorisation for visa-free visitors. It is not yet in operation, and the EU will announce the start date several months ahead. It does not apply to Indian citizens, who need a visa or a residence permit. Parents visiting you on a Schengen visa are registered in the EES.")}</p>
          <p className="mt-3">{ext("https://home-affairs.ec.europa.eu/news/entry-exit-system-fully-operational-10-april-2026-who-exempt-2026-07-27_en", "home-affairs.ec.europa.eu")}</p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("UK, Ireland, USA and Canada")}</h2>
          <table className="w-full text-sm">
            <thead><tr><th className="text-left">{tr("Country")}</th><th className="text-left">{tr("What Indian citizens living in Switzerland need")}</th><th className="text-left">{tr("Where to apply")}</th></tr></thead>
            <tbody style={{ color: "var(--text-2)" }}>
              <tr><td>{tr("United Kingdom")}</td><td>{tr("Standard Visitor visa")}</td><td>{tr("Online, then biometrics at a visa application centre in Switzerland")} ({ext("https://www.gov.uk/standard-visitor/apply-standard-visitor-visa", "gov.uk")})</td></tr>
              <tr><td>{tr("Ireland")}</td><td>{tr("Irish visa (CHF 60 single entry, CHF 100 multiple entry for residents of Switzerland)")}</td><td>{tr("Online form, then the Embassy of Ireland in Bern")} ({ext("https://www.ireland.ie/en/switzerland/berne/services/visas/visas-for-ireland/", "ireland.ie")})</td></tr>
              <tr><td>{tr("USA")}</td><td>{tr("Visitor visa (B1/B2)")}</td><td>{tr("US Embassy in Bern; apply in your country of residence")} ({ext("https://travel.state.gov/content/travel/en/us-visas/Supplements/Supplements_by_Post/BEN-Bern.html", "travel.state.gov")})</td></tr>
              <tr><td>{tr("Canada")}</td><td>{tr("Visitor visa, or eTA if you held a Canadian visa in the last 10 years or hold a valid US visa and fly")}</td><td>{tr("Online with IRCC, then biometrics")} ({ext("https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/eligibility/eta-x.html", "canada.ca")})</td></tr>
            </tbody>
          </table>
          <p className="mt-4" style={p}>{tr("Apply early before school holidays, when appointments are in demand. Bring your Swiss permit, proof of employment and recent bank statements; they show your ties to Switzerland.")}</p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Weekend trips by direct train")}</h2>
          <p className="mb-4" style={p}>{tr("Journey times are approximate and change with engineering works. Check the SBB timetable for your date.")}</p>
          <table className="w-full text-sm">
            <thead><tr><th className="text-left">{tr("From")}</th><th className="text-left">{tr("To")}</th><th className="text-left">{tr("Approx. time")}</th><th className="text-left">{tr("Notes")}</th></tr></thead>
            <tbody style={{ color: "var(--text-2)" }}>
              <tr><td>Zurich</td><td>Milan</td><td>3 h 20</td><td>{tr("About 14 direct EuroCity trains a day via the Gotthard")}</td></tr>
              <tr><td>Zurich</td><td>Munich</td><td>3 h 30</td><td>{tr("About eight direct trains a day")}</td></tr>
              <tr><td>Zurich</td><td>Paris</td><td>4 h 04</td><td>TGV Lyria</td></tr>
              <tr><td>Geneva</td><td>Paris</td><td>3 h 11</td><td>TGV Lyria</td></tr>
              <tr><td>Basel</td><td>Paris</td><td>3 h 04</td><td>TGV Lyria</td></tr>
              <tr><td>Zurich</td><td>Vienna</td><td>7 h 52</td><td>{tr("Six direct Railjet trains a day, plus a night train")}</td></tr>
            </tbody>
          </table>
          <p className="mt-3">{ext("https://www.sbb.ch/en/leisure-holidays/europe/discover-europe.html", "sbb.ch")} · {ext("https://www.tgv-lyria.com/ch/en", "tgv-lyria.com")}</p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Sample itineraries")}</h2>
          <ul className="space-y-3" style={p}>
            <li><strong style={{ color: "var(--text)" }}>{tr("Milan weekend from Zurich")}:</strong> {tr("Saturday morning train over the Gotthard, the Duomo and Galleria in the afternoon, Lake Como as a day trip on Sunday, evening train home.")}</li>
            <li><strong style={{ color: "var(--text)" }}>{tr("Paris long weekend from Geneva or Basel")}:</strong> {tr("Friday evening TGV Lyria, two full days for museums and walks along the Seine, Monday train back.")}</li>
            <li><strong style={{ color: "var(--text)" }}>{tr("Munich and Bavaria from Zurich")}:</strong> {tr("Two days in Munich's old town and parks, with a day trip to a Bavarian lake or castle.")}</li>
            <li><strong style={{ color: "var(--text)" }}>{tr("Vienna by night train")}:</strong> {tr("Leave Zurich on a Thursday night train, spend Friday to Sunday in Vienna, and return by day train.")}</li>
          </ul>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Saving money")}</h2>
          <ul className="list-disc pl-5 space-y-2" style={p}>
            <li>{tr("SBB Supersaver tickets give up to 50% off, but only for the chosen train, and they cannot be refunded or exchanged.")}</li>
            <li>{tr("SBB sells limited saver fares to cities such as Milan, Munich and Vienna; book early.")}</li>
            <li>{tr("As a resident of Switzerland you can buy an Interrail pass. Bring your residence permit with your passport.")}</li>
            <li>{tr("Long weekends around Swiss public holidays sell out fast. Book trains and hotels as soon as you know your dates.")}</li>
          </ul>
          <p className="mt-3">{ext("https://www.sbb.ch/en/offers/supersaver-ticket", "sbb.ch")} · {ext("https://www.interrail.eu/en/support/interested-in-interrailing/do-i-need-an-interrail-or-eurail-pass", "interrail.eu")}</p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Indian and vegetarian food on the road")}</h2>
          <ul className="list-disc pl-5 space-y-2" style={p}>
            <li>{tr("Large cities such as Paris, London, Milan and Vienna have many Indian restaurants; search maps for the area where you stay.")}</li>
            <li>{tr("In Italy, pasta, pizza and risotto are often vegetarian; ask whether the sauce contains meat stock.")}</li>
            <li>{tr("Learn the local word for vegetarian: végétarien (French), vegetarisch (German), vegetariano (Italian).")}</li>
            <li>{tr("Pack snacks from home for the train. Food allowed in Switzerland can travel within Schengen, but the UK has strict rules on meat and dairy.")}</li>
          </ul>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Checklist")}</h2>
          <ul className="list-disc pl-5 space-y-2" style={p}>
            <li>{tr("Indian passport, valid for the whole trip")}</li>
            <li>{tr("Swiss residence permit card, valid for the whole trip")}</li>
            <li>{tr("Visa for the UK, Ireland, USA or Canada if going there")}</li>
            <li>{tr("Days counted if you spend long periods in other Schengen countries")}</li>
            <li>{tr("Health insurance card and travel insurance details")}</li>
            <li>{tr("Train tickets on the SBB app, or boarding passes")}</li>
            <li>{tr("Roaming plan or eSIM for your phone")}</li>
          </ul>
        </section>
      </div>

      <FaqSection faqs={faqs} />
      <RelatedGuides paths={["/travel/trips-to-india", "/living/permits", "/living/parents-visiting", "/living/transport", "/travel"]} />
    </div>
  );
}
