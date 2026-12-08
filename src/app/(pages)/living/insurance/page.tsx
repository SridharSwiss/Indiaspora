import type { Metadata } from "next";
import Link from "next/link";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
// Sources (checked 28 Nov 2026):
//  FOPH, health insurance obligation (3 months, retroactive cover, newborns, ends when moving abroad):
//    https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland
//  FOPH, accident insurance, who is insured (UVG, 8 h/week rule, non-employed via health insurance):
//    https://www.bag.admin.ch/en/accident-insurance-who-is-subject-to-compulsory-insurance
//  Canton of Vaud, compulsory fire and natural-hazard insurance of household contents with ECA:
//    https://www.vd.ch/securite/pompiers/assurance-incendie
//  Canton of Basel-Stadt, compulsory motor vehicle liability insurance and insurance certificate:
//    https://www.bs.ch/themen/mobilitaet/fahrzeuge/haftpflichtversicherung-eines-fahrzeugs
//  Canton of Zurich, dogs (liability insurance of at least CHF 1 million for every dog):
//    https://www.zh.ch/de/umwelt-tiere/tiere/haustiere-heimtiere/hunde.html
//  Insurance Contract Act (VVG) amendment, Art. 2a (14-day withdrawal) and Art. 35a (cancellation after 3 years, 3 months' notice):
//    https://fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2020/884/de/pdf-a/fedlex-data-admin-ch-eli-oc-2020-884-de-pdf-a.pdf
//  Federal premium comparison for basic health insurance: https://www.priminfo.admin.ch/
//  Swiss consumer protection foundation (neutral consumer info): https://www.konsumentenschutz.ch/

const BAG_HEALTH = "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland";
const BAG_UVG = "https://www.bag.admin.ch/en/accident-insurance-who-is-subject-to-compulsory-insurance";
const VD_ECA = "https://www.vd.ch/securite/pompiers/assurance-incendie";
const BS_CAR = "https://www.bs.ch/themen/mobilitaet/fahrzeuge/haftpflichtversicherung-eines-fahrzeugs";
const ZH_DOGS = "https://www.zh.ch/de/umwelt-tiere/tiere/haustiere-heimtiere/hunde.html";
const VVG = "https://fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2020/884/de/pdf-a/fedlex-data-admin-ch-eli-oc-2020-884-de-pdf-a.pdf";
const PRIMINFO = "https://www.priminfo.admin.ch/";
const SKS = "https://www.konsumentenschutz.ch/";
const CHECKED = "28 November 2026";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Insurance in Switzerland: What Is Compulsory"),
    description: tr("Which insurance is compulsory in Switzerland: health, accident, car liability and contents in some cantons, plus liability cover, checklists and switching."),
    keywords: ["insurance switzerland compulsory", "mandatory insurance switzerland", "household contents insurance switzerland", "liability insurance switzerland expat", "legal protection insurance switzerland", "cancel insurance switzerland", "insurance switzerland newcomers"],
    alternates: await seoAlternates("/living/insurance"),
  };
}

const card = "glass rounded-2xl p-6";
const h2 = "text-2xl font-bold mb-4";
const a = { color: "var(--in)" } as const;
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

type Row = { name: string; compulsory: string; why: string; where: string; src?: string };
const ROWS: Row[] = [
  { name: "Basic health insurance (Krankenkasse / LAMal)", compulsory: "Yes, for everyone resident", why: "Must be taken out within 3 months of taking up residence; newborns within 3 months of birth", where: "Any approved health insurer you choose", src: BAG_HEALTH },
  { name: "Accident insurance (UVG / LAA)", compulsory: "Yes, for employees", why: "All employees: occupational accidents. From 8 h/week with the same employer: also non-occupational accidents", where: "Arranged by your employer", src: BAG_UVG },
  { name: "Accident cover for non-employed (spouse, children, < 8 h/week)", compulsory: "Yes, via health insurance", why: "People not covered under UVG must include accident cover in their basic health insurance", where: "Your health insurer", src: BAG_UVG },
  { name: "Household contents, fire + natural hazards", compulsory: "In some cantons (e.g. Vaud)", why: "Vaud: every person domiciled in the canton must insure their contents with ECA", where: "Vaud: ECA. Elsewhere: check your canton", src: VD_ECA },
  { name: "Household contents (theft, water etc.)", compulsory: "No", why: "Protects your own belongings", where: "Private insurer" },
  { name: "Private liability (Privathaftpflicht / RC privée)", compulsory: "No (but required for dog owners in Zurich)", why: "Damage you cause to others, e.g. in a rented flat. Many landlords ask for proof", where: "Private insurer", src: ZH_DOGS },
  { name: "Motor vehicle liability", compulsory: "Yes, to drive on public roads", why: "Needed to register a car; insurer sends a certificate to the road traffic office", where: "Swiss motor insurer", src: BS_CAR },
  { name: "Legal protection (Rechtsschutz / protection juridique)", compulsory: "No", why: "Lawyer and court costs, e.g. tenancy or employment disputes", where: "Private insurer" },
  { name: "Travel insurance", compulsory: "No", why: "Cancellation, assistance and repatriation abroad", where: "Private insurer, some credit cards" },
  { name: "Life / risk insurance, pillar 3a", compulsory: "No", why: "Protects family income; 3a has tax rules", where: "Bank or insurer. See our pension guide" },
];

