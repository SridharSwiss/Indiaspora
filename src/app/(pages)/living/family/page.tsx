import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
// Sources (checked 28 Nov 2026):
//  BSV family allowances, benefits and conditions: https://www.bsv.admin.ch/en/family-allowances-benefits-and-conditions
//  BSV income compensation for parents (maternity, other-parent, adoption leave): https://www.bsv.admin.ch/en/income-compensation-parents
//  BAG health insurance requirement (3 months after arrival or birth): https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland
//  BAG vaccinations: https://www.bag.admin.ch/de/schweizerischer-impfplan
//  Stadt Zürich childcare FAQ: https://www.stadt-zuerich.ch/de/lebenslagen/jugend-und-familie/fruehe-kindheit/familienergaenzende-kinderbetreuung/faq.html
//  Basel-Stadt Kita Betreuungsbeiträge: https://www.bs.ch/ed/jfs/jfa/tagesbetreuung/kitas/beitraege
//  About Switzerland, compulsory education: https://www.aboutswitzerland.eda.admin.ch/en/compulsory-education
//  VFS Global, India in Switzerland, newborn passport & birth registration: https://www.vfsglobal.com/one-pager/india/switzerland/passport-services/pdf/PASSPORT%20ISSUE%20NEWBORN%20&%20BIRTH%20REGISTRATION.pdf
//  Embassy of India Berne, misc. consular services: https://www.indembassybern.gov.in/page/misc-services-information/
//  Permanent Mission / Consulate of India Geneva, passport for a minor: https://pmindiaun.gov.in/pages/NzM,
//  BAG premium comparison (age categories 0-18, 19-25, 26+; priminfo.ch): https://www.priminfo.admin.ch/

const S = {
  famz: "https://www.bsv.admin.ch/en/family-allowances-benefits-and-conditions",
  leave: "https://www.bsv.admin.ch/en/income-compensation-parents",
  kvg: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland",
  vacc: "https://www.bag.admin.ch/de/schweizerischer-impfplan",
  zhKita: "https://www.stadt-zuerich.ch/de/lebenslagen/jugend-und-familie/fruehe-kindheit/familienergaenzende-kinderbetreuung/faq.html",
  bsKita: "https://www.bs.ch/ed/jfs/jfa/tagesbetreuung/kitas/beitraege",
  school: "https://www.aboutswitzerland.eda.admin.ch/en/compulsory-education",
  vfsBirth: "https://www.vfsglobal.com/one-pager/india/switzerland/passport-services/pdf/PASSPORT%20ISSUE%20NEWBORN%20&%20BIRTH%20REGISTRATION.pdf",
  berne: "https://www.indembassybern.gov.in/page/misc-services-information/",
  geneva: "https://pmindiaun.gov.in/pages/NzM,",
  prem: "https://www.priminfo.admin.ch/",
};
const CHECKED = "28 November 2026";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Moving to Switzerland with Kids: Family Guide"),
    description: tr("Moving to Switzerland with kids: family allowances (min. CHF 215/268), childcare, parental leave, child health insurance and Indian birth registration."),
    keywords: ["moving to switzerland with kids", "family allowance switzerland", "kinderzulagen", "maternity leave switzerland", "kita switzerland", "indian baby born in switzerland passport"],
    alternates: await seoAlternates("/living/family"),
  };
}

const PAGE_FAQS: Faq[] = [
  { q: "How much is the child allowance in Switzerland?", a: "The federal minimum is CHF 215 per child per month (child allowance, up to age 16) and CHF 268 per month (education allowance, from 15 at the earliest to 25 at the latest, while in post-compulsory education). Many cantons pay more." },
  { q: "How do I apply for family allowances?", a: "Employees apply through their employer, which passes the claim to its family allowances fund (Familienausgleichskasse / caisse d'allocations familiales). Self-employed people apply to their own fund; people not in work usually apply to the cantonal fund. Only one allowance is paid per child." },
  { q: "How long is maternity leave in Switzerland?", a: "14 weeks, paid at 80% of average prior earnings, up to CHF 220 per day. It must be taken in one block right after birth. You need 9 months of insurance contributions before the birth and at least 5 months of paid work in that time." },
  { q: "Is there paternity leave?", a: "Yes. The other parent gets 2 weeks (10 working days) at 80% of earnings, up to CHF 220 per day, to be taken within 6 months of the birth, in one block or as single days." },
  { q: "Do I need health insurance for my child?", a: "Yes. Basic health insurance is compulsory. You must insure children within three months of arriving in Switzerland, and a newborn within three months of birth. If you are on time, cover is backdated." },
  { q: "My baby was born in Switzerland. How do I get an Indian passport?", a: "First register the birth with the Indian mission (Embassy in Berne via VFS Global, or the Consulate General in Geneva), then apply for the child's passport. The Embassy says registration should be made within one year of birth. Check the official pages for current documents and fees." },
  { q: "What happens to the allowance when my child turns 16?", a: "The child allowance stops. If your child is in post-compulsory education or training (Gymnasium, apprenticeship, university), you get the education allowance of at least CHF 268 per month until training ends, at the latest at age 25." },
  { q: "Is childcare subsidised?", a: "Rules are set by each canton or commune. For example, the City of Zurich subsidises places at contracted Kitas, and Basel-Stadt pays income-based Betreuungsbeiträge. Ask your commune what applies where you live." },
];

