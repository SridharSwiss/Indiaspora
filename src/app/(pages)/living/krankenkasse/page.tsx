/*
 * Sources (checked 28 November 2026; key facts re-checked 5 December 2026):
 * - https://www.bag.admin.ch/de/newnsb/BfuGvedj0OOX (2027 premiums: average CHF 412/month +5.0%; adults 487.60; young adults 338.80; children 128.10)
 * - https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen (30 Nov deadline, mid-year switch, deductibles, 10% co-pay caps 700/350, CHF 15/day hospital, models, premium reductions)
 * - https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland (3 months, backdated, late = surcharge, insurers must accept everyone, accident cover suspension)
 * - https://www.priminfo.admin.ch/en/praemien (official premium calculator)
 */
import GuideVideo from "@/components/guide/GuideVideo";
import OrgLogo from "@/components/ui/OrgLogo";
import type { Metadata } from "next";
import Link from "next/link";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Swiss Health Insurance (Krankenkasse) for Indians"),
    description: tr("Krankenkasse for Indians in Switzerland: enrol within 3 months, 2027 average premium CHF 412/month, deductibles CHF 300–2,500, switch by 30 November."),
    keywords: ["Krankenkasse India Switzerland", "Swiss health insurance Indians", "Krankenkasse 2027 premiums", "Franchise Krankenkasse CHF 2500", "health insurance switch 30 November Switzerland", "priminfo premium calculator", "Prämienverbilligung", "mandatory health insurance Switzerland deadline"],
    alternates: await seoAlternates("/living/krankenkasse"),
  };
}

const schema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to choose Swiss basic health insurance (Krankenkasse)",
  description: "Step-by-step guide for choosing Swiss mandatory health insurance, including deductible and model choice.",
  step: [
    { "@type": "HowToStep", name: "Enrol within 3 months", text: "Anyone settling in Switzerland must take out basic health insurance within three months. If on time, cover starts from the beginning of residence." },
    { "@type": "HowToStep", name: "Choose a deductible", text: "Adults choose an annual deductible between CHF 300 and CHF 2,500; children between CHF 0 and CHF 600." },
    { "@type": "HowToStep", name: "Choose a model", text: "Standard model with free choice of doctor, or an alternative model where the first contact is a practice, a telemedicine service, a partner pharmacy, or a choice of these." },
    { "@type": "HowToStep", name: "Compare and apply", text: "Compare premiums on priminfo.ch and apply directly to the insurer. Insurers must accept you for basic insurance." },
  ],
};

const IN_SHORT = [
  "Mandatory for everyone living in Switzerland — enrol within 3 months of arrival; on time, cover is backdated to arrival.",
  "2027 average premium: CHF 412/month (+5.0%). Adults CHF 487.60, young adults CHF 338.80, children CHF 128.10.",
  "Adult deductible (Franchise): CHF 300–2,500 per year. Then you pay 10% co-pay, max CHF 700/year (children CHF 350).",
  "Basic cover is the same by law at every insurer — premiums differ, so compare on priminfo.ch.",
  "To switch insurer for 1 January, your cancellation must reach the insurer by 30 November.",
];

const PREMIUMS_2027 = [
  { group: "Average (all ages)", amount: "CHF 412.00", change: "+5.0%" },
  { group: "Adults", amount: "CHF 487.60", change: "+4.9%" },
  { group: "Young adults", amount: "CHF 338.80", change: "+4.8%" },
  { group: "Children", amount: "CHF 128.10", change: "+4.6%" },
];

const COSTS = [
  { item: "Deductible (Franchise) — adults", value: "CHF 300 to 2,500 per year" },
  { item: "Deductible — children & youth up to 18", value: "CHF 0 to 600 per year" },
  { item: "Co-pay (Selbstbehalt) after deductible", value: "10% of costs" },
  { item: "Co-pay annual cap", value: "CHF 700 adults · CHF 350 children/youth" },
  { item: "Hospital contribution", value: "CHF 15 per day (not for children, or young adults up to 25 in training)" },
];

