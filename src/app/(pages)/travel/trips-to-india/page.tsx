import type { Metadata } from "next";
import SponsorSlot from "@/components/sponsor/SponsorSlot";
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
// Swiss customs quantities (meat 1 kg, butter/cream 1 kg, oils/fats 5 kg, alcohol up to 18% 5 l, over 18% 1 l, 250 cigarettes, age 17+): https://www.bazg.admin.ch/en/duty-free-allowances-foodstuffs-alcohol-and-tobacco
// Meat and milk products (incl. ghee, paneer) from third countries such as India are prohibited for travellers; honey/eggs max 2 kg; infant formula max 2 kg: https://www.blv.admin.ch/en/foods-brought-into-the-country-by-travellers
// Medicines: up to one month's supply for personal use: https://www.swissmedic.ch/swissmedic/en/home/news/focus/einreise-in-die-schweiz-mit-medikamenten.html
// e-Arrival Card (from 1 Oct 2025, foreign nationals, within 72 hours before arrival): https://eoimanila.gov.in/docs/1759814939e-Arrival Card for International Travelers to India.pdf
// Emirates one-stop Geneva to nine Indian cities via Dubai: https://www.emirates.com/english/destinations/flights-from-geneva-to-india/
// Etihad Geneva–India via Abu Dhabi: https://www.etihad.com/en-ch/flights/flights-from-geneva-to-india
// C permit leave of absence (Geneva example: request at the latest 6 months after leaving, up to 4 years, CHF 65 per adult): https://www.ge.ch/en/announcing-my-departure-ocpm/leave-absence-c-permit
// EES: Swiss residence permit holders are not registered: https://home-affairs.ec.europa.eu/news/entry-exit-system-fully-operational-10-april-2026-who-exempt-2026-07-27_en
// Health insurance abroad (max. twice the Swiss cost outside EU/EFTA): https://www.bag.admin.ch/de/leistungen-im-ausland-fuer-versicherte-mit-wohnsitz-in-der-schweiz

const CHECKED = "2026-12-06";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    alternates: await seoAlternates("/travel/trips-to-india"),
    title: tr("Trips to India from Switzerland"),
    description: tr("Flying home from Zurich, Geneva or Basel: direct flights, e-Visa and OCI for family, e-Arrival card, medicines, permit rules and Swiss customs on return."),
  };
}