const RESOURCES: { group: string; items: [string, string, string][] }[] = [
  { group: "Official information", items: [
    ["ch.ch: family allowances", "Plain-language federal overview of family allowances", "https://www.ch.ch/en/work/family-and-work/family-allowance"],
    ["BSV: family allowances, benefits and conditions", "Federal minimum amounts, age limits, who pays", "https://www.bsv.admin.ch/en/family-allowances-benefits-and-conditions"],
    ["BSV: family allowances FAQ", "Official answers to common allowance questions", "https://faq.bsv.admin.ch/en/family-allowances"],
    ["BSV: income compensation for parents", "Maternity, other-parent and adoption leave pay", "https://www.bsv.admin.ch/en/income-compensation-parents"],
    ["BAG: health insurance for residents", "Compulsory health insurance basics", "https://www.bag.admin.ch/en/health-insurance-for-people-resident-in-switzerland"],
    ["BAG: Swiss vaccination schedule", "Official recommended vaccinations for children (DE/FR/IT)", "https://www.bag.admin.ch/de/schweizerischer-impfplan"],
  ]},
  { group: "Tools & calculators", items: [
    ["priminfo.admin.ch", "Federal premium calculator for children's health insurance", "https://www.priminfo.admin.ch/en/praemien"],
    ["AHV/IV information centre", "Leaflets on maternity and family allowance claims", "https://www.ahv-iv.ch/en/"],
  ]},
  { group: "Forms & how to apply (Indian paperwork)", items: [
    ["VFS Global: newborn passport & birth registration (Berne)", "Checklist for a baby born in Switzerland", "https://www.vfsglobal.com/one-pager/india/switzerland/passport-services/pdf/PASSPORT%20ISSUE%20NEWBORN%20&%20BIRTH%20REGISTRATION.pdf"],
    ["VFS Global: passport services", "Indian passport services in Switzerland", "https://www.vfsglobal.com/one-pager/india/switzerland/passport-services/index.html"],
    ["Consulate General of India, Geneva", "Passport for a minor (Geneva jurisdiction)", "https://pmindiaun.gov.in/pages/NzM,"],
  ]},
  { group: "Contacts by canton", items: [
    ["Zurich: Stadt Zürich childcare FAQ", "Kita places and subsidies in the city of Zurich", "https://www.stadt-zuerich.ch/de/lebenslagen/jugend-und-familie/fruehe-kindheit/familienergaenzende-kinderbetreuung/faq.html"],
    ["Geneva: enrol a child in primary school", "Canton of Geneva school enrolment", "https://www.ge.ch/inscrire-mon-enfant-ecole-primaire"],
    ["Geneva: after-school activities (parascolaire)", "City of Geneva after-school care registration", "https://www.geneve.ch/demarches/animation-parascolaire"],
    ["Basel-Stadt: Kita Betreuungsbeiträge", "Income-based Kita subsidies", "https://www.bs.ch/ed/jfs/jfa/tagesbetreuung/kitas/beitraege"],
    ["Bern: Betreuungsgutscheine", "Canton of Bern childcare vouchers", "https://www.be.ch/bg"],
    ["Bern: kiBon", "Online application for Bern childcare vouchers", "https://www.kibon.ch/"],
    ["Vaud: joining compulsory school", "Canton of Vaud enrolment for new pupils", "https://www.vd.ch/formation/enseignement-obligatoire-et-pedagogie-specialisee/rejoindre-lecole-obligatoire"],
  ]},
  { group: "Help & advice", items: [
    ["kibesuisse", "Swiss association of childcare organisations", "https://www.kibesuisse.ch/"],
  ]},
];