const RESOURCES: { group: string; items: [string, string, string][] }[] = [
  { group: "Official information", items: [
    ["FOPH: health insurance for residents", "Federal rules on compulsory basic health insurance", "https://www.bag.admin.ch/en/health-insurance-for-people-resident-in-switzerland"],
    ["FOPH: who has accident insurance", "Who is covered under UVG and the 8-hour rule", BAG_UVG],
    ["ch.ch", "Federal portal for everyday official information", "https://www.ch.ch/en/"],
    ["FINMA", "Federal supervisor of insurance companies", "https://www.finma.ch/en/"],
  ]},
  { group: "Tools & calculators", items: [
    ["priminfo.admin.ch", "Official comparison of basic health insurance premiums", PRIMINFO],
    ["Suva", "UVG accident insurer: information on accident cover", "https://www.suva.ch/en"],
  ]},
  { group: "Forms & how to apply", items: [
    ["VVG (Insurance Contract Act) amendment", "Legal text: 14-day withdrawal and 3-year cancellation rule", VVG],
    ["Basel-Stadt: vehicle liability certificate", "How the insurance certificate for a car works", BS_CAR],
  ]},
  { group: "Contacts by canton", items: [
    ["Zurich: GVZ Gebäudeversicherung", "Cantonal building insurance, Zurich", "https://www.gvz.ch/"],
    ["Zurich: dogs (zh.ch)", "Dog rules incl. CHF 1 million liability cover", ZH_DOGS],
    ["Geneva: Service de l'assurance-maladie", "Cantonal health insurance office, Geneva", "https://www.ge.ch/organisation/service-assurance-maladie"],
    ["Basel-Stadt: Gebäudeversicherung", "Cantonal building insurance, Basel-Stadt", "https://www.gvbs.ch/"],
    ["Bern: GVB Gebäudeversicherung", "Cantonal building insurance, Bern", "https://www.gvb.ch/"],
    ["Vaud: ECA", "Compulsory fire and natural-hazard insurance for buildings and contents", "https://www.eca-vaud.ch/"],
    ["Vaud: fire insurance obligation", "Canton page on the contents insurance duty", VD_ECA],
    ["Vaud: assurance-maladie", "Cantonal health insurance information, Vaud", "https://www.vd.ch/sante-soins-et-handicap/assurance-maladie"],
    ["VKG: cantonal building insurers", "Association of cantonal building insurers", "https://www.vkg.ch/"],
  ]},
  { group: "Help & advice", items: [
    ["Ombudsman for health insurance", "Free mediation for disputes with health insurers", "https://www.om-kv.ch/"],
    ["Ombudsman of private insurance", "Free mediation for private insurance disputes (contents, liability, car...)", "https://www.versicherungsombudsman.ch/"],
    ["Stiftung für Konsumentenschutz", "Consumer protection, German-speaking Switzerland", SKS],
    ["FRC", "Consumer protection, French-speaking Switzerland", "https://www.frc.ch"],
    ["Mieterverband", "Swiss tenants' association (German-speaking)", "https://www.mieterverband.ch/"],
    ["ASLOCA", "Tenants' association (French-speaking)", "https://www.asloca.ch/"],
  ]},
];

