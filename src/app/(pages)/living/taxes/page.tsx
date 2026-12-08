/*
 * Sources (checked 28 November 2026; key facts re-checked 5 December 2026):
 * - Canton Zurich, persons subject to tax at source: https://www.zh.ch/de/steuern-finanzen/steuern/quellensteuer/Quellensteuerpflichtige-Personen.html
 * - Canton Zurich, subsequent ordinary assessment (NOV): https://www.zh.ch/de/steuern-finanzen/steuern/quellensteuer/nachtraegliche-ordentliche-veranlagung-oder-quellensteuerkorrekt.html
 * - Canton Thurgau tax practice StP 113 Nr. 3 (mandatory NOV, CHF 120,000): https://steuerpraxis.tg.ch/steuerpraxis/2026-09/stp-113-nr-3-obligatorische-nachtragliche-ordentliche-veranlagung
 * - India–Switzerland DTA, SR 0.672.942.31 (Art. 6, 10, 11, 15, 18, 23): https://res.cloudinary.com/adminch/image/private/s--w3vQjBbj--/v1719844893/Bundespublikationen/0-672-942-31d.pdf
 * - ESTV country page India: https://www.estv.admin.ch/en/india-en
 * - FSIO pillar 3a 2026: https://www.bsv.admin.ch/de/die-dritte-saeule ; 2027 amounts: https://www.bsv.admin.ch/de/newnsb/BqB41FVYi5FB
 * - ch.ch tax return: https://www.ch.ch/en/taxes-and-finances/tax-return/
 */
import EmojiIcon from "@/components/ui/EmojiIcon";
import type { Metadata } from "next";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Swiss Taxes for Indians: Quellensteuer & DTAA"),
    description: tr("Swiss tax guide for Indians: tax at source on a B permit, when ordinary assessment (NOV) applies, the 31 March deadline, DTAA rules and pillar 3a."),
    keywords: ["Quellensteuer Indians Switzerland", "nachträgliche ordentliche Veranlagung", "NOV 31 March", "DTAA India Switzerland", "Indian rental income Swiss tax", "Pillar 3a 2026 7258", "C permit tax return Switzerland"],
    alternates: await seoAlternates("/living/taxes"),
  };
}

const L = "text-orange-400 hover:underline";
const DTA = "https://res.cloudinary.com/adminch/image/private/s--w3vQjBbj--/v1719844893/Bundespublikationen/0-672-942-31d.pdf";
const ZH_NOV = "https://www.zh.ch/de/steuern-finanzen/steuern/quellensteuer/nachtraegliche-ordentliche-veranlagung-oder-quellensteuerkorrekt.html";
const ZH_QS = "https://www.zh.ch/de/steuern-finanzen/steuern/quellensteuer/Quellensteuerpflichtige-Personen.html";

const TAX_TRACKS = [
  {
    title: "Track A: Tax at source (B or L permit)",
    color: "border-amber-500/30", accent: "text-amber-400",
    steps: [
      "If you do not have a C permit and work for a Swiss employer, your employer deducts tax at source from each salary (unless you are married to a Swiss citizen or C permit holder).",
      "Flat-rate deductions are built into the tariff. To claim real costs, such as pillar 3a, pension buy-ins, childcare or professional costs, you can apply for a subsequent ordinary assessment (NOV).",
      "Deadline: 31 March of the following year. It cannot be extended (Canton Zurich).",
      "Once you have a NOV, it applies to that year and all later years until tax at source ends (Federal Direct Tax Act, DBG Art. 89a).",
    ],
    warning: "The application is voluntary, but once granted it continues. Check whether it pays off for you before you apply.",
  },
  {
    title: "Track B: Mandatory NOV / ordinary tax return",
    color: "border-blue-500/30", accent: "text-blue-400",
    steps: [
      "Mandatory if your gross salary is at least CHF 120,000 a year. Spouses' salaries are not added together for this test (Canton Zurich).",
      "In Zurich it is also mandatory if you have other income of at least CHF 3,000 that is not taxed at source, or wealth of at least CHF 80,000 (CHF 160,000 for married couples). Property abroad does not count towards these triggers. Other cantons set their own triggers.",
      "C permit holders and Swiss citizens are not taxed at source. They file an ordinary tax return every year.",
      "Declare worldwide income and assets. Under the DTA, Indian property income is exempt in Switzerland but counts towards your tax rate.",
    ],
    warning: "Return deadlines and extension rules are set by each canton. Use the cantonal links below.",
  },
];

