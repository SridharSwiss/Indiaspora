import OrgLogo from "@/components/ui/OrgLogo";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import RelatedGuides from "@/components/guide/RelatedGuides";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
// Sources (checked 28 Nov 2026):
//  About Switzerland (FDFA), compulsory education: https://www.aboutswitzerland.eda.admin.ch/en/compulsory-education
//  Federal Constitution Art. 19 & 62 (free basic education): https://www.fedlex.admin.ch/eli/cc/1999/404/en
//  Canton Zurich, school entry for newcomers: https://www.zh.ch/de/bildung/informationen-fuer-schulen/informationen-volksschule/schulinfo-schule-migration/schulinfo-einschulung-neuzugezogene.html
//  Canton Zurich, DaZ: https://www.zh.ch/de/bildung/informationen-fuer-schulen/informationen-volksschule/volksschule-schulinfo-besonderer-bildungsbedarf/volksschule-angebote-regelschule/volksschule-schulinfo-deutsch-als-zweitsprache-daz.html
//  Canton Zurich, Sekundarschule: https://www.zh.ch/de/bildung/schulen/volksschule/sekundarschule.html
//  Canton Zurich, Langgymnasium exam: https://www.zh.ch/de/bildung/schulen/maturitaetsschule/zentrale-aufnahmepruefung/pruefung-fuer-das-langgymnasium.html
//  Canton Zurich, Kurzgymnasium exam: https://www.zh.ch/de/bildung/schulen/maturitaetsschule/zentrale-aufnahmepruefung/pruefung-fuer-das-kurzgymnasium.html
//  ETH Zurich Master's admission, international Bachelor: https://ethz.ch/en/studies/master/application/international-bachelor/prerequisites.html
//  ETH Zurich Master's application dates: https://ethz.ch/en/studies/master/application/dates.html
//  School websites: https://www.icsz.ch/ , https://www.zis.ch/ , https://www.iil.ch/

const SRC = {
  about: "https://www.aboutswitzerland.eda.admin.ch/en/compulsory-education",
  const: "https://www.fedlex.admin.ch/eli/cc/1999/404/en",
  zhNew: "https://www.zh.ch/de/bildung/informationen-fuer-schulen/informationen-volksschule/schulinfo-schule-migration/schulinfo-einschulung-neuzugezogene.html",
  zhDaz: "https://www.zh.ch/de/bildung/informationen-fuer-schulen/informationen-volksschule/volksschule-schulinfo-besonderer-bildungsbedarf/volksschule-angebote-regelschule/volksschule-schulinfo-deutsch-als-zweitsprache-daz.html",
  zhSek: "https://www.zh.ch/de/bildung/schulen/volksschule/sekundarschule.html",
  zhLang: "https://www.zh.ch/de/bildung/schulen/maturitaetsschule/zentrale-aufnahmepruefung/pruefung-fuer-das-langgymnasium.html",
  zhKurz: "https://www.zh.ch/de/bildung/schulen/maturitaetsschule/zentrale-aufnahmepruefung/pruefung-fuer-das-kurzgymnasium.html",
  ethPre: "https://ethz.ch/en/studies/master/application/international-bachelor/prerequisites.html",
  ethDates: "https://ethz.ch/en/studies/master/application/dates.html",
  famz: "https://www.bsv.admin.ch/en/family-allowances-benefits-and-conditions",
};
const lnk = (href: string, label: string) => <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>{label}</a>;

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Swiss School System Explained for Indian Parents"),
    description: tr("Swiss school system for Indian families: school from age 4, free public schools by address, DaZ German support, Sek I tracks, Gymnasium or apprenticeship."),
    keywords: ["swiss school system", "school in switzerland for indian children", "harmos", "kindergarten switzerland age", "gymnasium zurich exam", "ETH admission indian degree"],
    alternates: await seoAlternates("/living/education"),
  };
}