const PAGE_FAQS: Faq[] = [
  { q: "Which insurances are compulsory in Switzerland?", a: "Basic health insurance for every resident, accident insurance for employees (arranged by the employer), and motor vehicle liability insurance if you drive a car. Some cantons, such as Vaud, also require household contents to be insured against fire and natural hazards. Zurich requires liability insurance of at least CHF 1 million for every dog." },
  { q: "How long do I have to take out health insurance?", a: "Three months from taking up residence (or from a baby's birth). If you enrol in time, cover is backdated to the start of residence and you pay premiums from that date. If you are late, cover only starts on enrolment and a surcharge may apply.", links: [{ label: "Health insurance guide", href: "/living/krankenkasse" }] },
  { q: "Does my employer's accident insurance cover my spouse and children?", a: "No. UVG covers employees only. Family members who do not work (or work under 8 hours a week for one employer) need accident cover included in their basic health insurance." },
  { q: "Is personal liability insurance compulsory?", a: "Not by federal law. It is often asked for by landlords when you rent, and canton Zurich requires it for dog owners (minimum CHF 1 million cover). Check the rules of your own canton if you keep a dog." },
  { q: "Can I cancel an insurance contract I just signed?", a: "Yes. Under the Insurance Contract Act (VVG, Art. 2a) you can withdraw your application or acceptance within 14 days, in writing or another form that can be proven by text. This applies to private insurance such as contents, liability or legal protection." },
  { q: "My contract runs for 5 years. Am I locked in?", a: "No. Under VVG Art. 35a a contract can be cancelled at the end of the third year, or any later year, with three months' notice, in writing or another text form, even if a longer term was agreed. Your policy terms may allow other exits too." },
  { q: "What happens to my insurance when I leave Switzerland?", a: "Basic health insurance ends when you move abroad (unless an agreement keeps you insured, e.g. some cross-border workers or pensioners). Inform your insurers in writing with your departure date and check your policy terms for private policies." },
  { q: "Where can I compare insurance neutrally?", a: "For basic health insurance, use the federal premium calculator priminfo.admin.ch. For other products, the Swiss consumer protection foundation (konsumentenschutz.ch) offers neutral information." },
];

