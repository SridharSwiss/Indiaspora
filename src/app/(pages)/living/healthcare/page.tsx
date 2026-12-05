import OrgLogo from "@/components/ui/OrgLogo";
import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import Link from "next/link";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    alternates: await seoAlternates("/living/healthcare"),
    title: tr("Best Health Insurance Switzerland Expat Family"),
    description: tr("Best health insurance Switzerland expat family Zurich — compare Krankenkasse for Indians, franchise options, Helsana, CSS, Swica, Concordia family plans reviewed."),
    keywords: [
      "best health insurance Switzerland family",
      "health insurance comparison expat Zurich",
      "Krankenkasse India Switzerland",
      "Swiss health insurance Indian expat",
      "health insurance Switzerland family plan",
      "Grundversicherung expat Switzerland",
      "Swiss Krankenkasse best rates 2027",
      "health insurance premiums 2027 Switzerland",
      "health insurance franchise Switzerland expat",
    ] as string[],
    openGraph: { images: ["/opengraph-image.jpg"],
      title: tr("Best Health Insurance Switzerland for Indian Expat Families"),
      description: tr("Compare the best Krankenkasse (health insurance) options in Switzerland for Indian expat families in Zurich — franchise levels, insurer ratings, family plans, and how to switch."),
    },
  };
}

const SEO_INTRO = "Choosing the best health insurance in Switzerland as an Indian expat family in Zurich means comparing Krankenkasse premiums across insurers like Helsana, CSS, Swica, and Concordia — premiums vary by up to 30% for identical coverage. All residents must enrol in Swiss Grundversicherung (LAMal/KVG) within 3 months of arrival, backdated to the arrival date, and families benefit from significantly lower children's premiums. Use the official FOPH calculator at priminfo.admin.ch to compare health insurance options across all approved Swiss insurers side by side."

const insurers = [
  { name: "CSS", url: "https://www.css.ch/en/private-customers.html", note: "One of the largest insurers; good English support and online tools." },
  { name: "Helsana", url: "https://www.helsana.ch/en/individuals.html", note: "Wide network; strong supplementary (Zusatzversicherung) plans." },
  { name: "Swica", url: "https://www.swica.ch/en", note: "Consistently highly rated for customer service and digital experience." },
  { name: "Sanitas", url: "https://www.sanitas.com/en/private-customers.html", note: "Good digital app; popular among younger expats." },
  { name: "Assura", url: "https://www.assura.ch", note: "Often the lowest premiums; more limited network. Good for healthy adults." },
  { name: "Concordia", url: "https://www.concordia.ch", note: "Cooperative model; good value for families with children." },
];

const models = [
  { name: "Standard", desc: "Free choice of any doctor or specialist in Switzerland. Highest premium but maximum flexibility." },
  { name: "HMO", desc: "Must use a specific group practice as your first point of contact (gatekeeper). Lower premium — savings of 15–25%." },
  { name: "Telmed", desc: "Call a medical advice hotline first before seeing a doctor. Moderate savings of 10–20%." },
  { name: "Family Doctor (Hausarzt)", desc: "Register with a GP who coordinates your care and refers you to specialists. Good savings and continuity of care." },
];

const PAGE_FAQS: Faq[] = [
  { q: "Is health insurance mandatory in Switzerland?", a: "Yes. Every resident must have basic insurance (KVG/LAMal), and insurers must accept everyone with no health check. Source: BAG (Federal Office of Public Health) FAQ.", links: [{ label: "BAG FAQ", href: "https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" }] },
  { q: "How much will health insurance cost in 2027?", a: "The average is CHF 412 a month (+5%). Adults average CHF 487.60 and children CHF 128.10; premiums vary by canton, insurer and model. Source: BAG press release, 29 Sep 2026.", links: [{ label: "BAG press release", href: "https://www.bag.admin.ch/de/newnsb/BfuGvedj0OOX" }] },
  { q: "What franchise (deductible) can I choose?", a: "Adults choose between CHF 300 and 2,500; children between CHF 0 and 600. After the franchise you pay 10% of costs, up to CHF 700 a year (CHF 350 for children). Source: BAG FAQ.", links: [{ label: "BAG FAQ", href: "https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" }] },
  { q: "What is the deadline to change health insurer?", a: "Your cancellation must reach your insurer by 30 November to switch on 1 January. Source: BAG FAQ.", links: [{ label: "BAG FAQ", href: "https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" }] },
  { q: "How do I compare premiums officially?", a: "Use the FOPH premium calculator at priminfo.admin.ch.", links: [{ label: "priminfo.admin.ch", href: "https://www.priminfo.admin.ch/en/praemien" }] },
  { q: "Who do I call for poisoning or a medical emergency?", a: "Call 145 for Tox Info Suisse (24/7) and 144 for an ambulance. Sources: toxinfo.ch and bs.ch.", links: [{ label: "Tox Info Suisse", href: "https://www.toxinfo.ch/" }] },
];

