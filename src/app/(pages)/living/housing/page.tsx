import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";

// Sources (all checked 28 Nov 2026):
//  BFS vacancy count 2026 (press release 10 Sep 2026): https://www.bfs.admin.ch/de/newnsb/kgvqAd91MYZr
//  City of Zurich vacancy count 2026: https://www.stadt-zuerich.ch/web/de/aktuell/medienmitteilungen/2026/08/leichter-anstieg-252-leerwohnungen-in-zuerich.html
//  Swiss Code of Obligations (CO, SR 220), version 1 Oct 2026: https://www.fedlex.admin.ch/eli/cc/27/317_321_377/en
//    arts. 256a, 257a, 257b, 257e, 264, 266a, 266c, 266l, 266m, 267a, 270, 270a, 270b, 273
//  BWO reference interest rate: https://www.bwo.admin.ch/de/referenzzinssatz
//  BWO conciliation authorities: https://www.bwo.admin.ch/bwo/de/home/mietrecht/schlichtungsbehoerden.html
//  Canton of Zurich, housing for newcomers: https://www.zh.ch/de/migration-integration/willkommen/deutsch/wohnen.html
//  City of Zurich, rules for municipal flats: https://www.stadt-zuerich.ch/de/lebenslagen/wohnen/mietbedingungen.html
//  Canton of Geneva, housing for newcomers: https://www.ge.ch/bienvenue-canton-geneve/logement
//  Canton of Basel-Stadt, ordering a debt-collection extract: https://www.bs.ch/themen/persoenliches-und-wohnen/wohnen/betreibungsregisterauszug-bestellen
//  City of Bern, housing: https://www.bern.ch/themen/wohnen
//  Canton of Vaud, housing: https://www.vd.ch/territoire-et-construction/logement
//  EasyGov debt-collection / credit report e-service: https://debtcollection.easygov.swiss/
//  Fribourg cantonal police, rental-scam warning: https://www.fr.ch/de/sjsd/pol/news/betruegerische-anzeigen-fuer-mietwohnungen
//  Federal Office of Justice, Lex Koller FAQ (PDF): https://www.bj.admin.ch/dam/de/sd-web/4c4DJ25jQFCr/faq-lex-koller-d.pdf
//  Swiss Bankers Association, minimum mortgage requirements (FINMA-recognised, 2023): https://www.swissbanking.ch/_Resources/Persistent/4/c/e/9/4ce9b64ef2ab274c3ee85006e7b63b3c60b1a2ee/2023_Mindestanforderungen_DE.pdf
//  ESTV, change of system for taxing home ownership: https://www.estv.admin.ch/de/systemwechsel-bei-der-wohneigentumsbesteuerung
//  Wohnbaugenossenschaften Schweiz: https://www.wbg-schweiz.ch/

const CHECKED = "28 November 2026";
const CO = "https://www.fedlex.admin.ch/eli/cc/27/317_321_377/en";
const BFS = "https://www.bfs.admin.ch/de/newnsb/kgvqAd91MYZr";
const BWO_RATE = "https://www.bwo.admin.ch/de/referenzzinssatz";
const BWO_SCHLICHTUNG = "https://www.bwo.admin.ch/bwo/de/home/mietrecht/schlichtungsbehoerden.html";
const ZH_NEW = "https://www.zh.ch/de/migration-integration/willkommen/deutsch/wohnen.html";
const ZH_CITY_VAC = "https://www.stadt-zuerich.ch/web/de/aktuell/medienmitteilungen/2026/08/leichter-anstieg-252-leerwohnungen-in-zuerich.html";
const ZH_CITY_FLATS = "https://www.stadt-zuerich.ch/de/lebenslagen/wohnen/mietbedingungen.html";
const GE_NEW = "https://www.ge.ch/bienvenue-canton-geneve/logement";
const BS_EXTRACT = "https://www.bs.ch/themen/persoenliches-und-wohnen/wohnen/betreibungsregisterauszug-bestellen";
const BE_CITY = "https://www.bern.ch/themen/wohnen";
const VD = "https://www.vd.ch/territoire-et-construction/logement";
const EASYGOV = "https://debtcollection.easygov.swiss/";
const FR_POLICE = "https://www.fr.ch/de/sjsd/pol/news/betruegerische-anzeigen-fuer-mietwohnungen";
const LEX_KOLLER = "https://www.bj.admin.ch/dam/de/sd-web/4c4DJ25jQFCr/faq-lex-koller-d.pdf";
const SBVG = "https://www.swissbanking.ch/_Resources/Persistent/4/c/e/9/4ce9b64ef2ab274c3ee85006e7b63b3c60b1a2ee/2023_Mindestanforderungen_DE.pdf";
const ESTV_EMW = "https://www.estv.admin.ch/de/systemwechsel-bei-der-wohneigentumsbesteuerung";
const ESTV_CALC = "https://swisstaxcalculator.estv.admin.ch/";
const WBG = "https://www.wbg-schweiz.ch/";
const MV = "https://www.mieterverband.ch/";
const ASLOCA = "https://www.asloca.ch/";
const SBB = "https://www.sbb.ch/en";

