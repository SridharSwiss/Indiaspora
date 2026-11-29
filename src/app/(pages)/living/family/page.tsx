import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";

// Sources (checked 28 Nov 2026):
//  BSV family allowances, benefits and conditions: https://www.bsv.admin.ch/en/family-allowances-benefits-and-conditions
//  BSV income compensation for parents (maternity, other-parent, adoption leave): https://www.bsv.admin.ch/en/income-compensation-parents
//  BAG health insurance requirement (3 months after arrival or birth): https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland
//  BAG vaccinations: https://www.bag.admin.ch/de/schweizerischer-impfplan
//  Stadt Zürich childcare FAQ: https://www.stadt-zuerich.ch/de/lebenslagen/jugend-und-familie/fruehe-kindheit/familienergaenzende-kinderbetreuung/faq.html
//  Basel-Stadt Kita Betreuungsbeiträge: https://www.bs.ch/ed/jfs/jfa/tagesbetreuung/kitas/beitraege
//  About Switzerland, compulsory education: https://www.aboutswitzerland.eda.admin.ch/en/compulsory-education
//  VFS Global, India in Switzerland, newborn passport & birth registration: https://www.vfsglobal.com/one-pager/india/switzerland/passport-services/pdf/PASSPORT%20ISSUE%20NEWBORN%20&%20BIRTH%20REGISTRATION.pdf
//  Embassy of India Berne, misc. consular services: https://indembassybern.gov.in/page/misc-services-information
//  Permanent Mission / Consulate of India Geneva, passport for a minor: https://pmindiaun.gov.in/pages/NzM,
//  BAG premium comparison (age categories 0-18, 19-25, 26+; priminfo.ch): https://www.bag.admin.ch/bag/en/home/versicherungen/krankenversicherung/krankenversicherung-versicherte-mit-wohnsitz-in-der-schweiz/praemien-kostenbeteiligung/praemienvergleich.html

const S = {
  famz: "https://www.bsv.admin.ch/en/family-allowances-benefits-and-conditions",
  leave: "https://www.bsv.admin.ch/en/income-compensation-parents",
  kvg: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland",
  vacc: "https://www.bag.admin.ch/de/schweizerischer-impfplan",
  zhKita: "https://www.stadt-zuerich.ch/de/lebenslagen/jugend-und-familie/fruehe-kindheit/familienergaenzende-kinderbetreuung/faq.html",
  bsKita: "https://www.bs.ch/ed/jfs/jfa/tagesbetreuung/kitas/beitraege",
  school: "https://www.aboutswitzerland.eda.admin.ch/en/compulsory-education",
  vfsBirth: "https://www.vfsglobal.com/one-pager/india/switzerland/passport-services/pdf/PASSPORT%20ISSUE%20NEWBORN%20&%20BIRTH%20REGISTRATION.pdf",
  berne: "https://indembassybern.gov.in/page/misc-services-information",
  geneva: "https://pmindiaun.gov.in/pages/NzM,",
  prem: "https://www.bag.admin.ch/bag/en/home/versicherungen/krankenversicherung/krankenversicherung-versicherte-mit-wohnsitz-in-der-schweiz/praemien-kostenbeteiligung/praemienvergleich.html",
};
const CHECKED = "28 November 2026";

export const metadata: Metadata = {
  title: "Moving to Switzerland with Kids: Family Guide for Indians (2026)",
  description: "Moving to Switzerland with children: family allowances (CHF 215/268 minimum), childcare, maternity and paternity leave, child health insurance, and Indian birth registration.",
  keywords: ["moving to switzerland with kids", "family allowance switzerland", "kinderzulagen", "maternity leave switzerland", "kita switzerland", "indian baby born in switzerland passport"],
  alternates: { canonical: "https://indiaspora.ch/living/family" },
};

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