const card = "glass rounded-2xl p-6";
const h2 = "text-2xl font-bold mb-4";
const a = (href: string, label: string) => <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>{label}</a>;

export default async function FamilyPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader width="4xl"
        title={tr("Moving to Switzerland with Kids")}
        subtitle={tr("A practical family guide: allowances, childcare, parental leave, health insurance, school and paperwork for a baby born here.")}
        badge={tr("Living guide")}
        heroImage="/images/heroes/living-family.webp"
        heroImageAlt={tr("Family walking together in a park")}
        breadcrumbs={[{ label: tr("Living"), href: tr.href("/living") }, { label: tr("Family") }]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-3">
        <KeyFacts checked="2026-12-05" facts={[
        { text: "Child allowance: at least <b>CHF 215</b> a month per child up to age 16; education allowance at least <b>CHF 268</b> up to age 25.", source: "https://www.bsv.admin.ch/en/family-allowances-benefits-and-conditions" },
        { text: "Maternity leave: <b>14 weeks</b> at 80% of earnings, up to CHF 220 a day.", source: "https://www.bsv.admin.ch/en/income-compensation-parents" },
        { text: "The other parent gets <b>2 weeks</b> of paid leave within 6 months of the birth.", source: "https://www.bsv.admin.ch/en/income-compensation-parents" },
        { text: "A birth in Switzerland is reported to the civil register office of the place of birth within <b>3 days</b>.", source: "https://www.ch.ch/en/family-and-partnership/maternity-and-paternity/pregnancy-and-birth/registering-a-birth/" },
        { text: "Newborns must be insured within <b>3 months</b> of birth; cover is then backdated.", source: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland" },
        { text: "The Indian passport for a newborn takes about 5 to 7 weeks after VFS Bern receives all documents.", source: "https://www.vfsglobal.com/one-pager/india/switzerland/passport-services/pdf/PASSPORT%20ISSUE%20NEWBORN%20&%20BIRTH%20REGISTRATION.pdf" },
        ]} />
        <p className="text-sm" style={{ color: "var(--text-2)" }}>{rich(tr("See also our guides on <l0>having a baby</l0>, <l1>seniors and wellbeing</l1>, <l2>when someone dies</l2>."), { l0: (c) => <Link href={tr.href("/living/having-a-baby")} style={{ color: "var(--in)", fontWeight: 600 }}>{c}</Link>, l1: (c) => <Link href={tr.href("/living/seniors-wellbeing")} style={{ color: "var(--in)", fontWeight: 600 }}>{c}</Link>, l2: (c) => <Link href={tr.href("/living/death-repatriation")} style={{ color: "var(--in)", fontWeight: 600 }}>{c}</Link> })}</p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.75 }}>
        <div className={card}>
          <p className="font-semibold" style={{ color: "var(--text)" }}>{tr("In short")}</p>
          <ul className="mt-2 space-y-1">
            <li>{tr("• Register your children at the commune together with yourself when you arrive. The commune also tells you about school and childcare.")}</li>
            <li>{rich(tr("• Insure every child for basic health insurance <b>within 3 months</b> of arrival (or of birth)."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{rich(tr("• Claim <b>family allowances</b> via your employer: at least <b>CHF 215</b>/month per child, <b>CHF 268</b>/month in post-compulsory education."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{rich(tr("• Maternity leave: <b>14 weeks</b> at 80% (max CHF 220/day). Other parent: <b>2 weeks</b>."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{tr("• Childcare (Kita / crèche) is not free; costs and subsidies depend on your canton and commune.")}</li>
            <li>{rich(tr("• School starts at about age <b>4</b> with two years of Kindergarten in most cantons."), { b: (c) => <strong>{c}</strong> })}</li>
          </ul>
        </div>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Timeline for families")}</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-left" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead><tr style={{ color: "var(--text)" }}><th className="py-2 pr-4">{tr("When")}</th><th className="py-2">{tr("What to do")}</th></tr></thead>
              <tbody>
                <tr><td className="py-2 pr-4 align-top font-semibold">{tr("Before you move")}</td><td className="py-2">{rich(tr("Check the family members on your permit application (see <link>permits</link>). Collect birth and marriage certificates, school reports and vaccination records. Put Kita waiting lists in motion if you know your commune."), { link: (chunk) => <Link href={tr.href("/living/permits")} style={{ color: "var(--in)" }}>{chunk}</Link> })}</td></tr>
                <tr><td className="py-2 pr-4 align-top font-semibold">{tr("First week")}</td><td className="py-2">{tr("Register the whole family at the commune. Ask about the school your child is assigned to and language support.")}</td></tr>
                <tr><td className="py-2 pr-4 align-top font-semibold">{tr("First month")}</td><td className="py-2">{tr("Give your employer the documents for family allowances. Choose a health insurer for each child (deadline: 3 months). Find a paediatrician.")}</td></tr>
                <tr><td className="py-2 pr-4 align-top font-semibold">{tr("First year")}</td><td className="py-2">{tr("Keep vaccinations on the Swiss schedule. If a baby is born here, register the birth with the Indian mission (within one year) and apply for the passport.")}</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Step by step")}</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>{rich(tr("<b>Register at the commune.</b> Children are registered with you. See our <link>first 30 days guide</link>."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <Link href={tr.href("/living/first-30-days")} style={{ color: "var(--in)" }}>{chunk}</Link> })}</li>
            <li>{rich(tr("<b>Health insurance.</b> Children must be insured within three months of arrival or birth. On time, cover starts from arrival/birth; late, it only starts on enrolment and a surcharge can apply (<link/>). Compare in our <link2>Krankenkasse guide</link2>."), { b: (chunk) => <strong>{chunk}</strong>, link: () => a(S.kvg, "BAG"), link2: (chunk) => <Link href={tr.href("/living/krankenkasse")} style={{ color: "var(--in)" }}>{chunk}</Link> })}</li>
            <li>{rich(tr("<b>Family allowances.</b> Employees claim through the employer or its family allowances fund; self-employed through their fund; people not working usually through the cantonal fund (<link/>). Employees qualify if they earn at least CHF 630/month subject to AHV contributions."), { b: (chunk) => <strong>{chunk}</strong>, link: () => a(S.famz, "BSV") })}</li>
            <li>{rich(tr("<b>School.</b> Your commune assigns a public school. Details in our <link>education guide</link>."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <Link href={tr.href("/living/education")} style={{ color: "var(--in)" }}>{chunk}</Link> })}</li>
            <li><strong>{tr("Childcare.")}</strong>{" "}{tr("Contact your commune for Kitas, day families (Tagesfamilien / accueil familial de jour) and after-school care (Hort / accueil parascolaire).")}</li>
            <li>{rich(tr("<b>Paediatrician and vaccinations.</b> Bring your child's Indian vaccination card; the doctor will compare it with the Swiss schedule from the <link/>."), { b: (chunk) => <strong>{chunk}</strong>, link: () => a(S.vacc, "BAG") })}</li>
          </ol>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Key facts")}</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-left" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead><tr style={{ color: "var(--text)" }}><th className="py-2 pr-4">{tr("Benefit")}</th><th className="py-2 pr-4">{tr("Federal rule")}</th><th className="py-2">{tr("Source")}</th></tr></thead>
              <tbody>
                <tr><td className="py-2 pr-4">{tr("Child allowance")}</td><td className="py-2 pr-4">{tr("Min. CHF 215/month, birth to end of month of 16th birthday")}</td><td className="py-2">{a(S.famz, "BSV")}</td></tr>
                <tr><td className="py-2 pr-4">{tr("Education allowance")}</td><td className="py-2 pr-4">{tr("Min. CHF 268/month, from 15 (earliest) to 25 (latest) in post-compulsory education")}</td><td className="py-2">{a(S.famz, "BSV")}</td></tr>
                <tr><td className="py-2 pr-4">{tr("Birth / adoption allowance")}</td><td className="py-2 pr-4">{tr("One-off, only in some cantons (birth: FR, GE, JU, LU, NE, SZ, UR, VS, VD)")}</td><td className="py-2">{a(S.famz, "BSV")}</td></tr>
                <tr><td className="py-2 pr-4">{tr("Maternity leave")}</td><td className="py-2 pr-4">{tr("14 weeks, 80% of earnings, max CHF 220/day, one block after birth")}</td><td className="py-2">{a(S.leave, "BSV")}</td></tr>
                <tr><td className="py-2 pr-4">{tr("Other-parent (paternity) leave")}</td><td className="py-2 pr-4">{tr("2 weeks (10 working days), 80%, max CHF 220/day, within 6 months")}</td><td className="py-2">{a(S.leave, "BSV")}</td></tr>
                <tr><td className="py-2 pr-4">{tr("Adoption leave")}</td><td className="py-2 pr-4">{tr("2 weeks, shareable, child under 4, within 12 months")}</td><td className="py-2">{a(S.leave, "BSV")}</td></tr>
                <tr><td className="py-2 pr-4">{tr("Child health insurance")}</td><td className="py-2 pr-4">{tr("Compulsory, within 3 months of arrival or birth")}</td><td className="py-2">{a(S.kvg, "BAG")}</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Childcare")}</h2>
          <p>{tr("Options are Kitas (crèches), day families (Tagesfamilien / Tagesmutter) and after-school care (Hort, Tagesschule, accueil parascolaire). Fees and subsidies are set locally, so there is no single Swiss price. Examples:")}</p>
          <ul className="mt-2 space-y-1">
            <li>{rich(tr("• <b>City of Zurich:</b> subsidises places at contracted Kitas; see the <link/>."), { b: (chunk) => <strong>{chunk}</strong>, link: () => a(S.zhKita, "Stadt Zürich childcare FAQ") })}</li>
            <li>{rich(tr("• <b>Basel-Stadt:</b> income-based Betreuungsbeiträge for children living in the canton at participating Kitas; see <link/>."), { b: (chunk) => <strong>{chunk}</strong>, link: () => a(S.bsKita, "bs.ch") })}</li>
            <li>{rich(tr("• <b>Geneva, Bern, Vaud and other cantons:</b> ask your commune; we found no single official cantonal overview to link yet."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          </ul>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Baby born in Switzerland: Indian paperwork")}</h2>
          <p>{rich(tr("The Swiss civil registry records the birth. For Indian citizenship and a passport, the birth must be registered with the Indian mission. The Embassy of India in Berne states the application should be made within one year of birth, and the child qualifies by descent if a parent is Indian at the time of birth. Birth registration is done together with the first passport application. See <link/>, <link2/> and <link3/>. Renewals later: <link4>passport renewal guide</link4>."), { link: () => a(S.vfsBirth, "VFS Global checklist (Berne)"), link2: () => a(S.berne, "Embassy of India Berne"), link3: () => a(S.geneva, "Consulate General Geneva"), link4: (chunk) => <Link href={tr.href("/living/indian-passport-renewal-switzerland")} style={{ color: "var(--in)" }}>{chunk}</Link> })}</p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Already living here? Changes as children grow")}</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-left" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead><tr style={{ color: "var(--text)" }}><th className="py-2 pr-4">{tr("Event")}</th><th className="py-2 pr-4">{tr("What changes")}</th><th className="py-2">{tr("Source")}</th></tr></thead>
              <tbody>
                <tr><td className="py-2 pr-4">{tr("Child turns 16")}</td><td className="py-2 pr-4">{tr("Child allowance ends at the end of that month. If the child is in post-compulsory education or training, the education allowance (min. CHF 268) is paid instead, already from age 15 if training starts earlier.")}</td><td className="py-2">{a(S.famz, "BSV")}</td></tr>
                <tr><td className="py-2 pr-4">{tr("In training up to 25")}</td><td className="py-2 pr-4">{tr("Education allowance continues until training ends, at the latest the end of the month of the 25th birthday.")}</td><td className="py-2">{a(S.famz, "BSV")}</td></tr>
                <tr><td className="py-2 pr-4">{tr("Another baby")}</td><td className="py-2 pr-4">{tr("Maternity leave (14 weeks) and other-parent leave (2 weeks) apply again for the new birth if the conditions are met. Claim a new child allowance; check if your canton pays a birth allowance.")}</td><td className="py-2">{a(S.leave, "BSV")}, {a(S.famz, "BSV")}</td></tr>
                <tr><td className="py-2 pr-4">{tr("Income changes")}</td><td className="py-2 pr-4">{tr("Childcare subsidies can change. In Basel-Stadt, Betreuungsbeiträge are based on income and assets in the latest tax assessment.")}</td><td className="py-2">{a(S.bsKita, "bs.ch")}</td></tr>
                <tr><td className="py-2 pr-4">{tr("Age 19 and 26")}</td><td className="py-2 pr-4">{tr("Health insurance premiums move from the children's category (0–18) to young adults (19–25), then to adults (26+). Compare premiums each autumn on priminfo.ch.")}</td><td className="py-2">{a(S.prem, "BAG")}</td></tr>
                <tr><td className="py-2 pr-4">{tr("Moving commune or canton")}</td><td className="py-2 pr-4">{tr("Register at the new commune; communes organise schooling, so the new commune assigns the school. Family allowance rates follow the canton's scheme.")}</td><td className="py-2">{a(S.school, "About Switzerland")}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3">{rich(tr("School transitions (Sek I tracks, Gymnasium, apprenticeship) are explained in our <link>education guide</link>."), { link: (chunk) => <Link href={tr.href("/living/education")} style={{ color: "var(--in)" }}>{chunk}</Link> })}</p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Family reunification")}</h2>
          <p>{rich(tr("Whether your spouse and children can join you depends on your permit type. See <link>permits</link> and <link2>legal help</link2>."), { link: (chunk) => <Link href={tr.href("/living/permits")} style={{ color: "var(--in)" }}>{chunk}</Link>, link2: (chunk) => <Link href={tr.href("/living/legal")} style={{ color: "var(--in)" }}>{chunk}</Link> })}</p>
        </section>

        <div className={card}>
          <p className="font-semibold" style={{ color: "var(--text)" }}>{tr("Tips for Indians")}</p>
          <ul className="mt-2 space-y-1">
            <li>{tr("• Unlike in India, children are not covered by a parent's health policy: each child needs their own policy.")}</li>
            <li>{tr("• Family allowances are paid via payroll, not a government portal; tell HR as soon as you join.")}</li>
            <li>{rich(tr("• Only one allowance is paid per child, even if both parents work (<link/>)."), { link: () => a(S.famz, "BSV") })}</li>
            <li>{rich(tr("• School starts around age 4, earlier than many parents expect (<link/>)."), { link: () => a(S.school, "About Switzerland") })}</li>
          </ul>
        </div>

        <div className={card}>
          <p className="font-semibold" style={{ color: "var(--text)" }}>{tr("Common mistakes to avoid")}</p>
          <ul className="mt-2 space-y-1">
            <li>{tr("• Missing the 3-month health insurance deadline for a newborn.")}</li>
            <li>{tr("• Not claiming family allowances in the first months.")}</li>
            <li>{tr("• Waiting too long to register a Swiss-born baby with the Indian mission.")}</li>
            <li>{tr("• Assuming Kita fees are the same everywhere.")}</li>
          </ul>
        </div>
      </div>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 text-sm" style={{ color: "var(--text-2)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Useful resources")}</h2>
        <div className="space-y-6">
          {RESOURCES.map(g => (
            <div key={g.group} className="glass rounded-2xl p-6">
              <p className="font-semibold mb-2" style={{ color: "var(--text)" }}>{tr(g.group)}</p>
              <ul className="space-y-1">
                {g.items.map(([n, d, u]) => <li key={u + n}><a href={u} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)", fontWeight: 600 }}>{n}</a> — {tr(d)}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />
      <RelatedGuides paths={["/living/education", "/living/healthcare", "/living/krankenkasse", "/living/parents-visiting", "/living/indian-passport-renewal-switzerland"]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-6 text-sm" style={{ color: "var(--text-2)" }}>
        <p>{rich(tr("Related: <link>Education</link> · <link2>Krankenkasse</link2> · <link3>Permits</link3> · <link4>Housing</link4> · <link5>Taxes</link5> · <link6>First 30 days</link6>"), { link: (chunk) => <Link href={tr.href("/living/education")} style={{ color: "var(--in)" }}>{chunk}</Link>, link2: (chunk) => <Link href={tr.href("/living/krankenkasse")} style={{ color: "var(--in)" }}>{chunk}</Link>, link3: (chunk) => <Link href={tr.href("/living/permits")} style={{ color: "var(--in)" }}>{chunk}</Link>, link4: (chunk) => <Link href={tr.href("/living/housing")} style={{ color: "var(--in)" }}>{chunk}</Link>, link5: (chunk) => <Link href={tr.href("/living/taxes")} style={{ color: "var(--in)" }}>{chunk}</Link>, link6: (chunk) => <Link href={tr.href("/living/first-30-days")} style={{ color: "var(--in)" }}>{chunk}</Link> })}</p>
      </div>
    </div>
  );
}