const PAGE_FAQS: Faq[] = [
  { q: "At what age does school start in Switzerland?", a: "Compulsory schooling lasts 11 years and starts at about age 4 with Kindergarten, which usually lasts two years. Exact cut-off dates are set by the canton." },
  { q: "Is public school free?", a: "Yes. The Federal Constitution guarantees sufficient basic education free of charge in public schools." },
  { q: "How is the school chosen?", a: "Communes organise schooling, and children normally go to the public school assigned for their address. Ask your commune's school office after registering." },
  { q: "My child speaks no German or French. What happens?", a: "Cantons offer language support. In Canton Zurich, children whose first language is not German are entitled to DaZ (German as a second language) lessons, and communes can run reception classes for newcomers." },
  { q: "What happens after primary school?", a: "Lower secondary (Sek I), usually 3 years, follows after primary school with tracks by level. Afterwards students choose between vocational education and training (apprenticeship) and general education such as Gymnasium leading to the Matura." },
  { q: "How do children get into Gymnasium in Zurich?", a: "By passing the central entrance exam (ZAP), held once a year in early March: after 6th grade for the 6-year Langgymnasium, or from Sek 2nd/3rd year for the 4-year Kurzgymnasium. There is a probation period after entry." },
  { q: "Can I study at ETH with an Indian Bachelor's degree?", a: "Yes, if the degree is from a recognised university, covers at least 3 years / 180 ECTS and is equivalent to the ETH Bachelor; good to very good grades are required. Foreign-degree applicants apply in the international window (for autumn 2027 entry: 1–30 November 2026)." },
  { q: "Do I still get family allowances when my child is at Gymnasium or in an apprenticeship?", a: "Yes. From 15 (at the earliest) the education allowance of at least CHF 268 per month is paid while the child is in post-compulsory education, up to age 25 at the latest." },
];

const RESOURCES: { group: string; items: [string, string, string][] }[] = [
  { group: "Official information", items: [
    ["About Switzerland: compulsory education", "Federal overview of the school system", "https://www.aboutswitzerland.eda.admin.ch/en/compulsory-education"],
    ["Federal Constitution (Art. 19, 62)", "Right to free basic education", "https://www.fedlex.admin.ch/eli/cc/1999/404/en"],
    ["swissuniversities", "Umbrella body of Swiss universities, admission info", "https://www.swissuniversities.ch/en/"],
  ]},
  { group: "Tools & orientation", items: [
    ["berufsberatung.ch", "Official career and apprenticeship guidance (DE)", "https://www.berufsberatung.ch/"],
    ["orientation.ch", "Official career and study guidance (FR)", "https://www.orientation.ch/"],
  ]},
  { group: "Forms & how to apply", items: [
    ["ETH Zurich: Master's prerequisites (international Bachelor)", "Admission rules for foreign degrees", "https://ethz.ch/en/studies/master/application/international-bachelor/prerequisites.html"],
    ["ETH Zurich: application dates", "Application windows", "https://ethz.ch/en/studies/master/application/dates.html"],
    ["EPFL: admission", "Admission to EPFL programmes", "https://www.epfl.ch/education/admission/"],
    ["Zurich: central Gymnasium exam (ZAP)", "Dates and rules of the entrance exam", "https://www.zh.ch/de/bildung/schulen/maturitaetsschule/zentrale-aufnahmepruefung.html"],
  ]},
  { group: "Contacts by canton", items: [
    ["Zurich: Volksschule", "Canton of Zurich public schools", "https://www.zh.ch/de/bildung/schulen/volksschule.html"],
    ["Zurich: newcomers at school", "School entry for newly arrived children", "https://www.zh.ch/de/bildung/informationen-fuer-schulen/informationen-volksschule/schulinfo-schule-migration/schulinfo-einschulung-neuzugezogene.html"],
    ["Stadt Zürich: German as a second language", "DaZ support in city schools", "https://www.stadt-zuerich.ch/web/de/bildung/volksschule/unterstuetzung-foerderung/deutsch-als-zweitsprache.html"],
    ["Zurich: Gymnasium", "Canton of Zurich Gymnasium overview", "https://www.zh.ch/de/bildung/schulen/maturitaetsschule/gymnasium.html"],
    ["Geneva: enrol in primary school", "Canton of Geneva enrolment", "https://www.ge.ch/inscrire-mon-enfant-ecole-primaire"],
    ["Basel-Stadt: Volksschulen", "Basel-Stadt public schools", "https://www.bs.ch/ed/volksschulen"],
    ["Vaud: joining compulsory school", "Enrolment of new pupils in Vaud", "https://www.vd.ch/formation/enseignement-obligatoire-et-pedagogie-specialisee/rejoindre-lecole-obligatoire"],
    ["Vaud: how compulsory school works", "Stages of Vaud compulsory school", "https://www.vd.ch/formation/enseignement-obligatoire-et-pedagogie-specialisee/deroulement-de-lecole-obligatoire-dans-le-canton-de-vaud/"],
  ]},
  { group: "International schools (official sites)", items: [
    ["Inter-Community School Zurich", "IB school, Zumikon", "https://www.icsz.ch/"],
    ["Zurich International School", "International school, Zurich region", "https://www.zis.ch/"],
    ["Institut International de Lancy", "International school, Geneva", "https://www.iil.ch/"],
  ]},
];