export default function FamilyPage() {
  return (
    <div>
      <PageHeader
        title="Moving to Switzerland with Kids"
        subtitle="A practical family guide: allowances, childcare, parental leave, health insurance, school and paperwork for a baby born here."
        badge="Living guide"
        heroImage="/images/heroes/living-family.webp"
        heroImageAlt="Family walking together in a park"
        breadcrumbs={[{ label: "Living", href: "/living" }, { label: "Family" }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.75 }}>
        <div className={card}>
          <p className="font-semibold" style={{ color: "var(--text)" }}>In short</p>
          <ul className="mt-2 space-y-1">
            <li>• Register your children at the commune together with yourself when you arrive. The commune also tells you about school and childcare.</li>
            <li>• Insure every child for basic health insurance <strong>within 3 months</strong> of arrival (or of birth).</li>
            <li>• Claim <strong>family allowances</strong> via your employer: at least <strong>CHF 215</strong>/month per child, <strong>CHF 268</strong>/month in post-compulsory education.</li>
            <li>• Maternity leave: <strong>14 weeks</strong> at 80% (max CHF 220/day). Other parent: <strong>2 weeks</strong>.</li>
            <li>• Childcare (Kita / crèche) is not free; costs and subsidies depend on your canton and commune.</li>
            <li>• School starts at about age <strong>4</strong> with two years of Kindergarten in most cantons.</li>
          </ul>
        </div>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>Timeline for families</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-left" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead><tr style={{ color: "var(--text)" }}><th className="py-2 pr-4">When</th><th className="py-2">What to do</th></tr></thead>
              <tbody>
                <tr><td className="py-2 pr-4 align-top font-semibold">Before you move</td><td className="py-2">Check the family members on your permit application (see <Link href="/living/permits" style={{ color: "var(--in)" }}>permits</Link>). Collect birth and marriage certificates, school reports and vaccination records. Put Kita waiting lists in motion if you know your commune.</td></tr>
                <tr><td className="py-2 pr-4 align-top font-semibold">First week</td><td className="py-2">Register the whole family at the commune. Ask about the school your child is assigned to and language support.</td></tr>
                <tr><td className="py-2 pr-4 align-top font-semibold">First month</td><td className="py-2">Give your employer the documents for family allowances. Choose a health insurer for each child (deadline: 3 months). Find a paediatrician.</td></tr>
                <tr><td className="py-2 pr-4 align-top font-semibold">First year</td><td className="py-2">Keep vaccinations on the Swiss schedule. If a baby is born here, register the birth with the Indian mission (within one year) and apply for the passport.</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>Step by step</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li><strong>Register at the commune.</strong> Children are registered with you. See our <Link href="/living/first-30-days" style={{ color: "var(--in)" }}>first 30 days guide</Link>.</li>
            <li><strong>Health insurance.</strong> Children must be insured within three months of arrival or birth. On time, cover starts from arrival/birth; late, it only starts on enrolment and a surcharge can apply ({a(S.kvg, "BAG")}). Compare in our <Link href="/living/krankenkasse" style={{ color: "var(--in)" }}>Krankenkasse guide</Link>.</li>
            <li><strong>Family allowances.</strong> Employees claim through the employer or its family allowances fund; self-employed through their fund; people not working usually through the cantonal fund ({a(S.famz, "BSV")}). Employees qualify if they earn at least CHF 630/month subject to AHV contributions.</li>
            <li><strong>School.</strong> Your commune assigns a public school. Details in our <Link href="/living/education" style={{ color: "var(--in)" }}>education guide</Link>.</li>
            <li><strong>Childcare.</strong> Contact your commune for Kitas, day families (Tagesfamilien / accueil familial de jour) and after-school care (Hort / accueil parascolaire).</li>
            <li><strong>Paediatrician and vaccinations.</strong> Bring your child&apos;s Indian vaccination card; the doctor will compare it with the Swiss schedule from the {a(S.vacc, "BAG")}.</li>
          </ol>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>Key facts</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-left" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead><tr style={{ color: "var(--text)" }}><th className="py-2 pr-4">Benefit</th><th className="py-2 pr-4">Federal rule</th><th className="py-2">Source</th></tr></thead>
              <tbody>
                <tr><td className="py-2 pr-4">Child allowance</td><td className="py-2 pr-4">Min. CHF 215/month, birth to end of month of 16th birthday</td><td className="py-2">{a(S.famz, "BSV")}</td></tr>
                <tr><td className="py-2 pr-4">Education allowance</td><td className="py-2 pr-4">Min. CHF 268/month, from 15 (earliest) to 25 (latest) in post-compulsory education</td><td className="py-2">{a(S.famz, "BSV")}</td></tr>
                <tr><td className="py-2 pr-4">Birth / adoption allowance</td><td className="py-2 pr-4">One-off, only in some cantons (birth: FR, GE, JU, LU, NE, SZ, UR, VS, VD)</td><td className="py-2">{a(S.famz, "BSV")}</td></tr>
                <tr><td className="py-2 pr-4">Maternity leave</td><td className="py-2 pr-4">14 weeks, 80% of earnings, max CHF 220/day, one block after birth</td><td className="py-2">{a(S.leave, "BSV")}</td></tr>
                <tr><td className="py-2 pr-4">Other-parent (paternity) leave</td><td className="py-2 pr-4">2 weeks (10 working days), 80%, max CHF 220/day, within 6 months</td><td className="py-2">{a(S.leave, "BSV")}</td></tr>
                <tr><td className="py-2 pr-4">Adoption leave</td><td className="py-2 pr-4">2 weeks, shareable, child under 4, within 12 months</td><td className="py-2">{a(S.leave, "BSV")}</td></tr>
                <tr><td className="py-2 pr-4">Child health insurance</td><td className="py-2 pr-4">Compulsory, within 3 months of arrival or birth</td><td className="py-2">{a(S.kvg, "BAG")}</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>Childcare</h2>
          <p>Options are Kitas (crèches), day families (Tagesfamilien / Tagesmutter) and after-school care (Hort, Tagesschule, accueil parascolaire). Fees and subsidies are set locally, so there is no single Swiss price. Examples:</p>
          <ul className="mt-2 space-y-1">
            <li>• <strong>City of Zurich:</strong> subsidises places at contracted Kitas; see the {a(S.zhKita, "Stadt Zürich childcare FAQ")}.</li>
            <li>• <strong>Basel-Stadt:</strong> income-based Betreuungsbeiträge for children living in the canton at participating Kitas; see {a(S.bsKita, "bs.ch")}.</li>
            <li>• <strong>Geneva, Bern, Vaud and other cantons:</strong> ask your commune; we found no single official cantonal overview to link yet.</li>
          </ul>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>Baby born in Switzerland: Indian paperwork</h2>
          <p>The Swiss civil registry records the birth. For Indian citizenship and a passport, the birth must be registered with the Indian mission. The Embassy of India in Berne states the application should be made within one year of birth, and the child qualifies by descent if a parent is Indian at the time of birth. Birth registration is done together with the first passport application. See {a(S.vfsBirth, "VFS Global checklist (Berne)")}, {a(S.berne, "Embassy of India Berne")} and {a(S.geneva, "Consulate General Geneva")}. Renewals later: <Link href="/living/indian-passport-renewal-switzerland" style={{ color: "var(--in)" }}>passport renewal guide</Link>.</p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>Already living here? Changes as children grow</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-left" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead><tr style={{ color: "var(--text)" }}><th className="py-2 pr-4">Event</th><th className="py-2 pr-4">What changes</th><th className="py-2">Source</th></tr></thead>
              <tbody>
                <tr><td className="py-2 pr-4">Child turns 16</td><td className="py-2 pr-4">Child allowance ends at the end of that month. If the child is in post-compulsory education or training, the education allowance (min. CHF 268) is paid instead, already from age 15 if training starts earlier.</td><td className="py-2">{a(S.famz, "BSV")}</td></tr>
                <tr><td className="py-2 pr-4">In training up to 25</td><td className="py-2 pr-4">Education allowance continues until training ends, at the latest the end of the month of the 25th birthday.</td><td className="py-2">{a(S.famz, "BSV")}</td></tr>
                <tr><td className="py-2 pr-4">Another baby</td><td className="py-2 pr-4">Maternity leave (14 weeks) and other-parent leave (2 weeks) apply again for the new birth if the conditions are met. Claim a new child allowance; check if your canton pays a birth allowance.</td><td className="py-2">{a(S.leave, "BSV")}, {a(S.famz, "BSV")}</td></tr>
                <tr><td className="py-2 pr-4">Income changes</td><td className="py-2 pr-4">Childcare subsidies can change. In Basel-Stadt, Betreuungsbeiträge are based on income and assets in the latest tax assessment.</td><td className="py-2">{a(S.bsKita, "bs.ch")}</td></tr>
                <tr><td className="py-2 pr-4">Age 19 and 26</td><td className="py-2 pr-4">Health insurance premiums move from the children&apos;s category (0–18) to young adults (19–25), then to adults (26+). Compare premiums each autumn on priminfo.ch.</td><td className="py-2">{a(S.prem, "BAG")}</td></tr>
                <tr><td className="py-2 pr-4">Moving commune or canton</td><td className="py-2 pr-4">Register at the new commune; communes organise schooling, so the new commune assigns the school. Family allowance rates follow the canton&apos;s scheme.</td><td className="py-2">{a(S.school, "About Switzerland")}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3">School transitions (Sek I tracks, Gymnasium, apprenticeship) are explained in our <Link href="/living/education" style={{ color: "var(--in)" }}>education guide</Link>.</p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>Family reunification</h2>
          <p>Whether your spouse and children can join you depends on your permit type. See <Link href="/living/permits" style={{ color: "var(--in)" }}>permits</Link> and <Link href="/living/legal" style={{ color: "var(--in)" }}>legal help</Link>.</p>
        </section>

        <div className={card}>
          <p className="font-semibold" style={{ color: "var(--text)" }}>Tips for Indians</p>
          <ul className="mt-2 space-y-1">
            <li>• Unlike in India, children are not covered by a parent&apos;s health policy: each child needs their own policy.</li>
            <li>• Family allowances are paid via payroll, not a government portal; tell HR as soon as you join.</li>
            <li>• Only one allowance is paid per child, even if both parents work ({a(S.famz, "BSV")}).</li>
            <li>• School starts around age 4, earlier than many parents expect ({a(S.school, "About Switzerland")}).</li>
          </ul>
        </div>

        <div className={card}>
          <p className="font-semibold" style={{ color: "var(--text)" }}>Common mistakes to avoid</p>
          <ul className="mt-2 space-y-1">
            <li>• Missing the 3-month health insurance deadline for a newborn.</li>
            <li>• Not claiming family allowances in the first months.</li>
            <li>• Waiting too long to register a Swiss-born baby with the Indian mission.</li>
            <li>• Assuming Kita fees are the same everywhere.</li>
          </ul>
        </div>
      </div>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 text-sm" style={{ color: "var(--text-2)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>Useful resources</h2>
        <div className="space-y-6">
          {RESOURCES.map(g => (
            <div key={g.group} className="glass rounded-2xl p-6">
              <p className="font-semibold mb-2" style={{ color: "var(--text)" }}>{g.group}</p>
              <ul className="space-y-1">
                {g.items.map(([n, d, u]) => <li key={u + n}><a href={u} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)", fontWeight: 600 }}>{n}</a> — {d}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <FaqSection faqs={PAGE_FAQS} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-6 text-sm" style={{ color: "var(--text-2)" }}>
        <div className={card}>
          <p className="font-semibold" style={{ color: "var(--text)" }}>Official sources</p>
          <ul className="mt-2 space-y-1 break-all">
            {Object.values(S).map(u => <li key={u}>{a(u, u)}</li>)}
          </ul>
          <p className="text-xs mt-3" style={{ color: "var(--text-3)" }}>Information checked {CHECKED}. Rules change: confirm on the official pages before acting.</p>
        </div>
        <p>Related: <Link href="/living/education" style={{ color: "var(--in)" }}>Education</Link> · <Link href="/living/krankenkasse" style={{ color: "var(--in)" }}>Krankenkasse</Link> · <Link href="/living/permits" style={{ color: "var(--in)" }}>Permits</Link> · <Link href="/living/housing" style={{ color: "var(--in)" }}>Housing</Link> · <Link href="/living/taxes" style={{ color: "var(--in)" }}>Taxes</Link> · <Link href="/living/first-30-days" style={{ color: "var(--in)" }}>First 30 days</Link></p>
      </div>
    </div>
  );
}