export default async function HealthcarePage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader
        title={tr("Healthcare in Switzerland")}
        subtitle={tr("Switzerland has one of the world's best healthcare systems. Here's how to navigate it as an Indian resident.")}
        badge={tr("Health Guide")}
        gradient="from-red-500 to-pink-500"
        heroImage="/images/heroes/living-healthcare.webp"
        heroImageAlt={tr("Indian community healthcare Switzerland")}
        heroImagePosition="center 45%"
        breadcrumbs={[
          { label: tr("Living in Switzerland"), href: tr.href("/living") },
          { label: tr("Healthcare") },
        ]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-3">
        <KeyFacts checked="2026-12-05" facts={[
        { text: "Basic health insurance is compulsory; enrol within <b>3 months</b> of arrival and cover is backdated.", source: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland" },
        { text: "Maternity services are free of deductible and co-payment under basic insurance.", source: "https://www.ch.ch/en/family-and-partnership/maternity-and-paternity/pregnancy-and-birth/health-insurance-benefits/" },
        { text: "Psychotherapy by a psychologist is covered on a doctor's order, up to <b>15 sessions</b> per order (since July 2022).", source: "https://www.bag.admin.ch/de/neuregelung-der-psychologischen-psychotherapie-ab-1-juli-2022" },
        { text: "Helpline <b>143</b> listens day and night, anonymously; English line 0800 143 000 daily 6–11 pm.", source: "https://www.143.ch/en/terms-of-use/" },
        { text: "You may bring up to one month's supply of non-narcotic medicines for your own use into Switzerland.", source: "https://www.swissmedic.ch/swissmedic/en/home/news/focus.html" },
        ]} />
        <p className="text-sm" style={{ color: "var(--text-2)" }}>{rich(tr("See also our guides on <l0>having a baby</l0>, <l1>seniors and wellbeing</l1>, <l2>moving from India</l2>."), { l0: (c) => <Link href={tr.href("/living/having-a-baby")} style={{ color: "var(--in)", fontWeight: 600 }}>{c}</Link>, l1: (c) => <Link href={tr.href("/living/seniors-wellbeing")} style={{ color: "var(--in)", fontWeight: 600 }}>{c}</Link>, l2: (c) => <Link href={tr.href("/living/moving-from-india")} style={{ color: "var(--in)", fontWeight: 600 }}>{c}</Link> })}</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("How Swiss Health Insurance Works")}</h2>
          <div className="glass rounded-2xl p-6 mb-6">
            <p className="text-[color:var(--text-2)] text-sm leading-relaxed">{rich(tr("Health insurance (Grundversicherung / assurance de base / LAMal-KVG) is <b>mandatory</b> for all residents. You must enrol within <b>3 months of arrival</b> — it is backdated to your arrival date. The Federal government sets the minimum coverage; all approved insurers must cover the same basic benefits. You choose your insurer, model, and annual deductible (franchise). Insurers must accept every resident for basic insurance, with no health check. Compare all options at the official government tool: <link/> (Federal Office of Public Health). Commercial sites such as comparis.ch or moneyland.ch also offer side-by-side comparisons."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: () => <a href="https://www.priminfo.admin.ch/en/praemien" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">priminfo.admin.ch</a> })}</p>
          </div>
          <h3 className="text-lg font-semibold mb-4" style={{ color: "var(--text)" }}>{tr("2027 Premiums")}</h3>
          <div className="glass rounded-2xl p-6 mb-6">
            <p className="text-[color:var(--text-2)] text-sm leading-relaxed">{rich(tr("For 2027, the average monthly basic-insurance premium rises 5.0% to <b>CHF 412</b>. Adults pay on average <b>CHF 487.60</b> (+4.9%), young adults CHF 338.80 (+4.8%), and children CHF 128.10 (+4.6%). <link>BAG press release, 29 Sep 2026</link>."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: (chunk) => <a href="https://www.bag.admin.ch/de/newnsb/BfuGvedj0OOX" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">{chunk}</a> })}</p>
            <p className="text-[color:var(--text-2)] text-sm leading-relaxed mt-3">{rich(tr("People on modest incomes can get a premium reduction (Prämienverbilligung) from their canton. Some cantons apply it automatically; in others you must apply. Source: <link>BAG FAQ</link>."), { link: (chunk) => <a href="https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">{chunk}</a> })}</p>
          </div>
          <h3 className="text-lg font-semibold mb-4" style={{ color: "var(--text)" }}>{tr("Switching Insurer")}</h3>
          <div className="glass rounded-2xl p-6 mb-6">
            <p className="text-[color:var(--text-2)] text-sm leading-relaxed">{rich(tr("To switch basic insurer from 1 January, your cancellation must <b>reach</b> your current insurer by <b>30 November</b> (receipt date counts, not the postmark), so send it registered by mid-November. A mid-year switch (30 June) is only possible with the standard model and the ordinary CHF 300 franchise, with notice received by 31 March. Source: <link>BAG FAQ</link>."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: (chunk) => <a href="https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">{chunk}</a> })}</p>
          </div>
          <h3 className="text-lg font-semibold mb-4" style={{ color: "var(--text)" }}>{tr("Choose Your Deductible (Franchise)")}</h3>
          <div className="glass rounded-2xl p-6">
            <p className="text-sm/70 mb-3" style={{ color: "var(--text)" }}>{rich(tr("The franchise ranges from <b>CHF 300 to CHF 2,500/year</b>. Higher franchise = lower monthly premium, but you pay more out-of-pocket when you need care. After your deductible is met, you also pay a 10% co-payment (Selbstbehalt) up to a maximum of CHF 700/year."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</p>
            <ul className="text-sm/70 list-disc pl-5 space-y-1 mb-3" style={{ color: "var(--text)" }}>
              <li>{tr("Adult franchise: CHF 300 to 2,500. Child franchise: CHF 0 to 600.")}</li>
              <li>{tr("Co-pay (Selbstbehalt): 10%, capped at CHF 700 for adults and CHF 350 for children.")}</li>
              <li>{tr("Hospital contribution: CHF 15 per day (not for children, or young adults up to 25 in education).")}</li>
            </ul>
            <p className="text-xs/50" style={{ color: "var(--text)" }}>{rich(tr("Source: <link>BAG FAQ</link>"), { link: (chunk) => <a href="https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">{chunk}</a> })}</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("Major Insurers")}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {insurers.map((ins) => (
              <a key={ins.name} href={ins.url} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-2xl p-4 block group">
                <OrgLogo name={ins.name} />
                <h3 className="text-base font-semibold mb-1 group-hover:text-red-400 transition-colors" style={{ color: "var(--text)" }}>{tr(ins.name)}</h3>
                <p className="text-xs/50" style={{ color: "var(--text)" }}>{tr(ins.note)}</p>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("Insurance Models")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {models.map((m) => (
              <div key={m.name} className="glass card-hover rounded-2xl p-5">
                <OrgLogo name={m.name} />
                <h3 className="text-base font-semibold text-red-400 mb-2">{tr(m.name)}</h3>
                <p className="text-sm/60" style={{ color: "var(--text)" }}>{tr(m.desc)}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("What's Not Covered — Dental & Supplements")}</h2>
          <div className="glass rounded-2xl p-6 space-y-3 text-sm" style={{ color: "var(--text)" }}>
            <p>{rich(tr("<b>Dental care</b> is <b>not covered</b> by basic insurance (Grundversicherung) for adults. Check-ups and cleaning are paid out of pocket; consider supplementary dental insurance (Zahnversicherung), offered by most insurers."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</p>
            <p>{rich(tr("<b>Supplementary insurance (Zusatzversicherung / LCA)</b> covers extras like private hospital rooms, alternative medicine (Komplementärmedizin), glasses, and dental. It is issued separately from the basic policy and requires underwriting — apply while healthy."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</p>
            <p>{rich(tr("<b>Maternity care</b> is covered by basic insurance, with special cost-sharing rules for pregnancy and childbirth. Check the details with your insurer."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</p>
            <p>{rich(tr("<b>Finding an English-speaking GP:</b> Search the <link/> directory or ask at your insurer's helpline."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: () => <a href="https://www.healthinfo.ch" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">healthinfo.ch</a> })}</p>
            <p>{rich(tr("<b>Pharmacies (Apotheke / Pharmacie):</b> Opening hours vary by pharmacy. Each city has 24/7 duty pharmacies (Notfallapotheke) — find them at <link/> or via the SBB app."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: () => <a href="https://www.health.ch/notfall" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">health.ch</a> })}</p>
          </div>
        </section>

        <div className="glass rounded-2xl p-6 border border-red-500/20">
          <h3 className="text-base font-semibold text-red-400 mb-3">{tr("Emergency Numbers")}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-center">
            {[{n:"112",l:"General Emergency"},{n:"144",l:"Ambulance"},{n:"117",l:"Police"},{n:"118",l:"Fire"},{n:"145",l:"Poisoning (Tox)"}].map(e=>(
              <div key={e.n}><p className="text-2xl font-bold" style={{ color: "var(--text)" }}>{e.n}</p><p className="text-xs/50" style={{ color: "var(--text)" }}>{tr(e.l)}</p></div>
            ))}
          </div>
          <p className="text-xs/40 mt-4" style={{ color: "var(--text)" }}>{rich(tr("After hours GP service: call your insurer's Telmed line (number on your insurance card) or dial 0800 33 66 55 (<link>AERZTEFON</link>, free, 24/7). Tox Info Suisse from abroad: +41 44 251 51 51. Sources: <link2/>, <link3/>."), { link: (chunk) => <a href="https://www.aerztefon.ch" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">{chunk}</a>, link2: () => <a href="https://www.toxinfo.ch/" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">toxinfo.ch</a>, link3: () => <a href="https://www.bs.ch/themen/sicherheit-und-demokratie/im-notfall/notruf-117-notruf-118-notruf-144" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">bs.ch</a> })}</p>
        </div>
      </div>
      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />
      <RelatedGuides paths={["/living/krankenkasse", "/living/insurance", "/living/family", "/living/parents-visiting"]} />
    </div>
  );
}