const schoolTypes = [
  { name: "Swiss Public Schools", url: SRC.about, desc: "Free of charge (Federal Constitution Art. 19) and taught in the local language. 11 compulsory years, starting with Kindergarten at about age 4. Your commune assigns the school by address. Language support for newcomers is offered (e.g. DaZ in Canton Zurich).", icon: "🏫" },
  { name: "International Schools", url: "https://www.icsz.ch/", desc: "Private, mostly English-medium schools (IB, British or American programmes). Examples with official websites: Inter-Community School Zurich (icsz.ch), Zurich International School (zis.ch), Institut International de Lancy, Geneva (iil.ch). Check fees and admission directly on each school's website.", icon: "🌍" },
  { name: "Heritage Language Classes", url: "https://iagz.ch", desc: "Some Indian community associations organise language and cultural activities for children. Ask associations such as IAGZ (iagz.ch) or see our community associations page for current offers.", icon: "📚" },
];

const cantonal: { name: string; url: string; city: string; note: string }[] = [
  { name: "ETH Zurich", url: "https://ethz.ch/en.html", city: "Zurich", note: "Top-10 globally in engineering and science. Many Master's in English. Strong Indian student community (InSAZ)." },
  { name: "EPFL", url: "https://www.epfl.ch/en/", city: "Lausanne", note: "Federal technical university — top-ranked in engineering, computer science, and life sciences. English-friendly; active Indian student association (YUVA)." },
  { name: "University of Zurich (UZH)", url: "https://www.uzh.ch/en.html", city: "Zurich", note: "Switzerland's largest university. Medicine, law, social sciences, and economics. Some English Master's programmes." },
  { name: "University of Bern", url: "https://www.unibe.ch/index_eng.html", city: "Bern", note: "Federal capital university — strong in medicine, veterinary, law, and natural sciences." },
  { name: "University of Basel", url: "https://www.unibas.ch/en.html", city: "Basel", note: "Oldest Swiss university (1460). Excellent in life sciences and pharma — steps from Novartis and Roche HQs." },
  { name: "University of Geneva (UNIGE)", url: "https://www.unige.ch/en/", city: "Geneva", note: "Strong in international relations, law, sciences, and global health. Proximity to UN agencies." },
  { name: "University of Lausanne (UNIL)", url: "https://www.unil.ch", city: "Lausanne", note: "Strong in business (HEC Lausanne), biology, geosciences, and social sciences. Campus shared with EPFL." },
  { name: "University of Fribourg", url: "https://www.unifr.ch/home/en.html", city: "Fribourg", note: "Bilingual (French/German). Strong in law, humanities, and theology." },
  { name: "University of Lucerne", url: "https://www.unilu.ch/en/", city: "Lucerne", note: "Smaller university focused on law, economics, humanities, health sciences, and theology." },
  { name: "University of Neuchâtel", url: "https://www.unine.ch", city: "Neuchâtel", note: "Strong in law, natural sciences, economics, and humanities. French-language canton." },
  { name: "University of St. Gallen (HSG)", url: "https://www.unisg.ch/en/", city: "St. Gallen", note: "Switzerland's top business school — ranked among Europe's best for management and law." },
  { name: "Università della Svizzera italiana (USI)", url: "https://www.usi.ch/en", city: "Lugano / Bellinzona", note: "Italian-speaking university — architecture, communication, computer science, and economics. English-taught programmes available." },
  { name: "Graduate Institute (IHEID)", url: "https://www.graduateinstitute.ch/", city: "Geneva", note: "Elite postgraduate-only school — international relations, development, and global governance. Close to UN and WTO." },
  { name: "PSI / WSL / EMPA / EAWAG (ETH Domain)", url: "https://ethrat.ch/en/eth-domain/", city: "Nationwide", note: "Federal research institutes under the ETH Domain. PSI (particle physics), WSL (ecosystems), EMPA (materials), EAWAG (water). Numerous PhD and postdoc positions." },
];

