import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection from "@/components/ui/FaqSection";
import KeyFacts from "@/components/guide/KeyFacts";
import HowToSchema from "@/components/guide/HowToSchema";
import RelatedGuides from "@/components/guide/RelatedGuides";
import { getTr, seoAlternates } from "@/lib/i18n/server";

// Sources (checked 2026-12-05):
// SWISS Zurich–Mumbai A350 from 15 Dec 2026: https://newsroom.lufthansagroup.com/en/swiss-to-introduce-airbus-a350-service-to-mumbai-from-mid-december/
// SWISS Zurich–Bengaluru nonstop from Oct 2026, five weekly: https://newsroom.lufthansagroup.com/en/swiss-expands-india-network-with-new-nonstop-bengaluruzurich-service/
// SWISS Zurich–Delhi: https://www.swiss.com/ch/en/discover/new-destinations (route network) ; Air India Zurich–Delhi: https://www.airindia.com/en/book-flights/zurich-to-india-flights
// e-Visa: https://indianvisaonline.gov.in/evisa/tvoa.html (apply min. 4 days before arrival; passport valid 6 months; 180 days per calendar year cap on 1y/5y e-Tourist)
// OCI re-issue guidance: https://www.indembassybern.gov.in/page/general-instruction-for-re-issue-of-oci-card
// Air Suvidha 2.0 (launched 25 June 2026): https://www.eoiabidjan.gov.in/section/news/air-suvidha-2-0-portal-for-ebola-health-screening-at-poes-in-india/ ; portal https://airsuvidha.civilaviation.gov.in/
// Swiss customs: https://www.bazg.admin.ch/en/general-information-on-duty-free-allowances-and-value-limits (VAT limit CHF 150) ;
//   https://www.bazg.admin.ch/en/duty-free-allowances-foodstuffs-alcohol-and-tobacco (per person per day)
// Health insurance abroad (max. twice the Swiss cost outside EU/EFTA): https://www.bag.admin.ch/de/leistungen-im-ausland-fuer-versicherte-mit-wohnsitz-in-der-schweiz

const CHECKED = "2026-12-05";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    alternates: await seoAlternates("/travel/trips-to-india"),
    title: tr("Trips to India from Switzerland"),
    description: tr("Flying home from Zurich or Geneva: direct flights, Indian e-Visa for Swiss family members, OCI tips, Air Suvidha and Swiss customs allowances on return."),
  };
}