export default async function InsurancePage() {
  const tr = await getTr();
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: PAGE_FAQS.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHeader width="4xl"
        title={tr("Insurance in Switzerland")}
        subtitle={tr("What is compulsory, what is worth having, and how to arrange, compare and cancel it. For newcomers and long-term residents.")}
        badge={tr("Living guide")}
        heroImage="/images/heroes/living-insurance.webp"
        breadcrumbs={[{ label: tr("Living"), href: tr.href("/living") }, { label: tr("Insurance") }]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("Two insurances are compulsory for almost everyone in Switzerland: basic health insurance and, for employees, accident insurance through the employer. Private liability and household contents insurance are voluntary in most cantons but widely expected, for example by landlords.")}</p>
        <KeyFacts checked="2026-12-05" facts={[
          { text: "Basic health insurance is compulsory within 3 months of moving to Switzerland.", source: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland" },
          { text: "Employees are insured against accidents through the employer; non-occupational accidents are covered if you work at least 8 hours a week.", source: "https://www.bag.admin.ch/en/accident-insurance-who-is-subject-to-compulsory-insurance" },
          { text: "In Vaud, fire and natural-hazard insurance of household contents with the ECA is compulsory.", source: "https://www.vd.ch/securite/pompiers/assurance-incendie" },
          { text: "In Zurich, every dog needs liability insurance of at least CHF 1 million.", source: "https://www.zh.ch/de/umwelt-tiere/tiere/haustiere-heimtiere/hunde.html" },
          { text: "You can withdraw from a new private insurance contract within 14 days, and cancel any contract after 3 years with 3 months' notice.", source: "https://fedlex.admin.ch/filestore/fedlex.data.admin.ch/eli/oc/2020/884/de/pdf-a/fedlex-data-admin-ch-eli-oc-2020-884-de-pdf-a.pdf" },
        ]} />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.75 }}>
        <div className={card}>
          <p className="font-semibold" style={{ color: "var(--text)" }}>{tr("In short")}</p>
          <ul className="mt-2 space-y-1">
            <li>{rich(tr("• <b>Health insurance is compulsory</b> for every family member: take it out within <b>3 months</b> of arrival or birth. <link>FOPH</link>"), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <a href={BAG_HEALTH} {...ext} style={a}>{chunk}</a> })}</li>
            <li>{rich(tr("• <b>Accident insurance</b> comes through your employer. From <b>8 hours/week</b> with one employer it also covers accidents outside work. <link>FOPH</link>"), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <a href={BAG_UVG} {...ext} style={a}>{chunk}</a> })}</li>
            <li>{rich(tr("• Non-working spouse and children: include <b>accident cover in their health insurance</b>."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{rich(tr("• <b>Car liability</b> is compulsory to drive. In <b>Vaud</b>, insuring household contents against fire and natural hazards (with ECA) is compulsory."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{rich(tr("• <b>Liability</b> and <b>contents</b> insurance are voluntary in most places but very common; landlords often ask for liability cover. Zurich requires it for dogs."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{rich(tr("• You can withdraw from a new private contract within <b>14 days</b>, and cancel any contract after <b>3 years</b> with <b>3 months' notice</b> (VVG)."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: "var(--text-3)" }}>{tr("Information checked {CHECKED}. This is general information, not insurance advice. Rules differ by canton: confirm with your canton and insurer.", { CHECKED })}</p>
        </div>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Compulsory vs recommended: overview")}</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-sm" style={{ borderCollapse: "collapse", fontVariantNumeric: "tabular-nums", minWidth: 640 }}>
              <thead><tr style={{ borderBottom: "1px solid var(--border-2)", color: "var(--text)" }}>
                <th className="text-left py-2 pr-3">{tr("Insurance")}</th><th className="text-left py-2 px-2">{tr("Compulsory?")}</th><th className="text-left py-2 px-2">{tr("Typical trigger / why")}</th><th className="text-left py-2 pl-2">{tr("Where to arrange")}</th></tr></thead>
              <tbody>{ROWS.map(r => (
                <tr key={r.name} style={{ borderBottom: "1px solid var(--border)", verticalAlign: "top" }}>
                  <td className="py-2 pr-3 font-semibold" style={{ color: "var(--text)" }}>{tr(r.name)}</td>
                  <td className="py-2 px-2">{tr(r.compulsory)}</td>
                  <td className="py-2 px-2">{tr(r.why)}{r.src && <> {rich(tr("(<link>source</link>)"), { link: (chunk) => <a href={r.src} {...ext} style={a}>{chunk}</a> })}</>}</td>
                  <td className="py-2 pl-2">{tr(r.where)}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("First-week insurance checklist for a family")}</h2>
          <ol className="space-y-2 list-decimal pl-5">
            <li>{rich(tr("<b>Register with your commune</b>, then choose a health insurer for <em>each</em> family member (each person is insured individually). Deadline: 3 months. Compare premiums on <link/>. Details: <link2>Krankenkasse guide</link2>."), { b: (chunk) => <strong>{chunk}</strong>, em: (chunk) => <em>{chunk}</em>, link: () => <a href={PRIMINFO} {...ext} style={a}>priminfo.admin.ch</a>, link2: (chunk) => <Link href={tr.href("/living/krankenkasse")} style={a}>{chunk}</Link> })}</li>
            <li>{rich(tr("<b>Accident cover:</b> if you are employed at least 8 h/week, your employer covers you. For a non-working spouse and the children, ask the health insurer to include accident cover."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{rich(tr("<b>Before signing a lease:</b> check whether the landlord wants proof of private liability insurance."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{rich(tr("<b>On moving in:</b> decide on household contents insurance. In Vaud, contact an ECA agency on arrival, as contents must be insured against fire and natural hazards (<link/>). In other cantons ask the cantonal building insurance or commune."), { b: (chunk) => <strong>{chunk}</strong>, link: () => <a href={VD_ECA} {...ext} style={a}>vd.ch</a> })}</li>
            <li>{rich(tr("<b>Car:</b> order a liability insurance certificate from a Swiss insurer before registering the vehicle (<link>example: Basel-Stadt</link>). See <link2>driving licence</link2>."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <a href={BS_CAR} {...ext} style={a}>{chunk}</a>, link2: (chunk) => <Link href={tr.href("/living/driving-license")} style={a}>{chunk}</Link> })}</li>
            <li>{rich(tr("<b>Dog:</b> check your canton's dog rules. Zurich requires liability cover of at least CHF 1 million for every dog (<link/>)."), { b: (chunk) => <strong>{chunk}</strong>, link: () => <a href={ZH_DOGS} {...ext} style={a}>zh.ch</a> })}</li>
            <li>{rich(tr("<b>Later:</b> consider legal protection, travel, and life/risk insurance or pillar 3a (<link>pension guide</link>)."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <Link href={tr.href("/living/pension")} style={a}>{chunk}</Link> })}</li>
          </ol>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("The main types explained")}</h2>
          <div className="space-y-4">
            <div><h3 className="font-semibold" style={{ color: "var(--text)" }}>{tr("Health insurance")}</h3><p>{rich(tr("Compulsory for all residents. If you enrol within 3 months, cover and premiums start from the beginning of your residence and costs since then are reimbursed. If late, cover starts only on enrolment and a surcharge may apply unless the delay is justified (<link>FOPH</link>). Everything else (deductibles, models, supplementary cover) is in our <link2>Krankenkasse guide</link2>."), { link: (chunk) => <a href={BAG_HEALTH} {...ext} style={a}>{chunk}</a>, link2: (chunk) => <Link href={tr.href("/living/krankenkasse")} style={a}>{chunk}</Link> })}</p></div>
            <div><h3 className="font-semibold" style={{ color: "var(--text)" }}>{tr("Accident insurance (UVG / LAA)")}</h3><p>{rich(tr("Every person employed in Switzerland is insured against occupational accidents and illnesses. People who work at least 8 hours a week for the same employer are also insured against non-occupational accidents. Unemployed and non-employed people must have accident cover as part of their health insurance (<link>FOPH</link>). If you are fully covered by UVG, ask your health insurer whether you can exclude accident cover there."), { link: (chunk) => <a href={BAG_UVG} {...ext} style={a}>{chunk}</a> })}</p></div>
            <div><h3 className="font-semibold" style={{ color: "var(--text)" }}>{tr("Household contents (Hausrat / ménage)")}</h3><p>{rich(tr("Covers your own belongings. In Vaud, every person or business domiciled in the canton must insure their contents with ECA against fire and natural hazards; newcomers already insured with a licensed Swiss insurer may keep that contract until it expires, but for no more than five years (<link/>). Theft and water damage are separate, voluntary cover. Rules differ in other cantons."), { link: () => <a href={VD_ECA} {...ext} style={a}>vd.ch</a> })}</p></div>
            <div><h3 className="font-semibold" style={{ color: "var(--text)" }}>{tr("Private liability (Privathaftpflicht / RC privée)")}</h3><p>{rich(tr("Pays for damage you or your family cause to other people or their property, e.g. to a rented flat. It is not compulsory by federal law, but landlords often ask for it. Contents insurance does not cover damage to others. Zurich requires liability cover of at least CHF 1 million for all dogs (<link/>)."), { link: () => <a href={ZH_DOGS} {...ext} style={a}>zh.ch</a> })}</p></div>
            <div><h3 className="font-semibold" style={{ color: "var(--text)" }}>{tr("Legal protection (Rechtsschutz / protection juridique)")}</h3><p>{rich(tr("Voluntary. Pays lawyer and procedure costs within the policy limits. Policies are often split into private, tenancy, employment and traffic modules: check that the ones you need are included and note any waiting period in the terms. Tenants can also get advice from tenants' associations (<link>legal guide</link>)."), { link: (chunk) => <Link href={tr.href("/living/legal")} style={a}>{chunk}</Link> })}</p></div>
            <div><h3 className="font-semibold" style={{ color: "var(--text)" }}>{tr("Car insurance")}</h3><p>{rich(tr("Liability insurance is compulsory: a vehicle may only be used on public roads if liability insurance has been taken out. Your insurer sends the certificate electronically to the road traffic office; there is no cover before the date on the certificate (<link/>). Partial and fully comprehensive cover (Teilkasko / Vollkasko) are voluntary."), { link: () => <a href={BS_CAR} {...ext} style={a}>bs.ch</a> })}</p></div>
            <div><h3 className="font-semibold" style={{ color: "var(--text)" }}>{tr("Travel, life and pillar 3a")}</h3><p>{rich(tr("All voluntary. Check what your health insurance and credit cards already cover abroad before buying travel insurance. For parents visiting from India, see <link>parents visiting</link>. Life/risk insurance and pillar 3a are covered in the <link2>pension guide</link2>."), { link: (chunk) => <Link href={tr.href("/living/parents-visiting")} style={a}>{chunk}</Link>, link2: (chunk) => <Link href={tr.href("/living/pension")} style={a}>{chunk}</Link> })}</p></div>
          </div>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Already living here: review, switch and adjust")}</h2>
          <p>{rich(tr("For private insurance (contents, liability, legal protection, car, travel, life), the Insurance Contract Act sets these minimum rules (<link>VVG, fedlex</link>):"), { link: (chunk) => <a href={VVG} {...ext} style={a}>{chunk}</a> })}</p>
          <div className="mt-3" style={{ overflowX: "auto" }}>
            <table className="w-full text-sm" style={{ borderCollapse: "collapse", fontVariantNumeric: "tabular-nums", minWidth: 520 }}>
              <thead><tr style={{ borderBottom: "1px solid var(--border-2)", color: "var(--text)" }}>
                <th className="text-left py-2 pr-3">{tr("Situation")}</th><th className="text-left py-2 px-2">{tr("Rule")}</th><th className="text-left py-2 pl-2">{tr("Form")}</th></tr></thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3">{tr("Just signed and changed your mind")}</td><td className="py-2 px-2">{rich(tr("Withdraw within <b>14 days</b> (Art. 2a)"), { b: (chunk) => <strong>{chunk}</strong> })}</td><td className="py-2 pl-2">{tr("Written or provable text form")}</td></tr>
                <tr style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3">{tr("Long contract (e.g. 5 or 10 years)")}</td><td className="py-2 px-2">{rich(tr("Cancel at end of year <b>3</b> or any later year, <b2>3 months' notice</b2> (Art. 35a)"), { b: (c) => <strong>{c}</strong>, b2: (chunk) => <strong>{chunk}</strong> })}</td><td className="py-2 pl-2">{tr("Written or provable text form")}</td></tr>
                <tr style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3">{tr("Basic health insurance")}</td><td className="py-2 px-2">{rich(tr("Separate rules (KVG). See <link>Krankenkasse guide</link>"), { link: (chunk) => <Link href={tr.href("/living/krankenkasse")} style={a}>{chunk}</Link> })}</td><td className="py-2 pl-2">{rich(tr("Compare on <link>priminfo</link>"), { link: (chunk) => <a href={PRIMINFO} {...ext} style={a}>{chunk}</a> })}</td></tr>
                <tr style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3">{tr("Changing car insurer")}</td><td className="py-2 px-2">{rich(tr("New certificate must reach the road traffic office by the time old cover ends (<link/>)"), { link: () => <a href={BS_CAR} {...ext} style={a}>bs.ch</a> })}</td><td className="py-2 pl-2">{tr("New insurer sends it")}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3">{tr("Your policy terms (AVB / CGA) may give you extra exit rights, for example after a claim or a premium increase. Read them before you cancel.")}</p>

          <h3 className="font-semibold mt-6" style={{ color: "var(--text)" }}>{tr("Life events: when to review your cover")}</h3>
          <div className="mt-2" style={{ overflowX: "auto" }}>
            <table className="w-full text-sm" style={{ borderCollapse: "collapse", minWidth: 520 }}>
              <thead><tr style={{ borderBottom: "1px solid var(--border-2)", color: "var(--text)" }}>
                <th className="text-left py-2 pr-3">{tr("Event")}</th><th className="text-left py-2 pl-2">{tr("What to check")}</th></tr></thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3 font-semibold">{tr("Baby born")}</td><td className="py-2 pl-2">{rich(tr("Health insurance for the child within 3 months of birth (<link>FOPH</link>). Ask whether family liability and contents policies include the child."), { link: (chunk) => <a href={BAG_HEALTH} {...ext} style={a}>{chunk}</a> })}</td></tr>
                <tr style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3 font-semibold">{tr("Stop working / under 8 h a week")}</td><td className="py-2 pl-2">{rich(tr("Non-occupational UVG cover no longer applies: add accident cover to health insurance (<link>FOPH</link>)."), { link: (chunk) => <a href={BAG_UVG} {...ext} style={a}>{chunk}</a> })}</td></tr>
                <tr style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3 font-semibold">{tr("Move canton")}</td><td className="py-2 pl-2">{tr("Health premiums depend on where you live: tell your insurer. Check the new canton's contents and building insurance rules (e.g. Vaud ECA). Re-register your car if needed, with a new insurance certificate.")}</td></tr>
                <tr style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3 font-semibold">{tr("Buy property")}</td><td className="py-2 pl-2">{tr("Ask the cantonal building insurance office about building insurance; check owner's liability and update the contents sum insured.")}</td></tr>
                <tr style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3 font-semibold">{tr("Retire")}</td><td className="py-2 pl-2">{rich(tr("Accident cover moves to health insurance once UVG ends. Review life/risk insurance and pillar 3a (<link>pension guide</link>)."), { link: (chunk) => <Link href={tr.href("/living/pension")} style={a}>{chunk}</Link> })}</td></tr>
                <tr style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3 font-semibold">{tr("Leave Switzerland")}</td><td className="py-2 pl-2">{rich(tr("Basic health insurance ends when you move abroad, unless an agreement keeps you insured (e.g. some cross-border workers or pensioners) (<link>FOPH</link>). Notify each insurer in writing with your departure date and check the policy terms for private contracts."), { link: (chunk) => <a href={BAG_HEALTH} {...ext} style={a}>{chunk}</a> })}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3">{rich(tr("<b>Once a year</b> (autumn, when health premiums are published): compare health premiums on priminfo, check sums insured on contents, and remove double cover (e.g. accident cover in health insurance if you are fully covered by UVG)."), { b: (chunk) => <strong>{chunk}</strong> })}</p>
        </section>

        <section className={card}>
          <h2 className="text-lg font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Tips for Indians")}</h2>
          <ul className="space-y-1">
            <li>{rich(tr("• In India, health cover often comes from the employer. In Switzerland the <b>employer does not pay</b> basic health insurance: each person buys their own policy."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{tr("• Indian policies (health, life, motor) usually do not replace Swiss compulsory cover. Keep them only if useful in India.")}</li>
            <li>{tr("• Liability insurance is uncommon in India but is a routine request from Swiss landlords.")}</li>
            <li>{tr("• Insurance letters arrive in German, French or Italian. Most insurers offer English contact; ask for it.")}</li>
          </ul>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Common mistakes to avoid")}</h2>
          <ul className="space-y-1">
            <li>{tr("• Missing the 3-month health insurance deadline for a spouse, child or newborn.")}</li>
            <li>{tr("• Assuming the employer's accident insurance covers the family.")}</li>
            <li>{tr("• Signing a long contract without knowing the 3-year cancellation rule.")}</li>
            <li>{tr("• Forgetting to tell insurers when you move canton, buy a car or leave Switzerland.")}</li>
            <li>{tr("• Paying twice for the same risk (e.g. accident cover in both UVG and health insurance).")}</li>
          </ul>
        </section>

        <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />

        <RelatedGuides paths={["/living/krankenkasse", "/living/housing", "/living/healthcare", "/living/pension", "/living/banking"]} />

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Useful resources")}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {RESOURCES.map(g => (
              <div key={g.group} className={card}>
                <h3 className="font-semibold mb-2" style={{ color: "var(--text)" }}>{tr(g.group)}</h3>
                <ul className="space-y-2">
                  {g.items.map(([name, what, href]) => (
                    <li key={href}><a href={href} {...ext} style={a}>{tr(name)}</a><br /><span style={{ color: "var(--text-3)" }}>{tr(what)}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-3">{rich(tr("Related: <link>Health insurance</link> · <link2>Pension & 3a</link2> · <link3>Housing</link3> · <link4>Legal</link4> · <link5>First 30 days</link5> · <link6>Banking</link6> · <link7>Taxes</link7>"), { link: (chunk) => <Link href={tr.href("/living/krankenkasse")} style={a}>{chunk}</Link>, link2: (chunk) => <Link href={tr.href("/living/pension")} style={a}>{chunk}</Link>, link3: (chunk) => <Link href={tr.href("/living/housing")} style={a}>{chunk}</Link>, link4: (chunk) => <Link href={tr.href("/living/legal")} style={a}>{chunk}</Link>, link5: (chunk) => <Link href={tr.href("/living/first-30-days")} style={a}>{chunk}</Link>, link6: (chunk) => <Link href={tr.href("/living/banking")} style={a}>{chunk}</Link>, link7: (chunk) => <Link href={tr.href("/living/taxes")} style={a}>{chunk}</Link> })}</p>
      </div>
    </div>
  );
}