const fachhochschulen: { name: string; url: string; city: string; note: string }[] = [
  { name: "HES-SO (University of Applied Sciences Western Switzerland)", url: "https://www.hes-so.ch/en/", city: "French-speaking Switzerland", note: "Largest network of applied sciences schools in Switzerland — engineering, business, health, social work, and arts. Campuses across Geneva, Lausanne, Fribourg, Neuchâtel, Valais, and Bern region." },
  { name: "Bern University of Applied Sciences (BFH)", url: "https://www.bfh.ch/en/", city: "Bern / Biel / Burgdorf", note: "Strong in engineering, business, health, and social work. BFH Arts (HKB) is a leading arts school." },
  { name: "FHNW (Northwestern Switzerland)", url: "https://www.fhnw.ch/en", city: "Aarau / Basel / Brugg-Windisch", note: "Applied sciences across engineering, business, life sciences, social work, and teacher training." },
  { name: "OST (Eastern Switzerland)", url: "https://www.ost.ch/en/", city: "St. Gallen / Rapperswil / Chur", note: "Engineering, architecture, business, and social sciences. Strong ties to regional SMEs." },
  { name: "Graubünden University of Applied Sciences (FHGR)", url: "https://www.fhgr.ch/en/", city: "Chur", note: "Focus on applied digital transformation, tourism, civil engineering, and photonics." },
  { name: "Lucerne University of Applied Sciences (HSLU)", url: "https://www.hslu.ch/en/", city: "Lucerne / Sursee / Zug", note: "Business, engineering, design, music, social work, and health. HSLU Design & Film is highly regarded." },
  { name: "SUPSI (Southern Switzerland)", url: "https://www.supsi.ch/en/", city: "Ticino", note: "Italian-language applied sciences school — engineering, business, teacher education, and arts (CSIA/CSSI)." },
  { name: "ZHAW (Zurich University of Applied Sciences)", url: "https://www.zhaw.ch/en/", city: "Zurich / Winterthur / Wädenswil", note: "Largest UAS in the German-speaking region — engineering, business, life sciences, health, social work, and linguistics." },
  { name: "UniDistance Suisse", url: "https://www.unidistance.ch/en/", city: "Brig (online)", note: "Switzerland's only distance-learning university — law, economics, history, and psychology. Fully online; affordable fees." },
  { name: "Swiss Federal University of Vocational Education and Training (SFUVET)", url: "https://www.sfuvet.swiss", city: "Bern / Zollikofen", note: "Federal institute for vocational and professional education, teacher training for VET schools." },
  { name: "Swiss Federal Institute of Sport Magglingen (SFISM / EHSM)", url: "https://www.baspo.admin.ch", city: "Magglingen", note: "Federal institute for sports science and elite sports coaching." },
];

const arts: { name: string; url: string; city: string; note: string }[] = [
  { name: "Zurich University of the Arts (ZHdK)", url: "https://www.zhdk.ch/en", city: "Zurich", note: "Switzerland's largest arts university — fine arts, design, film, music, theatre, and dance. Part of ZFH network." },
  { name: "Hochschule der Künste Bern (HKB / BFH)", url: "https://www.hkb.bfh.ch/en/", city: "Bern", note: "Arts, music, conservation-restoration, and design. Part of BFH. Strong conservatory tradition." },
  { name: "Basel Academy of Art and Design (FHNW HGK)", url: "https://www.fhnw.ch/en", city: "Basel", note: "Visual arts, design, and architecture within the FHNW network." },
  { name: "Rapperswil School of Art and Design (OST)", url: "https://www.ost.ch/en", city: "Rapperswil", note: "Architecture, civil engineering, and design within OST Eastern Switzerland." },
  { name: "HSLU Design & Film", url: "https://www.hslu.ch/en", city: "Lucerne", note: "Highly regarded design, film, and art school within Lucerne UAS." },
  { name: "SUPSI Arts (CSIA / CSSI)", url: "https://www.supsi.ch/en/", city: "Lugano / Mendrisio", note: "Academy of Architecture (Accademia di architettura, USI partner) and CSIA design school in Ticino." },
  { name: "Conservatorio della Svizzera italiana", url: "https://www.conservatorio.ch/", city: "Lugano", note: "Italian-language conservatory — classical music performance, composition, and pedagogy." },
];