const DTAA_ITEMS = [
  { income: "Salary for work done in Switzerland", taxedIn: "Switzerland", note: "Art. 15: salary is taxed where the work is done." },
  { income: "Rental income from property in India", taxedIn: "India; exempt in Switzerland", note: "Art. 6 and 23(2)(a): Switzerland exempts it but may use it to set your tax rate." },
  { income: "Interest from India (e.g. NRO deposits)", taxedIn: "Switzerland; India may withhold up to 10%", note: "Art. 11 and 23(2)(b): Switzerland gives relief for the Indian tax on request." },
  { income: "Dividends from Indian companies", taxedIn: "Switzerland; India may withhold up to 10%", note: "Art. 10 and 23(2)(b): Switzerland gives relief for the Indian tax on request." },
  { income: "Pensions and annuities", taxedIn: "Only the country where you live", note: "Art. 18 (except government pensions under Art. 19)." },
];

const CANTON_TAX: [string, string, string][] = [
  ["Zurich: Kantonales Steueramt", "Tax return, tax at source, NOV forms", "https://www.zh.ch/de/steuern-finanzen/steuern.html"],
  ["Geneva: Administration fiscale cantonale", "Tax returns and deadlines", "https://www.ge.ch/organisation/administration-fiscale-cantonale"],
  ["Geneva: impôt à la source", "Tax at source and TOU (taxation ordinaire ultérieure)", "https://www.ge.ch/impot-source"],
  ["Basel-Stadt: Steuerverwaltung", "Tax return and tax at source", "https://www.steuerverwaltung.bs.ch"],
  ["Bern: Steuerverwaltung", "Tax return (TaxMe) and tax at source", "https://www.sv.fin.be.ch"],
  ["Vaud: Administration cantonale des impôts", "Tax return and tax at source", "https://www.vd.ch/impots"],
];

const RESOURCES: { group: string; items: [string, string, string][] }[] = [
  { group: "Official information", items: [
    ["ESTV (Federal Tax Administration)", "Federal tax information and forms", "https://www.estv.admin.ch/en"],
    ["ESTV: India country page", "The DTA with India and related notices", "https://www.estv.admin.ch/en/india-en"],
    ["India–Switzerland DTA (SR 0.672.942.31)", "Full treaty text (German)", DTA],
    ["ch.ch: tax return", "How to fill in your return and declare income", "https://www.ch.ch/en/taxes-and-finances/tax-return/"],
  ]},
  { group: "Tax at source & NOV", items: [
    ["Zurich: who is taxed at source", "Permit rules and the mandatory-NOV triggers", ZH_QS],
    ["Zurich: apply for a NOV", "Who may apply, 31 March deadline, deductions", ZH_NOV],
    ["Thurgau tax practice StP 113 Nr. 3", "Mandatory NOV from CHF 120,000 gross", "https://steuerpraxis.tg.ch/steuerpraxis/2026-09/stp-113-nr-3-obligatorische-nachtragliche-ordentliche-veranlagung"],
  ]},
  { group: "Pillar 3a (tax deduction)", items: [
    ["FSIO: pillar 3a", "Annual maximum, withdrawal rules, back-payments from 2026", "https://www.bsv.admin.ch/de/die-dritte-saeule"],
    ["FSIO: amounts from 1 January 2027", "New pillar 3a and BVG limits", "https://www.bsv.admin.ch/de/newnsb/BqB41FVYi5FB"],
  ]},
  { group: "Contacts by canton", items: CANTON_TAX },
];

const PAGE_FAQS: Faq[] = [
  { q: "Who pays tax at source (Quellensteuer)?", a: "In general, people working for a Swiss employer who do not hold a C permit or Swiss citizenship, and who are not married to a Swiss citizen or C permit holder (Canton Zurich). Your employer deducts it from each salary." },
  { q: "When is an ordinary assessment (NOV/TOU) mandatory?", a: "When your gross salary is at least CHF 120,000 a year. In Zurich, also when you have other income of at least CHF 3,000 that is not taxed at source, or wealth of at least CHF 80,000 (CHF 160,000 for couples); property abroad does not count towards these triggers. Other cantons may use different triggers, so check your cantonal tax office." },
  { q: "Can I claim pillar 3a if I am taxed at source?", a: "Yes. Apply for a subsequent ordinary assessment (NOV) by 31 March of the following year. The deadline cannot be extended, and the NOV then continues in later years (cantons Zurich and Thurgau)." },
  { q: "How much can I pay into pillar 3a?", a: "2026: CHF 7,258 with a pension fund, or 20% of earned income up to CHF 36,288 without one. 2027: CHF 7,373 and CHF 36,864 (FSIO)." },
  { q: "Is my rental income from India taxed in Switzerland?", a: "Under the DTA (Art. 6 and 23), India may tax it and Switzerland exempts it. Switzerland may still include it when it sets the tax rate on your other income, so you must declare it." },
  { q: "Is interest on my Indian bank deposits taxed?", a: "The DTA allows India to withhold up to 10% on interest (Art. 11). Switzerland taxes the interest and gives relief for the Indian tax on request (Art. 23(2)(b)). Declare the account and interest in your Swiss return." },
  { q: "When do I get my first tax return on a C permit?", a: "Tax at source stops once you hold a C permit. From then on, you file an ordinary tax return. Your cantonal tax office sends you the forms and sets the deadline." },
];