const MODELS = [
  { name: "Standard", desc: "Free choice of doctor." },
  { name: "Practice (PRAXIS)", desc: "First contact is a fixed practice, e.g. a GP or medical centre." },
  { name: "Telemedicine / digital (TEL_DIG)", desc: "First contact by phone or app." },
  { name: "Pharmacy (PHARM)", desc: "First contact is a partner pharmacy of the insurer." },
  { name: "Flexible (FLEX)", desc: "Choice among several first-contact options." },
];

const PROVIDERS = [
  { name: "CSS", url: "https://www.css.ch/en" },
  { name: "Helsana", url: "https://www.helsana.ch/en" },
  { name: "Concordia", url: "https://www.concordia.ch/en.html" },
  { name: "Swica", url: "https://www.swica.ch/en" },
  { name: "Atupri", url: "https://www.atupri.ch/" },
  { name: "Assura", url: "https://www.assura.ch/" },
  { name: "KPT", url: "https://www.kpt.ch/en" },
];

const RESOURCES: { group: string; items: { name: string; what: string; href: string }[] }[] = [
  { group: "Official information", items: [
    { name: "FOPH — Requirement to obtain insurance", what: "Who must insure, 3-month rule, late enrolment", href: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland" },
    { name: "FOPH — Premiums and costs FAQ", what: "Switching, deductibles, co-pay, models, subsidies (German)", href: "https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" },
    { name: "FOPH — 2027 premiums announcement", what: "Official 2027 average premiums", href: "https://www.bag.admin.ch/de/newnsb/BfuGvedj0OOX" },
  ] },
  { group: "Tools & calculators", items: [
    { name: "priminfo.ch", what: "Official FOPH premium calculator for all insurers and models", href: "https://www.priminfo.admin.ch/en/praemien" },
    { name: "priminfo.ch home", what: "Sample cancellation letters, FAQs, premium hotline", href: "https://www.priminfo.admin.ch/en/" },
  ] },
  { group: "Premium reductions (Prämienverbilligung) by canton", items: [
    { name: "Zurich — SVA Zürich", what: "Individual premium reduction, canton of Zurich", href: "https://www.svazurich.ch/" },
    { name: "Geneva — Subside d'assurance-maladie", what: "Apply for a premium subsidy in Geneva", href: "https://www.ge.ch/demander-subside-assurance-maladie" },
    { name: "Basel-Stadt — Amt für Sozialbeiträge", what: "Premium reductions, Basel-Stadt", href: "https://www.asb.bs.ch/" },
    { name: "Bern — Prämienverbilligung", what: "Premium reductions, canton of Bern", href: "https://www.be.ch/praemienverbilligung" },
    { name: "Vaud — Assurance-maladie", what: "Health insurance and subsidies, canton of Vaud", href: "https://www.vd.ch/themes/sante-soins-et-handicap/assurance-maladie" },
  ] },
  { group: "Help & advice", items: [
    { name: "Health insurance ombudsman", what: "Free, neutral help in disputes with your insurer", href: "https://www.om-kv.ch/" },
    { name: "Stiftung für Konsumentenschutz", what: "Consumer protection advice", href: "https://www.konsumentenschutz.ch/" },
  ] },
];

const PAGE_FAQS: Faq[] = [
  { q: "When must I take out health insurance after arriving?", a: "Within three months of taking up residence. If you enrol on time, cover and premiums start from your arrival date. If you are late, cover starts only on enrolment and you pay a surcharge unless the delay is justified." },
  { q: "Can an insurer refuse me because of a health condition?", a: "No. For basic insurance, insurers must accept every applicant regardless of age or health, without waiting periods or health questionnaires." },
  { q: "How much will I pay in 2027?", a: "It depends on canton, age, deductible, insurer and model. The 2027 national average is CHF 412 per month; for adults CHF 487.60. Get your real figure on priminfo.ch." },
  { q: "What is the deadline to switch insurer?", a: "Your cancellation must reach your current insurer by 30 November (receipt counts, not the postmark) to switch from 1 January. FOPH recommends sending it by mid-November by registered post." },
  { q: "Can I switch mid-year?", a: "Only if you have the standard model with the CHF 300 deductible: cancellation by end of March takes effect at the end of June (letter must arrive by 31 March)." },
  { q: "I get accident insurance through my job — do I need it in my Krankenkasse too?", a: "If you are fully covered under the Accident Insurance Act (typically through your employer), you can ask your insurer to suspend accident cover and your premium is reduced." },
  { q: "Can I get help paying premiums?", a: "Yes, if you have modest means. Your canton sets the rules; some reduce premiums automatically, others require an application. See the cantonal links below." },
  { q: "What about dental, private room or other extras?", a: "Those are supplementary insurances, separate from basic insurance. See our insurance guide.", links: [{ label: "Insurance guide", href: "/living/insurance" }] },
];

const linkCls = "text-orange-400 hover:underline";

export default async function KrankenkassePage() {
  const tr = await getTr();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div>
        <PageHeader width="4xl"
          title={tr("Swiss Health Insurance (Krankenkasse) Guide")}
          subtitle={tr("Deadlines, 2027 premiums, deductibles, models and switching — explained for Indians new to Switzerland and those already living here.")}
          badge={tr("🏥 Health Insurance")}
          gradient="from-blue-500 to-teal-600"
          heroImage="/images/heroes/living-krankenkasse.webp"
          heroImageAlt={tr("Swiss health insurance guide for Indians")}
          heroImagePosition="center 45%"
          breadcrumbs={[{ label: tr("Living in Switzerland"), href: tr.href("/living") }, { label: tr("Health Insurance") }]}
        />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("Everyone living in Switzerland must take out basic health insurance (Krankenkasse) within 3 months of arrival. Cover is the same at every insurer; only the premium differs, so compare on priminfo.admin.ch. You can switch insurer for the next year by 30 November.")}</p>
        <KeyFacts checked="2026-12-05" facts={[
          { text: "Insurance is compulsory within <b>3 months</b> of arrival; cover is backdated to your arrival date.", source: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland" },
          { text: "The 2027 average premium is <b>CHF 412 a month</b> (+5.0%); adults CHF 487.60, young adults CHF 338.80, children CHF 128.10.", source: "https://www.bag.admin.ch/de/newnsb/BfuGvedj0OOX" },
          { text: "Adult deductibles (franchise) range from CHF 300 to CHF 2,500.", source: "https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" },
          { text: "After the deductible you pay 10% of costs, capped at CHF 700 a year for adults and CHF 350 for children.", source: "https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" },
          { text: "To change insurer for the next year, your notice must arrive by <b>30 November</b>.", source: "https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" },
          { text: "Insurers must accept everyone for basic insurance.", source: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland" },
        ]} />
          <div className="mt-6"><GuideVideo slug="health-insurance-krankenkasse" /></div>
      </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">

          <div className="glass rounded-2xl p-6 border border-teal-500/30">
            <h2 className="font-bold mb-3 text-teal-400">{tr("In short")}</h2>
            <ul className="space-y-2 text-sm" style={{ color: "var(--text)" }}>
              {IN_SHORT.map((b) => (<li key={b} className="flex gap-2"><span className="text-teal-400">•</span>{tr(b)}</li>))}
            </ul>
          </div>

          <div className="rounded-xl border-2 border-red-500/40 bg-red-500/5 p-5">
            <div className="font-bold text-red-400 mb-2 text-sm">{tr("⏰ Newcomer deadline")}</div>
            <p className="text-sm" style={{ color: "var(--text)" }}>{rich(tr("Take out basic insurance within <b>3 months of arrival</b> — for each family member individually. On time, cover is backdated to your arrival date. Late, cover only starts on enrolment and you pay a surcharge."), { b: (chunk) => <strong>{chunk}</strong> })}</p>
          </div>

          <section>
            <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Step by step for newcomers")}</h2>
            <ol className="glass rounded-xl p-5 space-y-2 text-sm list-decimal list-inside" style={{ color: "var(--text-2)" }}>
              <li>{rich(tr("Register at your commune (see <link>First 30 days</link>)."), { link: (chunk) => <Link href={tr.href("/living/first-30-days")} className={linkCls}>{chunk}</Link> })}</li>
              <li>{tr("Pick a deductible: adults CHF 300–2,500. Higher deductible = lower premium, more paid out of pocket.")}</li>
              <li>{tr("Pick a model: standard (free choice of doctor) or an alternative model with a fixed first contact.")}</li>
              <li>{rich(tr("Compare all insurers for your postcode on <link/>."), { link: () => <a href="https://www.priminfo.admin.ch/en/praemien" target="_blank" rel="noopener noreferrer" className={linkCls}>priminfo.ch</a> })}</li>
              <li>{tr("Apply directly to the insurer. If your employer covers accidents, ask to exclude accident cover.")}</li>
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-1" style={{ color: "var(--text)" }}>{tr("2027 average monthly premiums (official)")}</h2>
            <p className="text-sm mb-4" style={{ color: "var(--text-2)" }}>{tr("National averages announced by FOPH. Your premium depends on canton, age, deductible, insurer and model.")}</p>
            <div style={{ overflowX: "auto" }}>
              <table className="w-full text-sm border-collapse" style={{ fontVariantNumeric: "tabular-nums" }}>
                <thead>
                  <tr style={{ borderBottom: "2px solid var(--border)" }}>
                    <th className="text-left py-2 pr-3" style={{ color: "var(--text)" }}>{tr("Group")}</th>
                    <th className="text-right py-2 pr-3" style={{ color: "var(--text)" }}>{tr("2027 / month")}</th>
                    <th className="text-right py-2" style={{ color: "var(--text)" }}>{tr("vs 2026")}</th>
                  </tr>
                </thead>
                <tbody>
                  {PREMIUMS_2027.map((r) => (
                    <tr key={r.group} style={{ borderBottom: "1px solid var(--border)" }}>
                      <td className="py-2.5 pr-3" style={{ color: "var(--text-2)" }}>{tr(r.group)}</td>
                      <td className="py-2.5 pr-3 text-right font-bold text-orange-400">{r.amount}</td>
                      <td className="py-2.5 text-right" style={{ color: "var(--text-2)" }}>{tr(r.change)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("What you pay on top of the premium")}</h2>
            <div style={{ overflowX: "auto" }}>
              <table className="w-full text-sm border-collapse" style={{ fontVariantNumeric: "tabular-nums" }}>
                <tbody>
                  {COSTS.map((c) => (
                    <tr key={c.item} style={{ borderBottom: "1px solid var(--border)" }}>
                      <td className="py-2.5 pr-3 font-semibold" style={{ color: "var(--text)" }}>{tr(c.item)}</td>
                      <td className="py-2.5" style={{ color: "var(--text-2)" }}>{tr(c.value)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Insurance models")}</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {MODELS.map((m) => (
                <div key={m.name} className="glass rounded-xl p-4">
                  <h3 className="font-bold text-sm text-teal-400 mb-1">{tr(m.name)}</h3>
                  <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(m.desc)}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-1" style={{ color: "var(--text)" }}>{tr("Insurers (examples)")}</h2>
            <p className="text-sm mb-4" style={{ color: "var(--text-2)" }}>{tr("Basic insurance benefits are set by law and identical at every insurer; premiums, models and service differ. This list is not a recommendation — priminfo.ch lists all authorised insurers.")}</p>
            <div className="grid gap-3 md:grid-cols-2">
              {PROVIDERS.map((p) => (
                <div key={p.name} className="glass rounded-xl p-4 flex items-center justify-between">
                  <OrgLogo name={p.name} />
                  <h3 className="font-bold text-sm" style={{ color: "var(--text)" }}>{tr(p.name)}</h3>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-xs text-orange-400 hover:underline">{tr("Website ↗")}</a>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Already living here? Review every autumn")}</h2>
            <div className="glass rounded-xl p-5 border border-blue-500/20">
              <ul className="space-y-2 text-sm" style={{ color: "var(--text-2)" }}>
                <li>{rich(tr("📅 <b>30 November:</b> your cancellation must <em>arrive</em> at your insurer by this date to switch from 1 January. Send it by mid-November, registered or A-Post Plus, and keep proof."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, em: (chunk) => <em>{chunk}</em> })}</li>
                <li>{rich(tr("📅 <b>Mid-year:</b> only with the standard model and CHF 300 deductible — letter must arrive by 31 March, switch takes effect after end of June."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
                <li>{rich(tr("🔁 <b>Change deductible or model</b> when you compare each autumn on priminfo.ch."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
                <li>{rich(tr("💰 <b>Premium reduction:</b> on modest incomes your canton may reduce premiums — automatically in some cantons, by application in others."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
                <li>{rich(tr("👶 <b>New baby:</b> insure the child within 3 months of birth; on time, cover runs from birth. See <link>Family</link>."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: (chunk) => <Link href={tr.href("/living/family")} className={linkCls}>{chunk}</Link> })}</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Common mistakes to avoid")}</h2>
            <ul className="glass rounded-xl p-5 space-y-2 text-sm" style={{ color: "var(--text-2)" }}>
              <li>{tr("• Waiting past 3 months — you pay a surcharge and have no cover for the gap.")}</li>
              <li>{rich(tr("• Posting the cancellation on 30 November — it must <em>arrive</em> by then."), { em: (chunk) => <em>{chunk}</em> })}</li>
              <li>{tr("• Paying for accident cover twice when your employer already covers you.")}</li>
              <li>{rich(tr("• Confusing basic insurance with supplementary insurance (dental, private room) — see <link>Insurance</link>."), { link: (chunk) => <Link href={tr.href("/living/insurance")} className={linkCls}>{chunk}</Link> })}</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Useful resources")}</h2>
            <div className="space-y-6">
              {RESOURCES.map((g) => (
                <div key={g.group}>
                  <h3 className="text-xs font-bold uppercase tracking-wide mb-2 text-teal-400">{tr(g.group)}</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {g.items.map((r) => (
                      <a key={r.href} href={r.href} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-xl p-4 block">
                        <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>{tr(r.name)} ↗</p>
                        <p className="text-xs" style={{ color: "var(--text-3)" }}>{tr(r.what)}</p>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <p className="text-sm" style={{ color: "var(--text-2)" }}>{rich(tr("Related: <link>Healthcare</link> · <link2>Insurance</link2> · <link3>Family</link3> · <link4>First 30 days</link4>"), { link: (chunk) => <Link href={tr.href("/living/healthcare")} className={linkCls}>{chunk}</Link>, link2: (chunk) => <Link href={tr.href("/living/insurance")} className={linkCls}>{chunk}</Link>, link3: (chunk) => <Link href={tr.href("/living/family")} className={linkCls}>{chunk}</Link>, link4: (chunk) => <Link href={tr.href("/living/first-30-days")} className={linkCls}>{chunk}</Link> })}
          </p>
        </div>

        <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />

        <RelatedGuides paths={["/living/insurance", "/living/healthcare", "/living/parents-visiting", "/living/first-30-days", "/living/family"]} />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        </div>
      </div>
    </>
  );
}