export default async function EducationPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader width="4xl"
        title={tr("Education in Switzerland")}
        subtitle={tr("From nursery to university — navigating Swiss education as an Indian family.")}
        badge={tr("Education Guide")}
        gradient="from-purple-500 to-violet-500"
        heroImage="/images/heroes/living-education-zurich.webp"
        heroImageAlt={tr("Education for Indian families in Switzerland")}
        heroImagePosition="center 50%"
        breadcrumbs={[
          { label: tr("Living in Switzerland"), href: tr.href("/living") },
          { label: tr("Education") },
        ]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-3">
        <p className="text-sm" style={{ color: "var(--text-2)" }}>{rich(tr("See also our guides on <l0>having a baby</l0>."), { l0: (c) => <Link href={tr.href("/living/having-a-baby")} style={{ color: "var(--in)", fontWeight: 600 }}>{c}</Link> })}</p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.75 }}>
        <div className="glass rounded-2xl p-6">
          <p className="font-semibold" style={{ color: "var(--text)" }}>{tr("In short")}</p>
          <ul className="mt-2 space-y-1">
            <li>{rich(tr("• School is compulsory for <b>11 years</b>, starting at about <b>age 4</b> with (usually) <b>2 years of Kindergarten</b> (<link/>). The HarmoS agreement between cantons harmonises these basics."), { b: (chunk) => <strong>{chunk}</strong>, link: () => lnk(SRC.about, "About Switzerland") })}</li>
            <li>{rich(tr("• Public school is <b>free</b> (<link/>) and taught in the local language (German, French or Italian)."), { b: (chunk) => <strong>{chunk}</strong>, link: () => lnk(SRC.const, "Constitution Art. 19") })}</li>
            <li>{rich(tr("• Your <b>commune</b> assigns the school based on your address."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{rich(tr("• Newcomers get language support, e.g. <b>DaZ</b> in Canton Zurich (<link/>)."), { b: (chunk) => <strong>{chunk}</strong>, link: () => lnk(SRC.zhDaz, "zh.ch") })}</li>
            <li>{rich(tr("• After primary: Sek I (about 3 years), then <b>apprenticeship (VET)</b> or <b>Gymnasium → Matura</b>."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          </ul>
        </div>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Step by step for new arrivals")}</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>{rich(tr("Register at your commune (see <link>first 30 days</link>) and contact its school office."), { link: (chunk) => <Link href={tr.href("/living/first-30-days")} style={{ color: "var(--in)" }}>{chunk}</Link> })}</li>
            <li>{rich(tr("The school holds a first meeting with you. In Canton Zurich, newly arrived school-age children are admitted to the public school straight away, regardless of residence status (<link/>)."), { link: () => lnk(SRC.zhNew, "zh.ch") })}</li>
            <li>{tr("Bring previous school reports so the school can place your child.")}</li>
            <li>{rich(tr("Ask about language support: DaZ lessons, and in some communes a reception class (Aufnahmeklasse) (<link/>)."), { link: () => lnk(SRC.zhDaz, "zh.ch DaZ") })}</li>
            <li>{rich(tr("Ask about after-school care (Hort / Tagesschule); see our <link>family guide</link>."), { link: (chunk) => <Link href={tr.href("/living/family")} style={{ color: "var(--in)" }}>{chunk}</Link> })}</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("School stages and transitions")}</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-left" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead><tr style={{ color: "var(--text)" }}><th className="py-2 pr-4">{tr("Stage")}</th><th className="py-2 pr-4">{tr("Approx. age")}</th><th className="py-2">{tr("Key points")}</th></tr></thead>
              <tbody>
                <tr><td className="py-2 pr-4">{tr("Kindergarten")}</td><td className="py-2 pr-4">4–6</td><td className="py-2">{rich(tr("Part of compulsory school, usually 2 years (<link/>)."), { link: () => lnk(SRC.about, "source") })}</td></tr>
                <tr><td className="py-2 pr-4">{tr("Primary")}</td><td className="py-2 pr-4">6–12</td><td className="py-2">{rich(tr("A second national language and English are taught (<link/>)."), { link: () => lnk(SRC.about, "source") })}</td></tr>
                <tr><td className="py-2 pr-4">{tr("Lower secondary (Sek I)")}</td><td className="py-2 pr-4">12–15</td><td className="py-2">{rich(tr("Usually 3 years, after an assessment around age 12. In Zurich: no exam; tracks A (most demanding) and B, some communes also C (<link/>)."), { link: () => lnk(SRC.zhSek, "zh.ch") })}</td></tr>
                <tr><td className="py-2 pr-4">{tr("Langgymnasium (Zurich)")}</td><td className="py-2 pr-4">{tr("from ~12")}</td><td className="py-2">{rich(tr("6 years after 6th grade; central entrance exam (ZAP) in early March; 6-month probation (<link/>)."), { link: () => lnk(SRC.zhLang, "zh.ch") })}</td></tr>
                <tr><td className="py-2 pr-4">{tr("Kurzgymnasium (Zurich)")}</td><td className="py-2 pr-4">{tr("from ~14–15")}</td><td className="py-2">{rich(tr("4 years, entry from 2nd or 3rd year of Sek via ZAP (<link/>)."), { link: () => lnk(SRC.zhKurz, "zh.ch") })}</td></tr>
                <tr><td className="py-2 pr-4">{tr("Upper secondary")}</td><td className="py-2 pr-4">~15+</td><td className="py-2">{rich(tr("Choice between vocational education and training (apprenticeship) and the general academic route (Gymnasium/Matura) (<link/>)."), { link: () => lnk(SRC.about, "source") })}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3">{rich(tr("Other cantons have their own Gymnasium rules; ask your cantonal education department. Moving commune or canton? Register at the new commune, which organises schooling and assigns the new school. Education allowance (min. CHF 268/month) is paid from 15 at the earliest while your child is in post-compulsory training, up to 25 (<link/>)."), { link: () => lnk(SRC.famz, "BSV") })}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("University admission with an Indian degree (ETH example)")}</h2>
          <p>{rich(tr("ETH Zurich admits Master's applicants with a foreign Bachelor's from a recognised university covering at least 3 years / 180 ECTS, equivalent in content to the ETH Bachelor, with good to very good grades (<link/>). Foreign-degree applicants use the international window: for autumn 2027 it is 1–30 November 2026 (<link2/>). For other universities, check their own admission pages linked below."), { link: () => lnk(SRC.ethPre, "ETH prerequisites"), link2: () => lnk(SRC.ethDates, "ETH dates") })}</p>
        </section>

        <div className="glass rounded-2xl p-6">
          <p className="font-semibold" style={{ color: "var(--text)" }}>{tr("Tips for Indians")}</p>
          <ul className="mt-2 space-y-1">
            <li>{tr("• An apprenticeship is a mainstream route here, not a fallback: the Swiss system offers it side by side with Gymnasium.")}</li>
            <li>{tr("• The Gymnasium entrance exam in Zurich is in early March; prepare in advance.")}</li>
          </ul>
        </div>
        <div className="glass rounded-2xl p-6">
          <p className="font-semibold" style={{ color: "var(--text)" }}>{tr("Common mistakes to avoid")}</p>
          <ul className="mt-2 space-y-1">
            <li>{tr("• Choosing a flat before checking which school the address belongs to.")}</li>
            <li>{tr("• Not asking for language support in the first weeks.")}</li>
            <li>{tr("• Missing the ETH international application window (November).")}</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("School Options")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {schoolTypes.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-2xl p-6 block group">
                <div className="text-3xl mb-3">{s.icon}</div>
                <OrgLogo name={s.name} />
                <h3 className="text-base font-semibold mb-2 group-hover:text-indigo-400 transition-colors" style={{ color: "var(--text)" }}>{tr(s.name)}</h3>
                <p className="text-sm/60" style={{ color: "var(--text)" }}>{tr(s.desc)}</p>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Cantonal & Federal Universities")}</h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-2)" }}>{tr("Switzerland has 12 cantonal universities plus the ETH Domain — all publicly funded and research-intensive.")}</p>
          <div className="space-y-3">
            {cantonal.map((u) => (
              <a key={u.name} href={u.url} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-2xl p-5 flex items-start justify-between gap-4 group">
                <div>
                  <OrgLogo name={u.name} />
                  <h3 className="text-base font-semibold group-hover:text-purple-400 transition-colors" style={{ color: "var(--text)" }}>{tr(u.name)}</h3>
                  <p className="text-sm mt-1" style={{ color: "var(--text-2)" }}>{tr(u.note)}</p>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 whitespace-nowrap shrink-0">{tr(u.city)}</span>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Universities of Applied Sciences (Fachhochschulen)")}</h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-2)" }}>{tr("Practice-oriented degrees — strong employer ties and pathways to industry. Many offer English-taught Master's programmes.")}</p>
          <div className="space-y-3">
            {fachhochschulen.map((u) => (
              <a key={u.name} href={u.url} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-2xl p-5 flex items-start justify-between gap-4 group">
                <div>
                  <OrgLogo name={u.name} />
                  <h3 className="text-base font-semibold group-hover:text-indigo-400 transition-colors" style={{ color: "var(--text)" }}>{tr(u.name)}</h3>
                  <p className="text-sm mt-1" style={{ color: "var(--text-2)" }}>{tr(u.note)}</p>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 whitespace-nowrap shrink-0">{tr(u.city)}</span>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Arts, Music & Design Universities")}</h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-2)" }}>{tr("Switzerland's conservatories and arts academies are internationally recognised, especially for music performance and design.")}</p>
          <div className="space-y-3">
            {arts.map((u) => (
              <a key={u.name} href={u.url} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-2xl p-5 flex items-start justify-between gap-4 group">
                <div>
                  <OrgLogo name={u.name} />
                  <h3 className="text-base font-semibold group-hover:text-pink-400 transition-colors" style={{ color: "var(--text)" }}>{tr(u.name)}</h3>
                  <p className="text-sm mt-1" style={{ color: "var(--text-2)" }}>{tr(u.note)}</p>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300 whitespace-nowrap shrink-0">{tr(u.city)}</span>
              </a>
            ))}
          </div>
        </section>

        <div className="glass rounded-2xl p-6 border border-purple-500/20">
          <h3 className="text-base font-semibold text-purple-400 mb-2">{tr("Tip for New Arrivals")}</h3>
          <p className="text-sm/70" style={{ color: "var(--text)" }}>{tr("Contact your Gemeinde (municipality) as soon as you register — they will tell you which public school your child is assigned to and what language support is available. Public schooling is free of charge (Federal Constitution Art. 19).")}</p>
        </div>

        <div className="glass rounded-2xl p-6 border border-indigo-500/20 flex items-start justify-between gap-6">
          <div>
            <h3 className="text-base font-semibold mb-1" style={{ color: "var(--text)" }}>{tr("Zurich Education Deep-Dive")}</h3>
            <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr("A detailed canton-level guide covering compulsory schooling phases, Gymnasium pathways, Berufslehre apprenticeships, tertiary options, and key statistics for Indian families settling in Zurich.")}</p>
          </div>
          <a href={tr.href("/living/education/zurich")} className="shrink-0 text-sm font-bold px-4 py-2 rounded-xl bg-indigo-500/15 text-indigo-400 hover:bg-indigo-500/25 transition-colors whitespace-nowrap">{tr("View Guide →")}</a>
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
      <RelatedGuides paths={["/living/education/zurich", "/living/family", "/living/language", "/community/students"]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-6 text-sm" style={{ color: "var(--text-2)" }}>
        <p>{rich(tr("Related: <link>Family</link> · <link2>Language</link2> · <link3>Housing</link3> · <link4>Permits</link4> · <link5>First 30 days</link5>"), { link: (chunk) => <Link href={tr.href("/living/family")} style={{ color: "var(--in)" }}>{chunk}</Link>, link2: (chunk) => <Link href={tr.href("/living/language")} style={{ color: "var(--in)" }}>{chunk}</Link>, link3: (chunk) => <Link href={tr.href("/living/housing")} style={{ color: "var(--in)" }}>{chunk}</Link>, link4: (chunk) => <Link href={tr.href("/living/permits")} style={{ color: "var(--in)" }}>{chunk}</Link>, link5: (chunk) => <Link href={tr.href("/living/first-30-days")} style={{ color: "var(--in)" }}>{chunk}</Link> })}</p>
      </div>
    </div>
  );
}