export default async function TripsToIndiaPage() {
  const tr = await getTr();

  const steps = [
    { name: tr("Check passports and visas"), text: tr("Make sure every passport is valid for at least six months. Family members without Indian citizenship or OCI need an Indian visa, usually the e-Visa.") },
    { name: tr("Apply for the e-Visa in time"), text: tr("Apply on indianvisaonline.gov.in at least four days before arrival. Only use the official government website.") },
    { name: tr("Book your flight"), text: tr("Compare direct flights from Zurich with one-stop connections from Zurich, Geneva or Basel.") },
    { name: tr("Check your insurance"), text: tr("Swiss basic health insurance pays only limited costs for emergencies in India. Consider travel or supplementary insurance, especially for older parents.") },
    { name: tr("Complete arrival formalities"), text: tr("Check whether the Air Suvidha self-declaration is still required and fill it in before boarding if so.") },
    { name: tr("Plan what you bring back"), text: tr("Know the Swiss duty-free limits for food, meat and goods before you pack, or declare goods with the QuickZoll app.") },
  ];

  const faqs = [
    { q: tr("Are there direct flights from Switzerland to India?"), a: tr("Yes. SWISS flies nonstop from Zurich to Mumbai, Delhi and, since October 2026, Bengaluru. Air India also flies Zurich–Delhi. From Geneva and Basel you fly with one stop.") },
    { q: tr("Does my Swiss spouse need a visa for India?"), a: tr("Yes, unless they hold an OCI card. Most visitors can apply for an e-Visa online at least four days before arrival.") },
    { q: tr("Do OCI cardholders need a visa?"), a: tr("No. The OCI card works as a long-term visa for India. Travel with your current foreign passport and your OCI card.") },
    { q: tr("I got a new Swiss passport. Is my OCI card still valid?"), a: tr("The rules for updating OCI details after a new passport have changed several times. Check the Embassy of India in Bern guidance and update your details on the OCI portal before you travel.") },
    { q: tr("Is the Air Suvidha form required?"), a: tr("India reintroduced the Air Suvidha 2.0 health self-declaration in June 2026 for all international arrivals. It is free and can be filled in up to 24 hours before arrival. Check the official portal for the current status before you fly.") },
    { q: tr("Does Swiss health insurance cover me in India?"), a: tr("Basic insurance covers emergency treatment outside the EU/EFTA only up to twice what the same treatment would cost in Switzerland. Travel or supplementary insurance can cover the rest and repatriation.") },
    { q: tr("How many sweets and spices can I bring back?"), a: tr("Goods for personal use are VAT-free up to a total value of CHF 150 per person. Some foods such as meat and butter have quantity limits per person per day; check the BAZG tables.") },
    { q: tr("Can I bring meat or dairy from India?"), a: tr("Be careful. Strict rules apply to meat and milk products from outside the EU. Check the BAZG and FSVO rules before packing them.") },
  ];

  const facts = [
    { text: tr("SWISS flies nonstop from Zurich to Mumbai, Delhi and Bengaluru; the Bengaluru route started in October 2026 with five flights a week."), source: "https://newsroom.lufthansagroup.com/en/swiss-expands-india-network-with-new-nonstop-bengaluruzurich-service/" },
    { text: tr("Air India operates direct flights between Zurich and Delhi."), source: "https://www.airindia.com/en/book-flights/zurich-to-india-flights" },
    { text: tr("The Indian e-Visa must be applied for at least four days before arrival, with a passport valid for at least six months."), source: "https://indianvisaonline.gov.in/evisa/tvoa.html" },
    { text: tr("With a 1-year or 5-year e-Tourist Visa, you can stay up to 180 days per calendar year."), source: "https://indianvisaonline.gov.in/evisa/tvoa.html" },
    { text: tr("Since 25 June 2026, international arrivals in India must fill in the free Air Suvidha 2.0 health self-declaration."), source: "https://airsuvidha.civilaviation.gov.in/" },
    { text: tr("Returning to Switzerland, goods for personal use are VAT-free up to a total value of CHF 150."), source: "https://www.bazg.admin.ch/en/general-information-on-duty-free-allowances-and-value-limits" },
    { text: tr("Swiss basic health insurance pays for emergencies outside the EU/EFTA only up to twice the Swiss cost."), source: "https://www.bag.admin.ch/de/leistungen-im-ausland-fuer-versicherte-mit-wohnsitz-in-der-schweiz" },
  ];

  const h2 = "text-2xl font-bold mb-4";
  const p = { color: "var(--text-2)", lineHeight: 1.7 } as const;
  const link = { color: "var(--in)", textDecoration: "underline" } as const;

  return (
    <div>
      <HowToSchema name="Planning a trip to India from Switzerland" steps={steps} />
      <PageHeader
        title={tr("Trips to India from Switzerland")}
        subtitle={tr("Flights, visas for family members, OCI, arrival forms and what you can bring back.")}
        badge={tr("Travel")}
        breadcrumbs={[{ label: tr("Travel"), href: "/travel" }, { label: tr("Trips to India") }]}
        heroImage="/images/heroes/living-parents-visiting.webp"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        <p className="text-lg" style={p}>
          {tr("You can fly nonstop from Zurich to Mumbai, Delhi and Bengaluru. Family members without Indian citizenship or OCI need an Indian visa, usually the e-Visa. On the way back, Swiss customs limits apply to food and goods you bring home.")}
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
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Direct flights from Switzerland")}</h2>
          <p className="mb-4" style={p}>{tr("Schedules change by season. Always check the airline's own timetable before booking. We do not list prices.")}</p>
          <table className="w-full text-sm">
            <thead><tr><th className="text-left">{tr("Airline")}</th><th className="text-left">{tr("Route")}</th><th className="text-left">{tr("Notes")}</th></tr></thead>
            <tbody style={{ color: "var(--text-2)" }}>
              <tr><td><a href="https://www.swiss.com" target="_blank" rel="noopener noreferrer" style={link}>SWISS</a></td><td>Zurich – Mumbai</td><td>{tr("Airbus A350 from 15 December 2026")}</td></tr>
              <tr><td><a href="https://www.swiss.com" target="_blank" rel="noopener noreferrer" style={link}>SWISS</a></td><td>Zurich – Delhi</td><td>{tr("Nonstop")}</td></tr>
              <tr><td><a href="https://www.swiss.com" target="_blank" rel="noopener noreferrer" style={link}>SWISS</a></td><td>Zurich – Bengaluru</td><td>{tr("Five flights a week since October 2026")}</td></tr>
              <tr><td><a href="https://www.airindia.com" target="_blank" rel="noopener noreferrer" style={link}>Air India</a></td><td>Zurich – Delhi</td><td>{tr("Direct flight")}</td></tr>
            </tbody>
          </table>
          <p className="mt-4" style={p}>{tr("From Geneva and Basel there are no direct flights to India; you connect via a European or Gulf hub, or take the train to Zurich Airport.")}</p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Visas for family members")}</h2>
          <p className="mb-3" style={p}>{tr("A Swiss or other foreign spouse or child without OCI needs a visa. Most can use the e-Visa: apply online on the official website, pay the fee, and receive the approval (ETA) by email.")}</p>
          <ul className="list-disc pl-5 space-y-2" style={p}>
            <li>{tr("Apply at least four days before arrival.")}</li>
            <li>{tr("The passport must be valid for at least six months when you apply.")}</li>
            <li>{tr("Each person, including children, needs a separate application.")}</li>
            <li>{tr("Enter through one of the designated airports listed on the e-Visa website.")}</li>
            <li>{tr("Avoid unofficial agent websites that charge extra fees.")}</li>
          </ul>
          <p className="mt-3"><a href="https://indianvisaonline.gov.in/evisa/" target="_blank" rel="noopener noreferrer" style={link}>indianvisaonline.gov.in</a></p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Travelling with an OCI card")}</h2>
          <p style={p}>{tr("OCI cardholders do not need a visa. Carry your OCI card together with your current passport. If you renewed your passport, check the Embassy of India in Bern instructions on updating your OCI details before you fly.")}</p>
          <p className="mt-3"><a href="https://www.indembassybern.gov.in/page/general-instruction-for-re-issue-of-oci-card" target="_blank" rel="noopener noreferrer" style={link}>indembassybern.gov.in</a></p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Arriving in India: Air Suvidha")}</h2>
          <p style={p}>{tr("In June 2026, India launched Air Suvidha 2.0, an online health self-declaration for all international arrivals, including Indian citizens and OCI holders. It is free and can be filled in up to 24 hours before arrival. Keep the downloaded form to show at the airport. Health rules can change quickly, so check the official portal before every trip.")}</p>
          <p className="mt-3"><a href="https://airsuvidha.civilaviation.gov.in/" target="_blank" rel="noopener noreferrer" style={link}>airsuvidha.civilaviation.gov.in</a></p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Coming back: Swiss customs")}</h2>
          <ul className="list-disc pl-5 space-y-2" style={p}>
            <li>{tr("Goods for personal use are VAT-free up to a total value of CHF 150 per person.")}</li>
            <li>{tr("Foods such as meat, butter, oils and alcohol have separate duty-free quantities per person per day.")}</li>
            <li>{tr("Meat and milk products from outside the EU are subject to strict rules.")}</li>
            <li>{tr("You can declare goods in advance with the official QuickZoll app.")}</li>
          </ul>
          <p className="mt-3"><a href="https://www.bazg.admin.ch/en/duty-free-allowances-foodstuffs-alcohol-and-tobacco" target="_blank" rel="noopener noreferrer" style={link}>bazg.admin.ch</a></p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Travel insurance tips")}</h2>
          <ul className="list-disc pl-5 space-y-2" style={p}>
            <li>{tr("Basic insurance (KVG) pays emergency treatment in India only up to twice the Swiss cost.")}</li>
            <li>{tr("Check whether your supplementary insurance includes travel cover and repatriation.")}</li>
            <li>{tr("Cancellation insurance helps if a family emergency forces you to change plans.")}</li>
            <li>{tr("Carry your insurance card and the insurer's emergency number.")}</li>
          </ul>
        </section>
      </div>

      <FaqSection faqs={faqs} />
      <RelatedGuides paths={["/living/parents-visiting", "/living/indian-passport-renewal-switzerland", "/living/krankenkasse", "/travel"]} />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <h2 className="text-lg font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Sources")}</h2>
        <ul className="text-sm space-y-1" style={p}>
          {[
            "https://newsroom.lufthansagroup.com/en/swiss-expands-india-network-with-new-nonstop-bengaluruzurich-service/",
            "https://newsroom.lufthansagroup.com/en/swiss-to-introduce-airbus-a350-service-to-mumbai-from-mid-december/",
            "https://www.airindia.com/en/book-flights/zurich-to-india-flights",
            "https://indianvisaonline.gov.in/evisa/tvoa.html",
            "https://www.indembassybern.gov.in/page/general-instruction-for-re-issue-of-oci-card",
            "https://airsuvidha.civilaviation.gov.in/",
            "https://www.bazg.admin.ch/en/general-information-on-duty-free-allowances-and-value-limits",
            "https://www.bag.admin.ch/de/leistungen-im-ausland-fuer-versicherte-mit-wohnsitz-in-der-schweiz",
          ].map((u) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" style={link}>{u}</a></li>)}
        </ul>
      </section>
    </div>
  );
}
