import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import RelatedGuides from "@/components/guide/RelatedGuides";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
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

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("How to Find an Apartment in Switzerland"),
    description:
      tr("Find an apartment in Switzerland: 0.93% vacancy rate, where to search, the rental dossier and Betreibungsauszug, deposits, notice periods and scams."),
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
    alternates: await seoAlternates("/living/housing"),
  };
}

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

type Tr = Awaited<ReturnType<typeof getTr>>;

const getPlan = (tr: Tr): { t: string; d: React.ReactNode }[] => [
  { t: "Book temporary housing first", d: <>{tr("With a national vacancy rate below 1%, plan a furnished or serviced stay for your first weeks so you can search without pressure. Ask your employer whether relocation support is part of your contract.")}</> },
  { t: "Fix your budget", d: <>{tr("Rent is quoted net plus accessory charges (Nebenkosten). Accessory charges are payable only if specifically agreed in the lease (CO art. 257a). Compare the gross amount.")}</> },
  { t: "Choose 2–3 target areas", d: <>{rich(tr("Check the commute on the <link>SBB timetable</link>, compare income tax between communes with the <link2>ESTV tax calculator</link2>, and look at schools (<link3>education guide</link3>), Indian groceries (<link4>grocery list</link4>) and temples (<link5>spiritual centres</link5>)."), { link: (chunk) => <A href={SBB}>{chunk}</A>, link2: (chunk) => <A href={ESTV_CALC}>{chunk}</A>, link3: (chunk) => <Link href={tr.href("/living/education")} style={linkStyle}>{chunk}</Link>, link4: (chunk) => <Link href={tr.href("/food/grocery")} style={linkStyle}>{chunk}</Link>, link5: (chunk) => <Link href={tr.href("/community/spiritual")} style={linkStyle}>{chunk}</Link> })}</> },
  { t: "Prepare your dossier before searching", d: <>{tr("Permit copy, salary proof, a recent debt-collection extract, a short cover letter. See the checklist below.")}</> },
  { t: "Order your Betreibungsauszug", d: <>{tr("From the debt-collection office (Betreibungsamt) of your commune, online or at the counter. As a new arrival you will have no entries, which is what landlords want to see.")}</> },
  { t: "Set up search alerts", d: <>{tr("Save searches on several portals and on cooperative websites so you hear about new listings the same day.")}</> },
  { t: "View and apply on the spot", d: <>{tr("Bring printed dossiers to viewings; many landlords accept the application form there or online the same day.")}</> },
  { t: "Check the lease before signing", d: <>{tr("Notice period, termination dates, rent, accessory charges, and the deposit (max. three months' rent, CO art. 257e).")}</> },
  { t: "Pay the deposit into a blocked account", d: <>{tr("The landlord must deposit cash security in a bank account in your name (CO art. 257e). Never wire money to a private account before you have seen the flat and signed.")}</> },
  { t: "Move in: protocol, register, insure", d: <>{rich(tr("Insist on a written handover protocol, photograph everything, register with your new commune (in canton Zurich within two weeks of moving in), and consider household contents and liability insurance (<link>insurance guide</link>)."), { link: (chunk) => <Link href={tr.href("/living/insurance")} style={linkStyle}>{chunk}</Link> })}</> },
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

const getCities = (tr: Tr): { name: string; facts: React.ReactNode[]; href: string; label: string }[] => [
  {
    name: "Zurich",
    href: ZH_NEW,
    label: "Canton of Zurich: housing for newcomers",
    facts: [
      <>{rich(tr("On 1 June 2026 the city had 252 empty flats, 0.11% of its housing stock (<link>Stadt Zürich</link>)."), { link: (chunk) => <A href={ZH_CITY_VAC}>{chunk}</A> })}</>,
      <>{tr("The canton advises that applications usually need a cover letter, a current debt-collection extract, references or payslips, and that you must register with your new commune within two weeks of moving in.")}</>,
      <>{rich(tr("Non-profit (gemeinnützige) flats with lower rents exist alongside the regular market. City-owned flats have occupancy and income rules, e.g. rooms minus one = minimum number of occupants (<link>rules for municipal flats</link>)."), { link: (chunk) => <A href={ZH_CITY_FLATS}>{chunk}</A> })}</>,
    ],
  },
  {
    name: "Geneva",
    href: GE_NEW,
    label: "Canton of Geneva: where to look for housing",
    facts: [
      <>{tr("The canton lists the documents needed: an official residence certificate from the cantonal population office, a debt-collection extract, and liability / household insurance.")}</>,
      <>{tr("Staff of international organisations, missions and NGOs can contact the Centre d'Accueil de la Genève Internationale (CAGI); students the University of Geneva housing office.")}</>,
      <>{tr("Usually water and heating are part of the charges included in the rent; electricity and gas are paid directly to SIG.")}</>,
    ],
  },
  {
    name: "Basel",
    href: BS_EXTRACT,
    label: "Basel-Stadt: order a debt-collection extract",
    facts: [
      <>{tr("The extract shows all debt collections of the last five years and any existing loss certificates.")}</>,
      <>{tr("It costs CHF 17, or CHF 18 including delivery by post or electronically. Order at the counter (Aeschenvorstadt 56, no appointment) or online.")}</>,
    ],
  },
  {
    name: "Bern",
    href: BE_CITY,
    label: "City of Bern: housing",
    facts: [
      <>{tr("The city administration rents out its own properties (flats, but also hobby rooms, offices and parking); current offers are listed under \"Mietobjekt suchen\".")}</>,
      <>{tr("The city's page links to advice from the conciliation authority on tenancy matters.")}</>,
    ],
  },
  {
    name: "Lausanne / Vaud",
    href: VD,
    label: "Canton of Vaud: housing",
    facts: [
      <>{tr("The canton's housing portal covers tenancy law in Vaud (droit du bail), housing aids, public-utility housing (LUP) and support for housing cooperatives.")}</>,
      <>{rich(tr("Tenant advice in French-speaking Switzerland: <link>ASLOCA</link>."), { link: (chunk) => <A href={ASLOCA}>{chunk}</A> })}</>,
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

export default async function HousingPage() {
  const tr = await getTr();
  const PLAN = getPlan(tr);
  const CITIES = getCities(tr);
  const howLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to find an apartment in Switzerland",
    step: PLAN.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.t })),
  };
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howLd) }} />
      <PageHeader width="4xl"
        title={tr("How to Find an Apartment in Switzerland")}
        subtitle={tr("A step-by-step guide for Indians arriving in Switzerland: the market, the dossier, your lease rights, scams to avoid, and what changes when you stay long term.")}
        badge={tr("Housing Guide")}
        gradient="from-blue-500 to-indigo-500"
        heroImage="/images/heroes/living-housing.webp"
        heroImageAlt={tr("Apartment buildings in Switzerland")}
        heroImagePosition="center 45%"
        breadcrumbs={[{ label: tr("Living"), href: tr.href("/living") }, { label: tr("Housing") }]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-3">
        <p className="text-sm" style={{ color: "var(--text-2)" }}>{rich(tr("See also our guides on <l0>moving from India</l0>."), { l0: (c) => <Link href={tr.href("/living/moving-from-india")} style={{ color: "var(--in)", fontWeight: 600 }}>{c}</Link> })}</p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
        {/* In short */}
        <section className={card} aria-labelledby="short">
          <h2 id="short" className={h2} style={{ color: "var(--text)" }}>{tr("In short")}</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>{rich(tr("Flats are scarce: the national vacancy rate on 1 June 2026 was <b>0.93%</b> (<link>BFS</link>). Start in temporary housing."), { b: (c) => <strong>{c}</strong>, link: (chunk) => <A href={BFS}>{chunk}</A> })}</li>
            <li>{rich(tr("Landlords expect a <b>dossier</b>: permit, salary proof, a recent <b>debt-collection extract</b> (Betreibungsauszug) and a cover letter."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{rich(tr("The deposit is capped at <b>three months' rent</b> and goes into a <b>bank account in your name</b> (<link>CO art. 257e</link>)."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <A href={CO}>{chunk}</A> })}</li>
            <li>{rich(tr("Standard notice is <b>three months</b> to a local termination date, in writing (CO arts. 266c, 266l)."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{rich(tr("<b>Never pay</b> before you have seen the flat and signed a lease."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{rich(tr("Disputes go to the free cantonal <b>conciliation authority</b>; tenants' associations give advice."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          </ul>
        </section>

        {/* Market */}
        <section aria-labelledby="market">
          <h2 id="market" className={h2} style={{ color: "var(--text)" }}>{tr("How the Swiss rental market works")}</h2>
          <div className={card + " space-y-3"}>
            <p>{rich(tr("The Federal Statistical Office counted <b>45,493 empty dwellings</b> on 1 June 2026, a vacancy rate of <b2>0.93%</b2> — below 1% (<link>BFS, 10 Sep 2026</link>). In the city of Zurich the rate was <b3>0.11%</b3> (252 flats) (<link2>Stadt Zürich</link2>)."), { b: (chunk) => <strong>{chunk}</strong>, b2: (c) => <strong>{c}</strong>, link: (chunk) => <A href={BFS}>{chunk}</A>, b3: (c) => <strong>{c}</strong>, link2: (chunk) => <A href={ZH_CITY_VAC}>{chunk}</A> })}</p>
            <p>{tr("In practice this means many applicants per flat, and landlords or property managers (Verwaltung / régie) pick the most complete, reliable dossier. Plan for a furnished, temporary stay for your first weeks, and check whether your employer offers relocation support.")}</p>
            <p>{rich(tr("Besides private landlords, there are <b>housing cooperatives</b> (Wohnbaugenossenschaften) and non-profit housing with lower, cost-based rents. Their umbrella body <link>Wohnbaugenossenschaften Schweiz</link> has almost 1,300 member organisations with over 174,000 flats. See the B permit caveat in the FAQ."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <A href={WBG}>{chunk}</A> })}</p>
          </div>
        </section>

        {/* Plan */}
        <section aria-labelledby="plan">
          <h2 id="plan" className={h2} style={{ color: "var(--text)" }}>{tr("Apartment search plan: 10 steps")}</h2>
          <ol className="space-y-3">
            {PLAN.map((s, i) => (
              <li key={s.t} className="glass rounded-2xl p-5 flex gap-4">
                <span className="font-bold text-lg tabular-nums" style={{ color: "var(--in)" }}>{i + 1}</span>
                <div>
                  <p className="font-semibold" style={{ color: "var(--text)" }}>{tr(s.t)}</p>
                  <p>{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Where to look */}
        <section aria-labelledby="where">
          <h2 id="where" className={h2} style={{ color: "var(--text)" }}>{tr("Where to look")}</h2>
          <div className={card + " space-y-3"}>
            <p>{rich(tr("<b>Listing portals</b> (tools, in no order): <link>Homegate</link>, <link2>ImmoScout24</link2>, <link3>Flatfox</link3>, <link4>Comparis</link4>, <link5>Newhome</link5>; rooms in shared flats on <link6>WGZimmer</link6>. Many listings appear on several portals."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <A href="https://www.homegate.ch/en">{chunk}</A>, link2: (chunk) => <A href="https://www.immoscout24.ch/en">{chunk}</A>, link3: (chunk) => <A href="https://flatfox.ch/en/">{chunk}</A>, link4: (chunk) => <A href="https://en.comparis.ch/immobilien/default">{chunk}</A>, link5: (chunk) => <A href="https://www.newhome.ch/en">{chunk}</A>, link6: (chunk) => <A href="https://www.wgzimmer.ch/en/">{chunk}</A> })}</p>
            <p>{rich(tr("<b>Cooperatives and non-profit housing:</b> apply directly on each cooperative's site; start from <link>Wohnbaugenossenschaften Schweiz</link>. Cities such as <link2>Zurich</link2> and <link3>Bern</link3> rent out their own flats."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <A href={WBG}>{chunk}</A>, link2: (chunk) => <A href={ZH_CITY_FLATS}>{chunk}</A>, link3: (chunk) => <A href={BE_CITY}>{chunk}</A> })}</p>
            <p>{rich(tr("<b>Newspapers and agencies:</b> the canton of Zurich notes that offers are found mainly online, in (local) newspapers or through agencies (<link/>); Geneva lists agencies, régies and newspaper property supplements (<link2/>)."), { b: (chunk) => <strong>{chunk}</strong>, link: () => <A href={ZH_NEW}>zh.ch</A>, link2: () => <A href={GE_NEW}>ge.ch</A> })}</p>
            <p>{rich(tr("<b>Temporary / furnished:</b> serviced apartments, furnished lets and room rentals bridge the first weeks. Note that furnished rooms can be terminated with only two weeks' notice to the end of a one-month period (CO art. 266e)."), { b: (chunk) => <strong>{chunk}</strong> })}</p>
            <p>{rich(tr("<b>Employer relocation services:</b> if your contract includes them, they can help with viewings and paperwork."), { b: (chunk) => <strong>{chunk}</strong> })}</p>
          </div>
        </section>

        {/* Choosing where */}
        <section aria-labelledby="choose">
          <h2 id="choose" className={h2} style={{ color: "var(--text)" }}>{tr("Choosing where to live")}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className={card}><p className="font-semibold" style={{ color: "var(--text)" }}>{tr("Commute")}</p><p>{rich(tr("Check door-to-door times on the <link>SBB timetable</link>. A suburb on a fast train line can beat a central flat on price."), { link: (chunk) => <A href={SBB}>{chunk}</A> })}</p></div>
            <div className={card}><p className="font-semibold" style={{ color: "var(--text)" }}>{tr("Tax")}</p><p>{rich(tr("Income tax differs between communes and cantons. Compare with the official <link>ESTV tax calculator</link>; see also our <link2>tax guide</link2>."), { link: (chunk) => <A href={ESTV_CALC}>{chunk}</A>, link2: (chunk) => <Link href={tr.href("/living/taxes")} style={linkStyle}>{chunk}</Link> })}</p></div>
            <div className={card}><p className="font-semibold" style={{ color: "var(--text)" }}>{tr("Schools")}</p><p>{rich(tr("Your address determines your commune and its schools. See the <link>education guide</link>."), { link: (chunk) => <Link href={tr.href("/living/education")} style={linkStyle}>{chunk}</Link> })}</p></div>
            <div className={card}><p className="font-semibold" style={{ color: "var(--text)" }}>{tr("Community")}</p><p>{rich(tr("Find <link>Indian groceries</link> and <link2>temples and spiritual centres</link2> near your shortlist."), { link: (chunk) => <Link href={tr.href("/food/grocery")} style={linkStyle}>{chunk}</Link>, link2: (chunk) => <Link href={tr.href("/community/spiritual")} style={linkStyle}>{chunk}</Link> })}</p></div>
          </div>
        </section>

        {/* Dossier */}
        <section aria-labelledby="dossier">
          <h2 id="dossier" className={h2} style={{ color: "var(--text)" }}>{tr("Your application dossier: checklist")}</h2>
          <div className={card + " space-y-3"}>
            <ul className="space-y-2">
              {DOSSIER.map(d => (
                <li key={d} className="flex gap-3"><span aria-hidden style={{ color: "var(--in)" }}>☐</span>{tr(d)}</li>
              ))}
            </ul>
            <p>{rich(tr("<b>About the Betreibungsauszug:</b> it shows all debt collections against you in the last five years and any loss certificates. Order it from the Betreibungsamt of the commune where you live — at the counter or online. Example: Basel-Stadt charges CHF 17 (CHF 18 with delivery) (<link/>). The federal <link2>EasyGov</link2> e-service also lets private individuals request debt-collection information online. Fees differ by canton."), { b: (chunk) => <strong>{chunk}</strong>, link: () => <A href={BS_EXTRACT}>bs.ch</A>, link2: (chunk) => <A href={EASYGOV}>{chunk}</A> })}</p>
            <p>{rich(tr("<b>Insurance:</b> household contents and private liability insurance are not compulsory in canton Zurich but recommended (<link/>); Geneva lists liability / household insurance among the documents for getting a flat (<link2/>). See our <link3>insurance guide</link3>."), { b: (chunk) => <strong>{chunk}</strong>, link: () => <A href={ZH_NEW}>zh.ch</A>, link2: () => <A href={GE_NEW}>ge.ch</A>, link3: (chunk) => <Link href={tr.href("/living/insurance")} style={linkStyle}>{chunk}</Link> })}</p>
            <p>{rich(tr("<b>Apply fast:</b> keep a PDF of the full dossier on your phone, and printed copies for viewings."), { b: (chunk) => <strong>{chunk}</strong> })}</p>
          </div>
        </section>

        {/* Lease rules table */}
        <section aria-labelledby="rules">
          <h2 id="rules" className={h2} style={{ color: "var(--text)" }}>{tr("Key lease rules and their legal source")}</h2>
          <div className="glass rounded-2xl p-2" style={{ overflowX: "auto" }}>
            <table className="w-full text-left text-sm" style={{ fontVariantNumeric: "tabular-nums", minWidth: 560 }}>
              <thead>
                <tr style={{ color: "var(--text)" }}>
                  <th className="p-3">{tr("Topic")}</th><th className="p-3">{tr("Rule")}</th><th className="p-3">{tr("Source")}</th>
                </tr>
              </thead>
              <tbody>
                {RULES.map(([t, r, s]) => (
                  <tr key={t} style={{ borderTop: "1px solid var(--border, rgba(127,127,127,.2))" }}>
                    <td className="p-3 font-semibold align-top" style={{ color: "var(--text)" }}>{tr(t)}</td>
                    <td className="p-3 align-top">{tr(r)}</td>
                    <td className="p-3 align-top whitespace-nowrap"><A href={CO}>{tr(s)}</A></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs" style={{ color: "var(--text-3)" }}>{tr("Termination dates fixed by \"local custom\" differ by canton and commune; check your lease and ask your conciliation authority. Cantons may enact further rules on deposits (CO art. 257e para. 4).")}</p>
        </section>

        {/* Handover and reference rate */}
        <section aria-labelledby="handover">
          <h2 id="handover" className={h2} style={{ color: "var(--text)" }}>{tr("Handover protocol, reference rate and utilities")}</h2>
          <div className={card + " space-y-3"}>
            <p>{rich(tr("<b>Handover protocol (Übergabeprotokoll / état des lieux):</b> at move-in, list every existing defect in writing and photograph each room. You can ask to see the previous tenant's move-out report (CO art. 256a). At move-out the landlord must inspect and immediately report defects you are liable for (art. 267a)."), { b: (chunk) => <strong>{chunk}</strong> })}</p>
            <p>{rich(tr("<b>Reference interest rate:</b> rent changes in a running lease are linked to the mortgage reference rate published by the Federal Office for Housing. It is <b2>1.25%</b2> (valid since 2 Sep 2025, unchanged on 2 Sep 2026); the next publication is on <b>1 December 2026</b>. A 0.25-point rise allows a rent increase of up to 3% (<link>BWO</link>). The reference rate your rent is based on is often stated in the lease."), { b: (chunk) => <strong>{chunk}</strong>, b2: (c) => <strong>{c}</strong>, link: (chunk) => <A href={BWO_RATE}>{chunk}</A> })}</p>
            <p>{rich(tr("<b>Accessory charges (Nebenkosten / charges):</b> only payable if agreed; they cover actual costs like heating, hot water and operating costs, and you may inspect the bills (CO arts. 257a–257b). In Geneva, water and heating are usually in the charges, while electricity and gas are paid directly to SIG (<link/>)."), { b: (chunk) => <strong>{chunk}</strong>, link: () => <A href={GE_NEW}>ge.ch</A> })}</p>
          </div>
        </section>

        {/* Scams */}
        <section aria-labelledby="scams">
          <h2 id="scams" className={h2} style={{ color: "var(--text)" }}>{tr("Rental scams: warning signs")}</h2>
          <div className={card + " space-y-2"}>
            <p>{rich(tr("The Fribourg cantonal police warns of fake rental adverts using photos from real listings, often with a very attractive rent and a story such as the owner leaving Switzerland (<link>Kantonspolizei Freiburg</link>). Their warning signs:"), { link: (chunk) => <A href={FR_POLICE}>{chunk}</A> })}</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>{tr("The rent is too good to be true.")}</li>
              <li>{tr("You are asked to pay without having seen the flat.")}</li>
              <li>{tr("Payment is to go through a money-transfer service — walk away.")}</li>
              <li>{tr("The landlord lives abroad or cannot be clearly identified.")}</li>
            </ul>
            <p>{tr("Report fake adverts to the website and file a complaint with the police. Remember: a legitimate deposit goes into a bank account in your name (CO art. 257e).")}</p>
          </div>
        </section>

        {/* Tenant help */}
        <section aria-labelledby="help">
          <h2 id="help" className={h2} style={{ color: "var(--text)" }}>{tr("Where tenants get help")}</h2>
          <div className={card + " space-y-3"}>
            <p>{rich(tr("<b>Conciliation authority (Schlichtungsbehörde / commission de conciliation):</b> before a rental dispute goes to court, a conciliation attempt takes place. For residential leases the authority has an independent chair plus tenant and landlord representatives (<link>BWO</link>, which also publishes the address list of all authorities). Deadlines are short — usually 30 days (see the table)."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <A href={BWO_SCHLICHTUNG}>{chunk}</A> })}</p>
            <p>{rich(tr("<b>Tenants' associations:</b> <link>Mieterinnen- und Mieterverband</link> (German-speaking Switzerland) and <link2>ASLOCA</link2> (French-speaking Switzerland) advise members. See also our <link3>legal help guide</link3>."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <A href={MV}>{chunk}</A>, link2: (chunk) => <A href={ASLOCA}>{chunk}</A>, link3: (chunk) => <Link href={tr.href("/living/legal")} style={linkStyle}>{chunk}</Link> })}</p>
          </div>
        </section>

        {/* City quick tips */}
        <section aria-labelledby="cities">
          <h2 id="cities" className={h2} style={{ color: "var(--text)" }}>{tr("City quick tips (official sources)")}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {CITIES.map(c => (
              <div key={c.name} className={card}>
                <p className="font-bold mb-2" style={{ color: "var(--text)" }}>{tr(c.name)}</p>
                <ul className="list-disc pl-5 space-y-1">{c.facts.map((f, i) => <li key={i}>{f}</li>)}</ul>
                <p className="mt-2 text-xs"><A href={c.href}>{tr(c.label)} →</A></p>
              </div>
            ))}
          </div>
        </section>

        {/* Long-term */}
        <section aria-labelledby="longterm">
          <h2 id="longterm" className={h2} style={{ color: "var(--text)" }}>{tr("Already renting, or thinking of buying")}</h2>
          <div className="space-y-4">
            <div className={card}>
              <p className="font-semibold" style={{ color: "var(--text)" }}>{tr("Rent reduction when the reference rate falls")}</p>
              <p>{rich(tr("Check which reference rate your rent is based on (often in the lease). If the current rate is lower, send a written request, best by registered mail. The landlord must respond within 30 days; if he refuses or does not answer, you can apply to the conciliation authority within 30 days (<link>BWO</link>, <link2>CO art. 270a</link2>)."), { link: (chunk) => <A href={BWO_RATE}>{chunk}</A>, link2: (chunk) => <A href={CO}>{chunk}</A> })}</p>
            </div>
            <div className={card}>
              <p className="font-semibold" style={{ color: "var(--text)" }}>{tr("Rent increase received?")}</p>
              <p>{tr("You can challenge it as unfair at the conciliation authority within 30 days of receipt. The same applies to other one-sided changes, such as reduced services or new accessory charges (CO art. 270b).")}</p>
            </div>
            <div className={card}>
              <p className="font-semibold" style={{ color: "var(--text)" }}>{tr("Moving out")}</p>
              <p>{tr("Give written notice in time (three months to a local termination date, or as your lease says; spouse's consent for the family home). Want to leave earlier? Propose an acceptable, solvent replacement tenant who takes over on the same terms (CO art. 264). Attend the handover inspection; the landlord must report defects immediately (art. 267a). Your deposit can be claimed from the bank one year after the lease ends if no claim has been brought (art. 257e).")}</p>
            </div>
            <div className={card}>
              <p className="font-semibold" style={{ color: "var(--text)" }}>{tr("Moving to another commune")}</p>
              <p>{rich(tr("Deregister at your old commune and register at the new one. In canton Zurich you have two weeks after moving in to register (<link/>). Your tax commune and school may change too. See <link2>first 30 days</link2> and <link3>permits</link3>."), { link: () => <A href={ZH_NEW}>zh.ch</A>, link2: (chunk) => <Link href={tr.href("/living/first-30-days")} style={linkStyle}>{chunk}</Link>, link3: (chunk) => <Link href={tr.href("/living/permits")} style={linkStyle}>{chunk}</Link> })}</p>
            </div>
            <div className={card}>
              <p className="font-semibold" style={{ color: "var(--text)" }}>{tr("Buying property as an Indian national (Lex Koller)")}</p>
              <div style={{ overflowX: "auto" }}>
                <table className="w-full text-left text-sm mt-2" style={{ minWidth: 480 }}>
                  <thead><tr style={{ color: "var(--text)" }}><th className="p-2">{tr("Your permit")}</th><th className="p-2">{tr("What the Federal Office of Justice says")}</th></tr></thead>
                  <tbody>
                    <tr style={{ borderTop: "1px solid var(--border, rgba(127,127,127,.2))" }}><td className="p-2 font-semibold align-top">{tr("C permit")}</td><td className="p-2">{tr("Not a \"person abroad\": you can buy like a Swiss resident, no authorisation needed.")}</td></tr>
                    <tr style={{ borderTop: "1px solid var(--border, rgba(127,127,127,.2))" }}><td className="p-2 font-semibold align-top">{tr("B permit")}</td><td className="p-2">{tr("You may buy one home (house or apartment) at your legal and actual place of residence without authorisation, in your own name only. You must live in it; renting it out, even partly, is not allowed. Building land is allowed if construction starts within about a year. A cooperative share required to rent a flat generally needs authorisation and is not permissible.")}</td></tr>
                    <tr style={{ borderTop: "1px solid var(--border, rgba(127,127,127,.2))" }}><td className="p-2 font-semibold align-top">{tr("Moving later")}</td><td className="p-2">{tr("If you move after buying a main home, you generally do not have to sell it; you may then use it as a second home or rent it out — unless you never intended to live in it.")}</td></tr>
                    <tr style={{ borderTop: "1px solid var(--border, rgba(127,127,127,.2))" }}><td className="p-2 font-semibold align-top">{tr("Spouse is Swiss")}</td><td className="p-2">{tr("Does not change your own status as a \"person abroad\".")}</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs">{rich(tr("Source: <link>Federal Office of Justice, Lex Koller FAQ</link>. Owning property does not give a right to a residence permit."), { link: (chunk) => <A href={LEX_KOLLER}>{chunk}</A> })}</p>
            </div>
            <div className={card}>
              <p className="font-semibold" style={{ color: "var(--text)" }}>{tr("Mortgage basics")}</p>
              <p>{rich(tr("Swiss Bankers Association guidelines, recognised by FINMA as a minimum standard (2023 version): at least <b>10%</b> of the lending value must be own funds <b2>not from the 2nd pillar</b2> (pension fund withdrawal or pledge); any gap between a higher price and a lower lending value must also be paid from non-pension own funds; the mortgage must be <b2>amortised to two thirds</b2> of the lending value within <b2>15 years</b2>, linearly (<link>SBVg guidelines</link>). Banks can set stricter conditions."), { b: (c) => <strong>{c}</strong>, b2: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <A href={SBVG}>{chunk}</A> })}</p>
            </div>
            <div className={card}>
              <p className="font-semibold" style={{ color: "var(--text)" }}>{tr("Imputed rental value (Eigenmietwert)")}</p>
              <p>{rich(tr("On 28 September 2025 voters accepted the reform of home-ownership taxation (57.7% yes), which abolishes the imputed rental value and limits related deductions. The Federal Council decides the date of entry into force (<link>ESTV</link>). Until then, owner-occupiers continue to be taxed under current rules — check the ESTV page for the latest status."), { link: (chunk) => <A href={ESTV_EMW}>{chunk}</A> })}</p>
            </div>
          </div>
        </section>

        {/* Tips for Indians */}
        <section className={card} aria-labelledby="tips">
          <h2 id="tips" className={h2} style={{ color: "var(--text)" }}>{tr("Tips for Indians: what's different from India")}</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>{tr("No broker-style \"token amount\": the deposit is capped at three months' rent and sits in a bank account in your name, not with the landlord (CO art. 257e).")}</li>
            <li>{tr("A clean debt-collection extract plays the role of a credit check. Get one as soon as you are registered.")}</li>
                        <li>{tr("Notice is strict: three months to fixed local dates, and must be in writing (CO art. 266l).")}</li>
            <li>{tr("For rent disputes, the conciliation authority is the first step before any court (BWO).")}</li>
          </ul>
        </section>

        {/* Mistakes */}
        <section className={card} aria-labelledby="mistakes">
          <h2 id="mistakes" className={h2} style={{ color: "var(--text)" }}>{tr("Common mistakes to avoid")}</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>{tr("Paying a deposit or first rent before viewing and signing.")}</li>
            <li>{tr("Starting the search without a ready dossier.")}</li>
            <li>{tr("Skipping the move-in protocol and photos.")}</li>
            <li>{tr("Missing a 30-day deadline to challenge the initial rent, an increase or a termination.")}</li>
            <li>{tr("Giving notice on the wrong date — it then only takes effect at the next termination date (CO art. 266a).")}</li>
            <li>{tr("Assuming a B permit lets you buy a cooperative share or a rental investment flat (Lex Koller).")}</li>
          </ul>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />
      <RelatedGuides paths={["/living/first-30-days", "/living/banking", "/living/legal", "/living/recycling"]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-10 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
        {/* Useful resources */}
        <section aria-labelledby="resources">
          <h2 id="resources" className={h2} style={{ color: "var(--text)" }}>{tr("Useful resources")}</h2>
          <div className="space-y-4">
            {RESOURCES.map(g => (
              <div key={g.group} className={card}>
                <p className="font-bold mb-2" style={{ color: "var(--text)" }}>{tr(g.group)}</p>
                <ul className="space-y-1">
                  {g.items.map(([n, d, u]) => (
                    <li key={n}><A href={u}>{n}</A> — {tr(d)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>


        {/* Related */}
        <section aria-labelledby="related">
          <h2 id="related" className={h2} style={{ color: "var(--text)" }}>{tr("Related Living guides")}</h2>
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
              <Link key={h} href={h} className="glass rounded-full px-4 py-2" style={linkStyle}>{tr(l)}</Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