export default async function TaxesPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader width="4xl"
        title={tr("Swiss Taxes for Indians")}
        subtitle={tr("Tax at source on a B permit, when the ordinary assessment (NOV/TOU) applies, the India–Switzerland DTA income by income, and the pillar 3a deduction.")}
        badge={tr("🧾 Taxes")}
        gradient="from-emerald-600 to-teal-600"
        heroImage="/images/heroes/living-taxes.webp"
        heroImageAlt={tr("Swiss tax guide for Indian expats")}
        heroImagePosition="center 35%"
        breadcrumbs={[{ label: tr("Living in Switzerland"), href: tr.href("/living") }, { label: tr("Taxes") }]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("On a B or L permit, your employer deducts tax at source (Quellensteuer) from your salary. If you earn CHF 120,000 or more a year, or have a C permit, you file a full tax return instead. Indian income and assets must be declared in Switzerland; the India–Switzerland tax treaty prevents most double taxation.")}</p>
        <KeyFacts checked="2026-12-05" facts={[
          { text: "Tax at source applies to foreign employees without a C permit.", source: "https://www.zh.ch/de/steuern-finanzen/steuern/quellensteuer/Quellensteuerpflichtige-Personen.html" },
          { text: "A subsequent ordinary assessment (NOV) is mandatory from a gross salary of <b>CHF 120,000</b> a year.", source: "https://www.zh.ch/de/steuern-finanzen/steuern/quellensteuer/nachtraegliche-ordentliche-veranlagung-oder-quellensteuerkorrekt.html" },
          { text: "If you are below that, you can still apply for an NOV by <b>31 March</b> of the following year.", source: "https://www.zh.ch/de/steuern-finanzen/steuern/quellensteuer/nachtraegliche-ordentliche-veranlagung-oder-quellensteuerkorrekt.html" },
          { text: "Under the India–Switzerland treaty, rent from Indian property is taxed in India and exempt in Switzerland, but may raise your Swiss tax rate.", source: "https://www.estv.admin.ch/en/india-en" },
          { text: "Pillar 3a deduction with a pension fund: CHF 7,258 (2026) and CHF 7,373 (2027).", source: "https://www.bsv.admin.ch/de/newnsb/BqB41FVYi5FB" },
        ]} />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm">

        <section className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("In short")}</h2>
          <ul className="list-disc pl-5 space-y-1" style={{ color: "var(--text-2)" }}>
            <li>{rich(tr("B or L permit: your employer deducts <b>tax at source</b> each month."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{rich(tr("A gross salary of at least <b>CHF 120,000</b> means a mandatory ordinary assessment (NOV). It is also mandatory if you have wealth or other income above your canton's limits."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{rich(tr("You may also apply for a NOV voluntarily to claim pillar 3a and other real costs. The deadline is <b>31 March</b> of the following year."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{tr("C permit: no tax at source; you file a normal tax return each year.")}</li>
            <li>{tr("Declare your Indian income and assets. The DTA decides which country taxes what.")}</li>
            <li>{rich(tr("Pillar 3a maximum: <b>CHF 7,258</b> (2026), <b>CHF 7,373</b> (2027), if you have a pension fund."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          </ul>
        </section>

        <div className="rounded-xl border-2 border-red-500/40 bg-red-500/5 p-5">
          <div className="font-bold text-red-400 mb-2 text-sm"><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 7 }}><EmojiIcon e="⚠️" size={17} /></span>{tr("Declare your Indian assets")}</div>
          <p className="text-sm" style={{ color: "var(--text)" }}>{rich(tr("In an ordinary assessment you declare your worldwide income and wealth, including Indian bank accounts, funds and property (<link/>). Even when a DTA exempts Indian income, Switzerland may use it to set your tax rate."), { link: () => <a href="https://www.ch.ch/en/taxes-and-finances/tax-return/" target="_blank" rel="noopener noreferrer" className={L}>ch.ch</a> })}</p>
        </div>

        <section>
          <h2 className="text-xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("Which tax track are you on?")}</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {TAX_TRACKS.map((track) => (
              <div key={track.title} className={`glass rounded-xl p-5 border ${track.color}`}>
                <h3 className={`font-bold text-sm mb-3 ${track.accent}`}>{tr(track.title)}</h3>
                <ol className="space-y-2 mb-3">
                  {track.steps.map((step, i) => (
                    <li key={i} className="flex gap-2 text-xs" style={{ color: "var(--text-2)" }}>
                      <span className={`font-bold ${track.accent} flex-shrink-0`}>{i + 1}.</span><span>{tr(step)}</span>
                    </li>
                  ))}
                </ol>
                <div className="rounded-lg border border-orange-500/20 bg-orange-500/5 p-2.5 text-xs text-orange-400"><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 7 }}><EmojiIcon e="💡" size={17} /></span>{tr(track.warning)}</div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs" style={{ color: "var(--text-3)" }}>{rich(tr("Sources: <link>Canton Zurich, tax at source</link>, <link2>Canton Zurich, NOV</link2>, <link3>Canton Thurgau StP 113 Nr. 3</link3>. In Geneva the NOV is called TOU (taxation ordinaire ultérieure)."), { link: (chunk) => <a href={ZH_QS} target="_blank" rel="noopener noreferrer" className={L}>{chunk}</a>, link2: (chunk) => <a href={ZH_NOV} target="_blank" rel="noopener noreferrer" className={L}>{chunk}</a>, link3: (chunk) => <a href="https://steuerpraxis.tg.ch/steuerpraxis/2026-09/stp-113-nr-3-obligatorische-nachtragliche-ordentliche-veranlagung" target="_blank" rel="noopener noreferrer" className={L}>{chunk}</a> })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("India–Switzerland DTA, income by income")}</h2>
          <p className="text-sm mb-4" style={{ color: "var(--text-2)" }}>{rich(tr("Agreement of 2 November 1994, amended by protocols of 2000 and 2010 (<link>SR 0.672.942.31</link>; <link2>ESTV India page</link2>). The table covers someone who is tax resident in Switzerland."), { link: (chunk) => <a href={DTA} target="_blank" rel="noopener noreferrer" className={L}>{chunk}</a>, link2: (chunk) => <a href="https://www.estv.admin.ch/en/india-en" target="_blank" rel="noopener noreferrer" className={L}>{chunk}</a> })}</p>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-xs border-collapse" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead><tr style={{ borderBottom: "2px solid var(--border)" }}>
                {["Income type", "Taxed where", "Treaty rule"].map((h) => <th key={h} className="text-left py-2 pr-3 font-bold" style={{ color: "var(--text)" }}>{tr(h)}</th>)}
              </tr></thead>
              <tbody>
                {DTAA_ITEMS.map((row) => (
                  <tr key={row.income} style={{ borderBottom: "1px solid var(--border)" }}>
                    <td className="py-2.5 pr-3 font-semibold" style={{ color: "var(--text)" }}>{tr(row.income)}</td>
                    <td className="py-2.5 pr-3 text-teal-400">{tr(row.taxedIn)}</td>
                    <td className="py-2.5" style={{ color: "var(--text-2)" }}>{tr(row.note)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs" style={{ color: "var(--text-3)" }}>{tr("Your Indian filing obligations (ITR, TDS) follow Indian law. Check the Income Tax Department of India or an Indian tax adviser.")}</p>
        </section>

        <section className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Pillar 3a: the deduction you have to claim")}</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-xs border-collapse" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead><tr style={{ borderBottom: "2px solid var(--border)" }}>
                {["", "2026", "2027"].map((h) => <th key={h} className="text-left py-2 pr-3 font-bold" style={{ color: "var(--text)" }}>{tr(h)}</th>)}
              </tr></thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3" style={{ color: "var(--text)" }}>{tr("With a pension fund (2nd pillar)")}</td><td className="py-2 pr-3 text-teal-400 font-semibold">{tr("CHF 7,258")}</td><td className="py-2 text-teal-400 font-semibold">{tr("CHF 7,373")}</td></tr>
                <tr><td className="py-2 pr-3" style={{ color: "var(--text)" }}>{tr("Without a pension fund (20% of earned income, max.)")}</td><td className="py-2 pr-3">{tr("CHF 36,288")}</td><td className="py-2">{tr("CHF 36,864")}</td></tr>
              </tbody>
            </table>
          </div>
          <ul className="list-disc pl-5 space-y-1 mt-3 text-xs" style={{ color: "var(--text-2)" }}>
            <li>{tr("Contributions are deductible. If you are taxed at source, you claim the deduction only through a NOV.")}</li>
            <li>{tr("From the 2026 tax year, you can make up missed contributions for up to ten years back (first for 2025). You need AHV-liable income in Switzerland in both years, and you must have paid the full regular amount for the current year.")}</li>
            <li>{rich(tr("Early withdrawal is allowed if you leave Switzerland for good. See <link>Pension</link>."), { link: (chunk) => <a href={tr.href("/living/pension")} className={L}>{chunk}</a> })}</li>
          </ul>
          <p className="mt-2 text-xs" style={{ color: "var(--text-3)" }}>{rich(tr("Source: <link>FSIO, pillar 3a</link>; <link2>FSIO, 2 October 2026</link2>."), { link: (chunk) => <a href="https://www.bsv.admin.ch/de/die-dritte-saeule" target="_blank" rel="noopener noreferrer" className={L}>{chunk}</a>, link2: (chunk) => <a href="https://www.bsv.admin.ch/de/newnsb/BqB41FVYi5FB" target="_blank" rel="noopener noreferrer" className={L}>{chunk}</a> })}</p>
        </section>

        <section className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Already living here?")}</h2>
          <ul className="list-disc pl-5 space-y-1" style={{ color: "var(--text-2)" }}>
            <li><strong>{tr("Just got your C permit?")}</strong>{" "}{tr("Tax at source stops and you move to the ordinary return. Expect forms from your commune or canton.")}</li>
            <li><strong>{tr("Pay rise to CHF 120,000 or more?")}</strong>{" "}{tr("The NOV becomes mandatory and continues in later years.")}</li>
            <li><strong>{tr("Built up savings?")}</strong>{" "}{tr("In Zurich, wealth of CHF 80,000 or more (CHF 160,000 for couples) triggers a mandatory NOV. Property abroad (for example in India) does not count towards this trigger.")}</li>
            <li><strong>{tr("Leaving Switzerland?")}</strong>{" "}{tr("In Zurich, you must apply for a NOV no later than your deregistration date.")}</li>
          </ul>
        </section>

        <section className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Common mistakes to avoid")}</h2>
          <ul className="list-disc pl-5 space-y-1" style={{ color: "var(--text-2)" }}>
            <li>{tr("Paying into pillar 3a while taxed at source and never applying for a NOV, so you never get the deduction.")}</li>
            <li>{tr("Missing 31 March. The NOV deadline cannot be extended.")}</li>
            <li>{tr("Leaving Indian accounts or property out of the return because the income is \"already taxed in India\".")}</li>
          </ul>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />

      <RelatedGuides paths={["/living/nri-india-matters", "/living/pension", "/living/banking", "/living/sending-money-to-india", "/living/permits"]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-10 text-sm">
        <section>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Useful resources")}</h2>
          <div className="space-y-6">
            {RESOURCES.map((g) => (
              <div key={g.group}>
                <h3 className="font-bold mb-2" style={{ color: "var(--text)" }}>{tr(g.group)}</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {g.items.map(([n, d, u]) => (
                    <a key={u} href={u} target="_blank" rel="noopener noreferrer" className="glass rounded-xl p-4 block hover:border-orange-500/40 transition-colors">
                      <div className="text-sm font-semibold" style={{ color: "var(--text)" }}>{n} ↗</div>
                      <div className="text-xs mt-1" style={{ color: "var(--text-2)" }}>{tr(d)}</div>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>


        <section>
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Related guides")}</h2>
          <div className="flex flex-wrap gap-2">
            {[["Pension", "/living/pension"], ["Banking", "/living/banking"], ["Permits", "/living/permits"], ["First 30 days", "/living/first-30-days"], ["Housing", "/living/housing"]].map(([l, h]) => (
              <a key={h} href={h} className="glass rounded-lg px-3 py-1.5 text-xs font-semibold" style={{ color: "var(--in)" }}>{tr(l)}</a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