export const metadata: Metadata = {
  title: "How to Find an Apartment in Switzerland (2026): Guide for Indians",
  description:
    "Find a flat in Switzerland: vacancy rate 0.93%, where to search, the rental dossier and Betreibungsauszug, deposit max 3 months, notice periods, scams and tenant help.",
  keywords: [
    "how to find an apartment in switzerland",
    "apartment hunting zurich indian",
    "rental dossier switzerland",
    "betreibungsauszug",
    "rental deposit switzerland 3 months",
    "notice period apartment switzerland",
    "reference interest rate rent reduction",
    "lex koller b permit buy apartment",
    "housing switzerland indian expat",
  ],
  alternates: { canonical: "https://indiaspora.ch/living/housing" },
};

const card = "glass rounded-2xl p-6";
const h2 = "text-2xl font-bold mb-4";
const linkStyle = { color: "var(--in)", fontWeight: 600 } as const;

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={linkStyle}>
      {children}
    </a>
  );
}

const PLAN: { t: string; d: React.ReactNode }[] = [
  { t: "Book temporary housing first", d: <>With a national vacancy rate below 1%, plan a furnished or serviced stay for your first weeks so you can search without pressure. Ask your employer whether relocation support is part of your contract.</> },
  { t: "Fix your budget", d: <>Rent is quoted net plus accessory charges (Nebenkosten). Accessory charges are payable only if specifically agreed in the lease (CO art. 257a). Compare the gross amount.</> },
  { t: "Choose 2–3 target areas", d: <>Check the commute on the <A href={SBB}>SBB timetable</A>, compare income tax between communes with the <A href={ESTV_CALC}>ESTV tax calculator</A>, and look at schools (<Link href="/living/education" style={linkStyle}>education guide</Link>), Indian groceries (<Link href="/food/grocery" style={linkStyle}>grocery list</Link>) and temples (<Link href="/community/spiritual" style={linkStyle}>spiritual centres</Link>).</> },
  { t: "Prepare your dossier before searching", d: <>Permit copy, salary proof, a recent debt-collection extract, a short cover letter. See the checklist below.</> },
  { t: "Order your Betreibungsauszug", d: <>From the debt-collection office (Betreibungsamt) of your commune, online or at the counter. As a new arrival you will have no entries, which is what landlords want to see.</> },
  { t: "Set up search alerts", d: <>Save searches on several portals and on cooperative websites so you hear about new listings the same day.</> },
  { t: "View and apply on the spot", d: <>Bring printed dossiers to viewings; many landlords accept the application form there or online the same day.</> },
  { t: "Check the lease before signing", d: <>Notice period, termination dates, rent, accessory charges, and the deposit (max. three months' rent, CO art. 257e).</> },
  { t: "Pay the deposit into a blocked account", d: <>The landlord must deposit cash security in a bank account in your name (CO art. 257e). Never wire money to a private account before you have seen the flat and signed.</> },
  { t: "Move in: protocol, register, insure", d: <>Insist on a written handover protocol, photograph everything, register with your new commune (in canton Zurich within two weeks of moving in), and consider household contents and liability insurance (<Link href="/living/insurance" style={linkStyle}>insurance guide</Link>).</> },
];

const DOSSIER: string[] = [
  "Completed application form of the property manager (Bewerbungsformular / formulaire d'inscription)",
  "Short cover letter: who will live there, employer, why this flat",
  "Copy of passport and Swiss residence permit (or the permit confirmation if the card is not issued yet)",
  "Current debt-collection extract (Betreibungsregisterauszug / extrait du registre des poursuites)",
  "Salary proof: recent payslips or your Swiss employment contract",
  "References (e.g. previous landlord or employer contact)",
  "Geneva additionally lists an official residence certificate from the cantonal population office and liability / household insurance",
];

const RULES: [string, string, string][] = [
  ["Rental deposit", "Max. three months' rent for residential leases; cash must be deposited in a bank account in the tenant's name. The bank releases it only with both parties' consent or a court decision; one year after the lease ends, you can ask the bank directly if the landlord has brought no claim.", "CO art. 257e"],
  ["Accessory charges (Nebenkosten)", "Payable only if specifically agreed. They are actual outlays such as heating, hot water and operating costs; you may inspect the documentation on request.", "CO arts. 257a–257b"],
  ["Previous handover report", "If a report was made when the previous tenant left, you can ask to see it at move-in, and you can ask for the previous rent.", "CO art. 256a"],
  ["Handover at move-out", "The landlord must inspect the flat and notify you immediately of defects you are liable for; otherwise he loses those claims (except hidden defects).", "CO art. 267a"],
  ["Notice period (residential)", "Three months, to a termination date fixed by local custom; where there is no local custom, at the end of a three-month lease period. The contract can agree longer periods or other dates.", "CO arts. 266a, 266c"],
  ["Late notice", "If the notice period or termination date is not observed, notice takes effect at the next termination date.", "CO art. 266a para. 2"],
  ["Form of notice", "Must be in writing. A landlord must use the canton's official form.", "CO art. 266l"],
  ["Family home", "If the flat is the family residence, one spouse cannot terminate without the express consent of the other.", "CO art. 266m"],
  ["Leaving early", "You are released only if you propose an acceptable, solvent replacement tenant willing to take over the lease on the same terms; otherwise rent is owed until the lease could end.", "CO art. 264"],
  ["Challenging the initial rent", "Within 30 days of taking possession, at the conciliation authority, if you signed because of personal hardship or the local housing market, or if the rent is significantly higher than the previous rent.", "CO art. 270"],
  ["Requesting a rent reduction", "In writing to the landlord, e.g. after a fall in the reference rate; the landlord has 30 days to answer, then you may go to the conciliation authority within 30 days.", "CO art. 270a"],
  ["Challenging a rent increase", "Within 30 days of receiving the notice of increase, at the conciliation authority.", "CO art. 270b"],
  ["Challenging a termination", "Within 30 days of receiving the landlord's notice, at the conciliation authority (also to request an extension).", "CO art. 273"],
];

const CITIES: { name: string; facts: React.ReactNode[]; href: string; label: string }[] = [
  {
    name: "Zurich",
    href: ZH_NEW,
    label: "Canton of Zurich: housing for newcomers",
    facts: [
      <>On 1 June 2026 the city had 252 empty flats, 0.11% of its housing stock (<A href={ZH_CITY_VAC}>Stadt Zürich</A>).</>,
      <>The canton advises that applications usually need a cover letter, a current debt-collection extract, references or payslips, and that you must register with your new commune within two weeks of moving in.</>,
      <>Non-profit (gemeinnützige) flats with lower rents exist alongside the regular market. City-owned flats have occupancy and income rules, e.g. rooms minus one = minimum number of occupants (<A href={ZH_CITY_FLATS}>rules for municipal flats</A>).</>,
    ],
  },
  {
    name: "Geneva",
    href: GE_NEW,
    label: "Canton of Geneva: where to look for housing",
    facts: [
      <>The canton lists the documents needed: an official residence certificate from the cantonal population office, a debt-collection extract, and liability / household insurance.</>,
      <>Staff of international organisations, missions and NGOs can contact the Centre d'Accueil de la Genève Internationale (CAGI); students the University of Geneva housing office.</>,
      <>Usually water and heating are part of the charges included in the rent; electricity and gas are paid directly to SIG.</>,
    ],
  },
  {
    name: "Basel",
    href: BS_EXTRACT,
    label: "Basel-Stadt: order a debt-collection extract",
    facts: [
      <>The extract shows all debt collections of the last five years and any existing loss certificates.</>,
      <>It costs CHF 17, or CHF 18 including delivery by post or electronically. Order at the counter (Aeschenvorstadt 56, no appointment) or online.</>,
    ],
  },
  {
    name: "Bern",
    href: BE_CITY,
    label: "City of Bern: housing",
    facts: [
      <>The city administration rents out its own properties (flats, but also hobby rooms, offices and parking); current offers are listed under "Mietobjekt suchen".</>,
      <>The city's page links to advice from the conciliation authority on tenancy matters.</>,
    ],
  },
  {
    name: "Lausanne / Vaud",
    href: VD,
    label: "Canton of Vaud: housing",
    facts: [
      <>The canton's housing portal covers tenancy law in Vaud (droit du bail), housing aids, public-utility housing (LUP) and support for housing cooperatives.</>,
      <>Tenant advice in French-speaking Switzerland: <A href={ASLOCA}>ASLOCA</A>.</>,
    ],
  },
];

const RESOURCES: { group: string; items: [string, string, string][] }[] = [
  {
    group: "Official information",
    items: [
      ["Swiss Code of Obligations (tenancy law, arts. 253 ff.)", "The legal text on deposits, notice, rent challenges", CO],
      ["Federal Statistical Office: vacancy count 2026", "National vacancy rate and number of empty flats", BFS],
      ["Federal Office for Housing (BWO): reference interest rate", "Current rate and publication dates", BWO_RATE],
      ["Federal Office of Justice: Lex Koller FAQ", "Buying property as a foreign national", LEX_KOLLER],
      ["ESTV: abolition of imputed rental value", "Status of the reform of home-ownership taxation", ESTV_EMW],
    ],
  },
  {
    group: "Tools & calculators",
    items: [
      ["ESTV tax calculator", "Compare income tax between communes", ESTV_CALC],
      ["SBB timetable", "Check commute times from a potential address", SBB],
      ["Homegate", "Rental listings portal", "https://www.homegate.ch/en"],
      ["ImmoScout24", "Rental listings portal", "https://www.immoscout24.ch/en"],
      ["Flatfox", "Rental listings portal", "https://flatfox.ch/en/"],
      ["Comparis", "Property search across listings", "https://en.comparis.ch/immobilien/default"],
      ["Newhome", "Rental listings portal", "https://www.newhome.ch/en"],
      ["WGZimmer", "Rooms in shared flats", "https://www.wgzimmer.ch/en/"],
    ],
  },
  {
    group: "Forms & how to apply",
    items: [
      ["EasyGov: credit report / debt collection", "Federal e-service to request debt-collection information online", EASYGOV],
      ["Basel-Stadt: order a debt-collection extract", "Fees, counter and online form", BS_EXTRACT],
      ["Wohnbaugenossenschaften Schweiz", "Umbrella body of housing cooperatives", WBG],
    ],
  },
  {
    group: "Contacts by canton / city",
    items: [
      ["Canton of Zurich", "Housing information for newcomers", ZH_NEW],
      ["City of Zurich", "Rules for renting municipal flats", ZH_CITY_FLATS],
      ["Canton of Geneva", "Where to look, documents needed", GE_NEW],
      ["City of Bern", "Municipal rentals and conciliation advice", BE_CITY],
      ["Canton of Vaud", "Housing policy, tenancy law, cooperatives", VD],
      ["Conciliation authorities (BWO)", "Address list of all cantonal rental conciliation authorities", BWO_SCHLICHTUNG],
    ],
  },
  {
    group: "Help & advice",
    items: [
      ["Mieterinnen- und Mieterverband", "Tenants' association (German-speaking Switzerland)", MV],
      ["ASLOCA", "Tenants' association (French-speaking Switzerland)", ASLOCA],
      ["Fribourg cantonal police: rental scams", "How to recognise fake rental adverts", FR_POLICE],
    ],
  },
];

const PAGE_FAQS: Faq[] = [
  { q: "How hard is it to find an apartment in Switzerland?", a: "Hard in the cities. On 1 June 2026 the national vacancy rate was 0.93% (45,493 empty dwellings), according to the Federal Statistical Office. The city of Zurich had only 0.11%. Prepare your dossier first and apply fast." },
  { q: "What is a Betreibungsauszug and where do I get it?", a: "It is an extract from the debt-collection register showing debt collections of the last five years and loss certificates. You order it from the Betreibungsamt of your commune, at the counter or online; in Basel-Stadt it costs CHF 17 (CHF 18 with delivery). The federal EasyGov portal also offers an online request." },
  { q: "How much deposit can a landlord ask for?", a: "For a residential lease, at most three months' rent. Cash must be paid into a bank account in your name, not to the landlord (CO art. 257e)." },
  { q: "How do I end my lease?", a: "In writing, with three months' notice to a termination date fixed by local custom, unless your contract says longer (CO arts. 266a, 266c, 266l). If the flat is the family home, your spouse must also consent (art. 266m). To leave earlier you must propose an acceptable, solvent replacement tenant (art. 264)." },
  { q: "Can I get my rent reduced?", a: "If the reference interest rate falls below the rate your rent is based on, you can request a reduction in writing; the landlord has 30 days to reply, then you may go to the conciliation authority (CO art. 270a). The current reference rate is 1.25%, unchanged on 2 September 2026; next publication 1 December 2026 (BWO)." },
  { q: "Can I join a housing cooperative on a B permit?", a: "Possibly not. The Federal Office of Justice states that buying a share in a housing cooperative as a condition for renting is generally subject to Lex Koller authorisation for 'persons abroad' (e.g. non-EU nationals with a B permit) and is not permissible for lack of a ground for authorisation. C permit holders are not 'persons abroad'. Ask the cooperative." },
  { q: "Can I buy an apartment in Switzerland as an Indian?", a: "With a C permit you are not a 'person abroad' under Lex Koller. With a B permit you may buy, without authorisation, one home at your legal and actual place of residence, in your own name, and you must live in it yourself: renting it out is not allowed." },
  { q: "How much equity do I need for a mortgage?", a: "Under the FINMA-recognised self-regulation of the Swiss Bankers Association, at least 10% of the lending value must come from own funds that are not from the 2nd pillar, and the mortgage must be amortised to two thirds of the lending value within 15 years. Banks may require more." },
];

export default function HousingPage() {
  const howLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to find an apartment in Switzerland",
    step: PLAN.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.t })),
  };
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howLd) }} />
      <PageHeader
        title="How to Find an Apartment in Switzerland"
        subtitle="A step-by-step guide for Indians arriving in Switzerland: the market, the dossier, your lease rights, scams to avoid, and what changes when you stay long term."
        badge="Housing Guide"
        gradient="from-blue-500 to-indigo-500"
        heroImage="/images/heroes/living-housing.webp"
        heroImageAlt="Apartment buildings in Switzerland"
        heroImagePosition="center 45%"
        breadcrumbs={[{ label: "Living", href: "/living" }, { label: "Housing" }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
        {/* In short */}
        <section className={card} aria-labelledby="short">
          <h2 id="short" className={h2} style={{ color: "var(--text)" }}>In short</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Flats are scarce: the national vacancy rate on 1 June 2026 was <strong>0.93%</strong> (<A href={BFS}>BFS</A>). Start in temporary housing.</li>
            <li>Landlords expect a <strong>dossier</strong>: permit, salary proof, a recent <strong>debt-collection extract</strong> (Betreibungsauszug) and a cover letter.</li>
            <li>The deposit is capped at <strong>three months' rent</strong> and goes into a <strong>bank account in your name</strong> (<A href={CO}>CO art. 257e</A>).</li>
            <li>Standard notice is <strong>three months</strong> to a local termination date, in writing (CO arts. 266c, 266l).</li>
            <li><strong>Never pay</strong> before you have seen the flat and signed a lease.</li>
            <li>Disputes go to the free cantonal <strong>conciliation authority</strong>; tenants' associations give advice.</li>
          </ul>
        </section>

        {/* Market */}
        <section aria-labelledby="market">
          <h2 id="market" className={h2} style={{ color: "var(--text)" }}>How the Swiss rental market works</h2>
          <div className={card + " space-y-3"}>
            <p>The Federal Statistical Office counted <strong>45,493 empty dwellings</strong> on 1 June 2026, a vacancy rate of <strong>0.93%</strong> — below 1% (<A href={BFS}>BFS, 10 Sep 2026</A>). In the city of Zurich the rate was <strong>0.11%</strong> (252 flats) (<A href={ZH_CITY_VAC}>Stadt Zürich</A>).</p>
            <p>In practice this means many applicants per flat, and landlords or property managers (Verwaltung / régie) pick the most complete, reliable dossier. Plan for a furnished, temporary stay for your first weeks, and check whether your employer offers relocation support.</p>
            <p>Besides private landlords, there are <strong>housing cooperatives</strong> (Wohnbaugenossenschaften) and non-profit housing with lower, cost-based rents. Their umbrella body <A href={WBG}>Wohnbaugenossenschaften Schweiz</A> has almost 1,300 member organisations with over 174,000 flats. See the B permit caveat in the FAQ.</p>
          </div>
        </section>

        {/* Plan */}
        <section aria-labelledby="plan">
          <h2 id="plan" className={h2} style={{ color: "var(--text)" }}>Apartment search plan: 10 steps</h2>
          <ol className="space-y-3">
            {PLAN.map((s, i) => (
              <li key={s.t} className="glass rounded-2xl p-5 flex gap-4">
                <span className="font-bold text-lg tabular-nums" style={{ color: "var(--in)" }}>{i + 1}</span>
                <div>
                  <p className="font-semibold" style={{ color: "var(--text)" }}>{s.t}</p>
                  <p>{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Where to look */}
        <section aria-labelledby="where">
          <h2 id="where" className={h2} style={{ color: "var(--text)" }}>Where to look</h2>
          <div className={card + " space-y-3"}>
            <p><strong>Listing portals</strong> (tools, in no order): <A href="https://www.homegate.ch/en">Homegate</A>, <A href="https://www.immoscout24.ch/en">ImmoScout24</A>, <A href="https://flatfox.ch/en/">Flatfox</A>, <A href="https://en.comparis.ch/immobilien/default">Comparis</A>, <A href="https://www.newhome.ch/en">Newhome</A>; rooms in shared flats on <A href="https://www.wgzimmer.ch/en/">WGZimmer</A>. Many listings appear on several portals.</p>
            <p><strong>Cooperatives and non-profit housing:</strong> apply directly on each cooperative's site; start from <A href={WBG}>Wohnbaugenossenschaften Schweiz</A>. Cities such as <A href={ZH_CITY_FLATS}>Zurich</A> and <A href={BE_CITY}>Bern</A> rent out their own flats.</p>
            <p><strong>Newspapers and agencies:</strong> the canton of Zurich notes that offers are found mainly online, in (local) newspapers or through agencies (<A href={ZH_NEW}>zh.ch</A>); Geneva lists agencies, régies and newspaper property supplements (<A href={GE_NEW}>ge.ch</A>).</p>
            <p><strong>Temporary / furnished:</strong> serviced apartments, furnished lets and room rentals bridge the first weeks. Note that furnished rooms can be terminated with only two weeks' notice to the end of a one-month period (CO art. 266e).</p>
            <p><strong>Employer relocation services:</strong> if your contract includes them, they can help with viewings and paperwork.</p>
          </div>
        </section>

        {/* Choosing where */}
        <section aria-labelledby="choose">
          <h2 id="choose" className={h2} style={{ color: "var(--text)" }}>Choosing where to live</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className={card}><p className="font-semibold" style={{ color: "var(--text)" }}>Commute</p><p>Check door-to-door times on the <A href={SBB}>SBB timetable</A>. A suburb on a fast train line can beat a central flat on price.</p></div>
            <div className={card}><p className="font-semibold" style={{ color: "var(--text)" }}>Tax</p><p>Income tax differs between communes and cantons. Compare with the official <A href={ESTV_CALC}>ESTV tax calculator</A>; see also our <Link href="/living/taxes" style={linkStyle}>tax guide</Link>.</p></div>
            <div className={card}><p className="font-semibold" style={{ color: "var(--text)" }}>Schools</p><p>Your address determines your commune and its schools. See the <Link href="/living/education" style={linkStyle}>education guide</Link>.</p></div>
            <div className={card}><p className="font-semibold" style={{ color: "var(--text)" }}>Community</p><p>Find <Link href="/food/grocery" style={linkStyle}>Indian groceries</Link> and <Link href="/community/spiritual" style={linkStyle}>temples and spiritual centres</Link> near your shortlist.</p></div>
          </div>
        </section>

        {/* Dossier */}
        <section aria-labelledby="dossier">
          <h2 id="dossier" className={h2} style={{ color: "var(--text)" }}>Your application dossier: checklist</h2>
          <div className={card + " space-y-3"}>
            <ul className="space-y-2">
              {DOSSIER.map(d => (
                <li key={d} className="flex gap-3"><span aria-hidden style={{ color: "var(--in)" }}>☐</span>{d}</li>
              ))}
            </ul>
            <p><strong>About the Betreibungsauszug:</strong> it shows all debt collections against you in the last five years and any loss certificates. Order it from the Betreibungsamt of the commune where you live — at the counter or online. Example: Basel-Stadt charges CHF 17 (CHF 18 with delivery) (<A href={BS_EXTRACT}>bs.ch</A>). The federal <A href={EASYGOV}>EasyGov</A> e-service also lets private individuals request debt-collection information online. Fees differ by canton.</p>
            <p><strong>Insurance:</strong> household contents and private liability insurance are not compulsory in canton Zurich but recommended (<A href={ZH_NEW}>zh.ch</A>); Geneva lists liability / household insurance among the documents for getting a flat (<A href={GE_NEW}>ge.ch</A>). See our <Link href="/living/insurance" style={linkStyle}>insurance guide</Link>.</p>
            <p><strong>Apply fast:</strong> keep a PDF of the full dossier on your phone, and printed copies for viewings.</p>
          </div>
        </section>

        {/* Lease rules table */}
        <section aria-labelledby="rules">
          <h2 id="rules" className={h2} style={{ color: "var(--text)" }}>Key lease rules and their legal source</h2>
          <div className="glass rounded-2xl p-2" style={{ overflowX: "auto" }}>
            <table className="w-full text-left text-sm" style={{ fontVariantNumeric: "tabular-nums", minWidth: 560 }}>
              <thead>
                <tr style={{ color: "var(--text)" }}>
                  <th className="p-3">Topic</th><th className="p-3">Rule</th><th className="p-3">Source</th>
                </tr>
              </thead>
              <tbody>
                {RULES.map(([t, r, s]) => (
                  <tr key={t} style={{ borderTop: "1px solid var(--border, rgba(127,127,127,.2))" }}>
                    <td className="p-3 font-semibold align-top" style={{ color: "var(--text)" }}>{t}</td>
                    <td className="p-3 align-top">{r}</td>
                    <td className="p-3 align-top whitespace-nowrap"><A href={CO}>{s}</A></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs" style={{ color: "var(--text-3)" }}>Termination dates fixed by "local custom" differ by canton and commune; check your lease and ask your conciliation authority. Cantons may enact further rules on deposits (CO art. 257e para. 4).</p>
        </section>

        {/* Handover and reference rate */}
        <section aria-labelledby="handover">
          <h2 id="handover" className={h2} style={{ color: "var(--text)" }}>Handover protocol, reference rate and utilities</h2>
          <div className={card + " space-y-3"}>
            <p><strong>Handover protocol (Übergabeprotokoll / état des lieux):</strong> at move-in, list every existing defect in writing and photograph each room. You can ask to see the previous tenant's move-out report (CO art. 256a). At move-out the landlord must inspect and immediately report defects you are liable for (art. 267a).</p>
            <p><strong>Reference interest rate:</strong> rent changes in a running lease are linked to the mortgage reference rate published by the Federal Office for Housing. It is <strong>1.25%</strong> (valid since 2 Sep 2025, unchanged on 2 Sep 2026); the next publication is on <strong>1 December 2026</strong>. A 0.25-point rise allows a rent increase of up to 3% (<A href={BWO_RATE}>BWO</A>). The reference rate your rent is based on is often stated in the lease.</p>
            <p><strong>Accessory charges (Nebenkosten / charges):</strong> only payable if agreed; they cover actual costs like heating, hot water and operating costs, and you may inspect the bills (CO arts. 257a–257b). In Geneva, water and heating are usually in the charges, while electricity and gas are paid directly to SIG (<A href={GE_NEW}>ge.ch</A>).</p>
          </div>
        </section>

        {/* Scams */}
        <section aria-labelledby="scams">
          <h2 id="scams" className={h2} style={{ color: "var(--text)" }}>Rental scams: warning signs</h2>
          <div className={card + " space-y-2"}>
            <p>The Fribourg cantonal police warns of fake rental adverts using photos from real listings, often with a very attractive rent and a story such as the owner leaving Switzerland (<A href={FR_POLICE}>Kantonspolizei Freiburg</A>). Their warning signs:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>The rent is too good to be true.</li>
              <li>You are asked to pay without having seen the flat.</li>
              <li>Payment is to go through a money-transfer service — walk away.</li>
              <li>The landlord lives abroad or cannot be clearly identified.</li>
            </ul>
            <p>Report fake adverts to the website and file a complaint with the police. Remember: a legitimate deposit goes into a bank account in your name (CO art. 257e).</p>
          </div>
        </section>

        {/* Tenant help */}
        <section aria-labelledby="help">
          <h2 id="help" className={h2} style={{ color: "var(--text)" }}>Where tenants get help</h2>
          <div className={card + " space-y-3"}>
            <p><strong>Conciliation authority (Schlichtungsbehörde / commission de conciliation):</strong> before a rental dispute goes to court, a conciliation attempt takes place. For residential leases the authority has an independent chair plus tenant and landlord representatives (<A href={BWO_SCHLICHTUNG}>BWO</A>, which also publishes the address list of all authorities). Deadlines are short — usually 30 days (see the table).</p>
            <p><strong>Tenants' associations:</strong> <A href={MV}>Mieterinnen- und Mieterverband</A> (German-speaking Switzerland) and <A href={ASLOCA}>ASLOCA</A> (French-speaking Switzerland) advise members. See also our <Link href="/living/legal" style={linkStyle}>legal help guide</Link>.</p>
          </div>
        </section>

        {/* City quick tips */}
        <section aria-labelledby="cities">
          <h2 id="cities" className={h2} style={{ color: "var(--text)" }}>City quick tips (official sources)</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {CITIES.map(c => (
              <div key={c.name} className={card}>
                <p className="font-bold mb-2" style={{ color: "var(--text)" }}>{c.name}</p>
                <ul className="list-disc pl-5 space-y-1">{c.facts.map((f, i) => <li key={i}>{f}</li>)}</ul>
                <p className="mt-2 text-xs"><A href={c.href}>{c.label} →</A></p>
              </div>
            ))}
          </div>
        </section>

        {/* Long-term */}
        <section aria-labelledby="longterm">
          <h2 id="longterm" className={h2} style={{ color: "var(--text)" }}>Already renting, or thinking of buying</h2>
          <div className="space-y-4">
            <div className={card}>
              <p className="font-semibold" style={{ color: "var(--text)" }}>Rent reduction when the reference rate falls</p>
              <p>Check which reference rate your rent is based on (often in the lease). If the current rate is lower, send a written request, best by registered mail. The landlord must respond within 30 days; if he refuses or does not answer, you can apply to the conciliation authority within 30 days (<A href={BWO_RATE}>BWO</A>, <A href={CO}>CO art. 270a</A>).</p>
            </div>
            <div className={card}>
              <p className="font-semibold" style={{ color: "var(--text)" }}>Rent increase received?</p>
              <p>You can challenge it as unfair at the conciliation authority within 30 days of receipt. The same applies to other one-sided changes, such as reduced services or new accessory charges (CO art. 270b).</p>
            </div>
            <div className={card}>
              <p className="font-semibold" style={{ color: "var(--text)" }}>Moving out</p>
              <p>Give written notice in time (three months to a local termination date, or as your lease says; spouse's consent for the family home). Want to leave earlier? Propose an acceptable, solvent replacement tenant who takes over on the same terms (CO art. 264). Attend the handover inspection; the landlord must report defects immediately (art. 267a). Your deposit can be claimed from the bank one year after the lease ends if no claim has been brought (art. 257e).</p>
            </div>
            <div className={card}>
              <p className="font-semibold" style={{ color: "var(--text)" }}>Moving to another commune</p>
              <p>Deregister at your old commune and register at the new one. In canton Zurich you have two weeks after moving in to register (<A href={ZH_NEW}>zh.ch</A>). Your tax commune and school may change too. See <Link href="/living/first-30-days" style={linkStyle}>first 30 days</Link> and <Link href="/living/permits" style={linkStyle}>permits</Link>.</p>
            </div>
            <div className={card}>
              <p className="font-semibold" style={{ color: "var(--text)" }}>Buying property as an Indian national (Lex Koller)</p>
              <div style={{ overflowX: "auto" }}>
                <table className="w-full text-left text-sm mt-2" style={{ minWidth: 480 }}>
                  <thead><tr style={{ color: "var(--text)" }}><th className="p-2">Your permit</th><th className="p-2">What the Federal Office of Justice says</th></tr></thead>
                  <tbody>
                    <tr style={{ borderTop: "1px solid var(--border, rgba(127,127,127,.2))" }}><td className="p-2 font-semibold align-top">C permit</td><td className="p-2">Not a "person abroad": you can buy like a Swiss resident, no authorisation needed.</td></tr>
                    <tr style={{ borderTop: "1px solid var(--border, rgba(127,127,127,.2))" }}><td className="p-2 font-semibold align-top">B permit</td><td className="p-2">You may buy one home (house or apartment) at your legal and actual place of residence without authorisation, in your own name only. You must live in it; renting it out, even partly, is not allowed. Building land is allowed if construction starts within about a year. A cooperative share required to rent a flat generally needs authorisation and is not permissible.</td></tr>
                    <tr style={{ borderTop: "1px solid var(--border, rgba(127,127,127,.2))" }}><td className="p-2 font-semibold align-top">Moving later</td><td className="p-2">If you move after buying a main home, you generally do not have to sell it; you may then use it as a second home or rent it out — unless you never intended to live in it.</td></tr>
                    <tr style={{ borderTop: "1px solid var(--border, rgba(127,127,127,.2))" }}><td className="p-2 font-semibold align-top">Spouse is Swiss</td><td className="p-2">Does not change your own status as a "person abroad".</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs">Source: <A href={LEX_KOLLER}>Federal Office of Justice, Lex Koller FAQ</A>. Owning property does not give a right to a residence permit.</p>
            </div>
            <div className={card}>
              <p className="font-semibold" style={{ color: "var(--text)" }}>Mortgage basics</p>
              <p>Swiss Bankers Association guidelines, recognised by FINMA as a minimum standard (2023 version): at least <strong>10%</strong> of the lending value must be own funds <strong>not from the 2nd pillar</strong> (pension fund withdrawal or pledge); any gap between a higher price and a lower lending value must also be paid from non-pension own funds; the mortgage must be <strong>amortised to two thirds</strong> of the lending value within <strong>15 years</strong>, linearly (<A href={SBVG}>SBVg guidelines</A>). Banks can set stricter conditions.</p>
            </div>
            <div className={card}>
              <p className="font-semibold" style={{ color: "var(--text)" }}>Imputed rental value (Eigenmietwert)</p>
              <p>On 28 September 2025 voters accepted the reform of home-ownership taxation (57.7% yes), which abolishes the imputed rental value and limits related deductions. The Federal Council decides the date of entry into force (<A href={ESTV_EMW}>ESTV</A>). Until then, owner-occupiers continue to be taxed under current rules — check the ESTV page for the latest status.</p>
            </div>
          </div>
        </section>

        {/* Tips for Indians */}
        <section className={card} aria-labelledby="tips">
          <h2 id="tips" className={h2} style={{ color: "var(--text)" }}>Tips for Indians: what's different from India</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>No broker-style "token amount": the deposit is capped at three months' rent and sits in a bank account in your name, not with the landlord (CO art. 257e).</li>
            <li>A clean debt-collection extract plays the role of a credit check. Get one as soon as you are registered.</li>
                        <li>Notice is strict: three months to fixed local dates, and must be in writing (CO art. 266l).</li>
            <li>For rent disputes, the conciliation authority is the first step before any court (BWO).</li>
          </ul>
        </section>

        {/* Mistakes */}
        <section className={card} aria-labelledby="mistakes">
          <h2 id="mistakes" className={h2} style={{ color: "var(--text)" }}>Common mistakes to avoid</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Paying a deposit or first rent before viewing and signing.</li>
            <li>Starting the search without a ready dossier.</li>
            <li>Skipping the move-in protocol and photos.</li>
            <li>Missing a 30-day deadline to challenge the initial rent, an increase or a termination.</li>
            <li>Giving notice on the wrong date — it then only takes effect at the next termination date (CO art. 266a).</li>
            <li>Assuming a B permit lets you buy a cooperative share or a rental investment flat (Lex Koller).</li>
          </ul>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-10 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
        {/* Useful resources */}
        <section aria-labelledby="resources">
          <h2 id="resources" className={h2} style={{ color: "var(--text)" }}>Useful resources</h2>
          <div className="space-y-4">
            {RESOURCES.map(g => (
              <div key={g.group} className={card}>
                <p className="font-bold mb-2" style={{ color: "var(--text)" }}>{g.group}</p>
                <ul className="space-y-1">
                  {g.items.map(([n, d, u]) => (
                    <li key={n}><A href={u}>{n}</A> — {d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Official sources */}
        <section className={card} aria-labelledby="sources">
          <h2 id="sources" className={h2} style={{ color: "var(--text)" }}>Official sources</h2>
          <ul className="list-disc pl-5 space-y-1 break-words">
            {[CO, BFS, ZH_CITY_VAC, BWO_RATE, BWO_SCHLICHTUNG, ZH_NEW, ZH_CITY_FLATS, GE_NEW, BS_EXTRACT, BE_CITY, VD, EASYGOV, FR_POLICE, LEX_KOLLER, SBVG, ESTV_EMW, WBG].map(u => (
              <li key={u}><A href={u}>{u}</A></li>
            ))}
          </ul>
          <p className="mt-3 text-xs" style={{ color: "var(--text-3)" }}>Information checked {CHECKED}. This is general information, not legal advice.</p>
        </section>

        {/* Related */}
        <section aria-labelledby="related">
          <h2 id="related" className={h2} style={{ color: "var(--text)" }}>Related Living guides</h2>
          <div className="flex flex-wrap gap-3">
            {[
              ["/living/first-30-days", "First 30 days"],
              ["/living/permits", "Permits"],
              ["/living/insurance", "Insurance"],
              ["/living/krankenkasse", "Health insurance"],
              ["/living/taxes", "Taxes"],
              ["/living/banking", "Banking"],
              ["/living/education", "Education"],
              ["/living/family", "Family"],
              ["/living/legal", "Legal help"],
            ].map(([h, l]) => (
              <Link key={h} href={h} className="glass rounded-full px-4 py-2" style={linkStyle}>{l}</Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