export default async function TripsToIndiaPage() {
  const tr = await getTr();

  const steps = [
    { name: tr("Check passports and visas"), text: tr("Make sure every passport is valid for at least six months. Family members without Indian citizenship or OCI need an Indian visa, usually the e-Visa.") },
    { name: tr("Apply for the e-Visa in time"), text: tr("Apply on indianvisaonline.gov.in at least four days before arrival. Only use the official government website.") },
    { name: tr("Book your flight"), text: tr("Compare direct flights from Zurich with one-stop connections from Zurich, Geneva or Basel.") },
    { name: tr("Check your insurance"), text: tr("Swiss basic health insurance pays only limited costs for emergencies in India. Consider travel or supplementary insurance, especially for older parents.") },
    { name: tr("Complete arrival formalities"), text: tr("Family members with foreign passports fill in the e-Arrival Card within 72 hours before landing. Also check whether the Air Suvidha self-declaration is still required.") },
    { name: tr("Check your Swiss permit"), text: tr("Make sure your Swiss residence permit is valid for your return date. If it is expiring, apply for renewal before you leave and carry the renewal receipt.") },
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
    { q: tr("Can I bring meat or dairy from India?"), a: tr("No. Travellers may not bring meat, meat products or milk products, including ghee, paneer and milk sweets, into Switzerland from countries such as India. Honey and eggs are allowed up to 2 kg per person.") },
    { q: tr("Can I bring medicines from India?"), a: tr("Yes, for your own use, up to one month's supply. Keep them in the original packaging with the prescription. Bringing medicines for friends or to sell is not allowed.") },
    { q: tr("Do my children with Swiss or other foreign passports need the e-Arrival Card?"), a: tr("Yes. Since 1 October 2025, foreign nationals entering India must submit the e-Arrival Card online within 72 hours before arrival. Indian passport holders are exempt; OCI holders should check the current rule on the official portal.") },
    { q: tr("Can I stay in India for six months or more without losing my Swiss permit?"), a: tr("A long absence can end your permit. If you plan to stay abroad for close to six months or longer, ask your cantonal migration office before you leave. C permit holders can request a leave of absence of up to four years.") },
  ];

  const facts = [
    { text: tr("SWISS flies nonstop from Zurich to Mumbai, Delhi and Bengaluru; the Bengaluru route started in October 2026 with five flights a week."), source: "https://newsroom.lufthansagroup.com/en/swiss-expands-india-network-with-new-nonstop-bengaluruzurich-service/" },
    { text: tr("Air India operates direct flights between Zurich and Delhi."), source: "https://www.airindia.com/en/book-flights/zurich-to-india-flights" },
    { text: tr("The Indian e-Visa must be applied for at least four days before arrival, with a passport valid for at least six months."), source: "https://indianvisaonline.gov.in/evisa/tvoa.html" },
    { text: tr("With a 1-year or 5-year e-Tourist Visa, you can stay up to 180 days per calendar year."), source: "https://indianvisaonline.gov.in/evisa/tvoa.html" },
    { text: tr("Since 25 June 2026, international arrivals in India must fill in the free Air Suvidha 2.0 health self-declaration."), source: "https://airsuvidha.civilaviation.gov.in/" },
    { text: tr("Since 1 October 2025, foreign nationals must submit India's e-Arrival Card online within 72 hours before arrival."), source: "https://eoimanila.gov.in/docs/1759814939e-Arrival%20Card%20for%20International%20Travelers%20to%20India.pdf" },
    { text: tr("Travellers may not bring meat or milk products, such as ghee or paneer, into Switzerland from India."), source: "https://www.blv.admin.ch/en/foods-brought-into-the-country-by-travellers" },
    { text: tr("You may bring up to one month's supply of medicines for your own use into Switzerland."), source: "https://www.swissmedic.ch/swissmedic/en/home/news/focus/einreise-in-die-schweiz-mit-medikamenten.html" },
    { text: tr("Returning to Switzerland, goods for personal use are VAT-free up to a total value of CHF 150."), source: "https://www.bazg.admin.ch/en/general-information-on-duty-free-allowances-and-value-limits" },
    { text: tr("Swiss basic health insurance pays for emergencies outside the EU/EFTA only up to twice the Swiss cost."), source: "https://www.bag.admin.ch/de/leistungen-im-ausland-fuer-versicherte-mit-wohnsitz-in-der-schweiz" },
  ];

  const h2 = "text-2xl font-bold mb-4";
  const p = { color: "var(--text-2)", lineHeight: 1.7 } as const;
  const link = { color: "var(--in)", textDecoration: "underline" } as const;

  return (
    <div>
      <HowToSchema name="Planning a trip to India from Switzerland" steps={steps} />
      <PageHeader width="4xl"
        title={tr("Trips to India from Switzerland")}
        subtitle={tr("Flights, visas for family members, OCI, arrival forms, your Swiss permit and what you can bring back.")}
        badge={tr("Travel")}
        breadcrumbs={[{ label: tr("Travel"), href: "/travel" }, { label: tr("Trips to India") }]}
        heroImage="/images/heroes/travel-trips-to-india.webp"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        <p className="text-lg" style={p}>
          {tr("You can fly nonstop from Zurich to Mumbai, Delhi and Bengaluru. Family members without Indian citizenship or OCI need an Indian visa, usually the e-Visa. On the way back, Swiss customs limits apply to food and goods you bring home.")}
        </p>

        <SponsorSlot placement="trips_guide" />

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
          <h3 className="text-lg font-semibold mt-6 mb-3" style={{ color: "var(--text)" }}>{tr("Common one-stop options")}</h3>
          <ul className="list-disc pl-5 space-y-2" style={p}>
            <li>{tr("Emirates (via Dubai) and Etihad (via Abu Dhabi) connect Geneva with many Indian cities, including Delhi, Mumbai, Bengaluru, Chennai and Kochi. Check each airline's site for current routes.")}</li>
            <li>{tr("If your home town has no direct flight from Zurich, a Gulf hub often saves a domestic connection inside India. Compare total travel time, not only the price.")}</li>
            <li>{tr("Book the whole journey on one ticket where possible. With separate tickets, a delayed first flight can leave you to pay for a new connection.")}</li>
          </ul>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("When to go and booking tips")}</h2>
          <ul className="list-disc pl-5 space-y-2" style={p}>
            <li>{tr("Swiss school holidays, Diwali and the Christmas and New Year period are the busiest times. Book these dates early.")}</li>
            <li>{tr("Swiss school holidays differ by canton and commune. Check your own school calendar before booking.")}</li>
            <li>{tr("April to June is very hot in much of India, and the monsoon usually runs from June to September. Plan travel with small children and elderly parents around this.")}</li>
            <li>{tr("India is 4.5 hours ahead of Switzerland in winter and 3.5 hours ahead in summer. Overnight flights to India help you start the first day on Indian time.")}</li>
            <li>{tr("For jet lag, get daylight and stay awake until local bedtime on the first day. Children often need a few days to adjust when you return to Switzerland.")}</li>
          </ul>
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
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("What you can and cannot bring back")}</h2>
          <p className="mb-4" style={p}>{tr("A common question is whether ghee, sweets and pickles are allowed. The rule depends on what the food contains, not on whether it is packed.")}</p>
          <table className="w-full text-sm">
            <thead><tr><th className="text-left">{tr("Item")}</th><th className="text-left">{tr("Rule for travellers from India")}</th></tr></thead>
            <tbody style={{ color: "var(--text-2)" }}>
              <tr><td>{tr("Meat, chicken, fish curry with meat, meat pickles")}</td><td>{tr("Not allowed")}</td></tr>
              <tr><td>{tr("Ghee, paneer, butter, milk sweets, milk powder")}</td><td>{tr("Not allowed (milk products)")}</td></tr>
              <tr><td>{tr("Biscuits, chocolate, sweets without milk or meat")}</td><td>{tr("Allowed")}</td></tr>
              <tr><td>{tr("Honey, eggs")}</td><td>{tr("Up to 2 kg per person")}</td></tr>
              <tr><td>{tr("Baby formula and special medical food")}</td><td>{tr("Up to 2 kg per person, unopened and branded unless in use")}</td></tr>
              <tr><td>{tr("Alcohol up to 18%")}</td><td>{tr("5 litres per person per day duty-free (age 17+)")}</td></tr>
              <tr><td>{tr("Alcohol over 18%")}</td><td>{tr("1 litre per person per day duty-free (age 17+)")}</td></tr>
              <tr><td>{tr("Cigarettes")}</td><td>{tr("250 per person per day duty-free (age 17+)")}</td></tr>
              <tr><td>{tr("All goods together")}</td><td>{tr("VAT-free up to CHF 150 total value per person")}</td></tr>
            </tbody>
          </table>
          <p className="mt-3"><a href="https://www.blv.admin.ch/en/foods-brought-into-the-country-by-travellers" target="_blank" rel="noopener noreferrer" style={link}>blv.admin.ch</a> · <a href="https://www.bazg.admin.ch/en/duty-free-allowances-foodstuffs-alcohol-and-tobacco" target="_blank" rel="noopener noreferrer" style={link}>bazg.admin.ch</a></p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Carrying medicines")}</h2>
          <ul className="list-disc pl-5 space-y-2" style={p}>
            <li>{tr("You may bring up to one month's supply of medicines for your own use into Switzerland.")}</li>
            <li>{tr("Keep medicines in the original packaging and carry the prescription, ideally in English.")}</li>
            <li>{tr("Narcotic or strong painkillers follow stricter rules; carry a doctor's certificate.")}</li>
            <li>{tr("Medicines for parents or friends in Switzerland count as passing them on to others, which is not allowed.")}</li>
            <li>{tr("Take your regular medicines in hand luggage, with enough for delays.")}</li>
          </ul>
          <p className="mt-3"><a href="https://www.swissmedic.ch/swissmedic/en/home/news/focus/einreise-in-die-schweiz-mit-medikamenten.html" target="_blank" rel="noopener noreferrer" style={link}>swissmedic.ch</a></p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Children born in Switzerland")}</h2>
          <ul className="list-disc pl-5 space-y-2" style={p}>
            <li>{tr("A child with an Indian passport travels like any Indian citizen. Check that the passport is valid for at least six months.")}</li>
            <li>{tr("A child with a Swiss or other foreign passport needs an OCI card or an Indian visa, and an e-Arrival Card.")}</li>
            <li>{tr("Apply for OCI well before the trip; it takes longer than an e-Visa. For a first trip, the e-Visa can be the faster option.")}</li>
            <li>{tr("Children's passports expire quickly. Check every family member's passport before you book.")}</li>
          </ul>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Travelling with children and parents")}</h2>
          <ul className="list-disc pl-5 space-y-2" style={p}>
            <li>{tr("Ask the airline for wheelchair assistance for elderly parents when you book, not at the airport.")}</li>
            <li>{tr("Request a bassinet seat for babies early; they are limited.")}</li>
            <li>{tr("If parents fly back to Switzerland with you on a Schengen visa, check the visa dates match the return flight.")}</li>
            <li>{tr("Pack oral rehydration salts, a thermometer and the children's usual medicines.")}</li>
          </ul>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Coming back: your Swiss permit")}</h2>
          <ul className="list-disc pl-5 space-y-2" style={p}>
            <li>{tr("Carry your passport and your valid Swiss residence permit card. Airlines check both before boarding.")}</li>
            <li>{tr("Holders of a Swiss residence permit are not registered in the EU Entry/Exit System (EES).")}</li>
            <li>{tr("If your permit expires during the trip, apply for renewal before you leave and carry the confirmation. Ask your cantonal migration office whether you need a return visa.")}</li>
            <li>{tr("A long absence can end your permit. C permit holders can ask to keep it for up to four years; in Geneva, for example, the request must be made at the latest six months after leaving.")}</li>
          </ul>
          <p className="mt-3"><a href="https://www.ge.ch/en/announcing-my-departure-ocpm/leave-absence-c-permit" target="_blank" rel="noopener noreferrer" style={link}>ge.ch</a></p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Pre-trip checklist")}</h2>
          <ul className="list-disc pl-5 space-y-2" style={p}>
            <li>{tr("Passports valid for at least six months for everyone")}</li>
            <li>{tr("OCI card or e-Visa for family members without Indian citizenship")}</li>
            <li>{tr("e-Arrival Card for foreign passport holders, within 72 hours before landing")}</li>
            <li>{tr("Valid Swiss residence permit, or renewal confirmation")}</li>
            <li>{tr("Travel insurance and insurer's emergency number")}</li>
            <li>{tr("Medicines with prescriptions, in hand luggage")}</li>
            <li>{tr("Indian SIM or eSIM plan, and UPI or cash for the first days")}</li>
            <li>{tr("List of foods you must not bring back")}</li>
          </ul>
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
      <RelatedGuides paths={["/living/parents-visiting", "/living/indian-passport-renewal-switzerland", "/living/nri-india-matters", "/living/having-a-baby", "/living/permits", "/living/krankenkasse"]} />

    </div>
  );
}
