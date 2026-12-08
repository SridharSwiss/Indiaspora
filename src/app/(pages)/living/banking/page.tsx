/*
 * Sources (checked 28 November 2026; key facts re-checked 5 December 2026):
 * - https://www.admin.ch/de/newnsb/6ck3kzVxBNQ4 (Pillar 3a max: 2026 CHF 7,258 / 36,288; 2027 CHF 7,373 / 36,864)
 * - https://www.bsv.admin.ch/de/die-dritte-saeule (who can pay into 3a, 20% of income, early withdrawal incl. leaving Switzerland permanently, retroactive purchases up to 10 years)
 * - https://www.esisuisse.ch/en (deposit protection CHF 100,000 per client and bank)
 * - https://www.finma.ch/en/finma-public/authorised-institutions-individuals-and-products/ (check if a provider is authorised)
 * - Bank and transfer provider facts link to each provider's own website.
 */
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
    title: tr("Swiss Bank Account & Pillar 3a for Indians"),
    description: tr("Open a Swiss bank account as an Indian, compare digital and traditional banks, send money to India, and use Pillar 3a: CHF 7,258 in 2026, CHF 7,373 in 2027."),
    keywords: [
      "Pillar 3a Switzerland Indians",
      "3a limit 2027",
      "bank account Indian passport Switzerland",
      "send money India Switzerland",
      "opening bank account Switzerland Indian",
      "Swiss deposit protection esisuisse",
      "Swiss banking guide Indian expat",
    ] as string[],
    alternates: await seoAlternates("/living/banking"),
    openGraph: { images: ["/opengraph-image.jpg"],
      title: tr("Swiss Bank Account & Pillar 3a for Indians"),
      description: tr("How to open a Swiss bank account, send money to India, and use Pillar 3a — with official 2026/2027 limits."),
    },
  };
}

const IN_SHORT = [
  "You need a Swiss account (IBAN) for salary, rent deposit, bills and TWINT — open one in your first weeks.",
  "Digital banks open by app; traditional and cantonal banks usually by appointment. Check documents and fees on each bank's site.",
  "Deposits are protected up to CHF 100,000 per client and bank (esisuisse).",
  "Pillar 3a: deduct up to CHF 7,258 (2026) / CHF 7,373 (2027) if you have a pension fund.",
  "Sending money to India: compare the total cost (fee + exchange-rate margin) on each provider's own site before every transfer.",
];

const banks = [
  { name: "PostFinance", type: "Traditional", desc: "Swiss Post's bank with a nationwide network.", url: "https://www.postfinance.ch/en/private.html" },
  { name: "UBS", type: "Traditional", desc: "Full-service bank with branches across Switzerland.", url: "https://www.ubs.com/ch/en/private.html" },
  { name: "ZKB — Zürcher Kantonalbank", type: "Cantonal", desc: "Cantonal bank of Zurich. Other cantons have their own cantonal banks.", url: "https://www.zkb.ch/en/" },
  { name: "Neon", type: "Digital", desc: "App-based Swiss account with a Swiss IBAN.", url: "https://www.neon-free.ch/en/" },
  { name: "Yuh", type: "Digital", desc: "App for payments, saving and investing, by PostFinance and Swissquote.", url: "https://www.yuh.com/en/" },
  { name: "Swissquote", type: "Online bank / broker", desc: "Online banking and trading.", url: "https://www.swissquote.ch/en/" },
];

const transferOptions = [
  { name: "Wise", url: "https://wise.com/invite/dic/sridharg7", note: "Online money transfer service. This invite link gives a fee-free first transfer." },
  { name: "Western Union", url: "https://www.westernunion.com/ch/en/home.html", note: "Bank, online and cash-pickup transfers." },
  { name: "Your Swiss bank", url: "", note: "International (SWIFT) transfer from your own account — check your bank's price list." },
];

const STEPS = [
  "Register at your commune and keep your permit card or registration confirmation (see First 30 days).",
  "Compare 2–3 banks: account fees, card fees, foreign-currency charges, English support.",
  "Open the account (app or appointment) with passport, permit and Swiss address.",
  "Give your IBAN to your employer and landlord; set up TWINT if you want mobile payments.",
  "Later: open a Pillar 3a account if you have AHV-liable income and plan to stay.",
];

const RESOURCES: { group: string; items: { name: string; what: string; href: string }[] }[] = [
  { group: "Official information", items: [
    { name: "FSIO (BSV) — The third pillar", what: "Pillar 3a rules, withdrawals, retroactive purchases", href: "https://www.bsv.admin.ch/de/die-dritte-saeule" },
    { name: "Federal Council — 3a limits 2027", what: "Official 2027 maximum deductions", href: "https://www.admin.ch/de/newnsb/6ck3kzVxBNQ4" },
    { name: "BSV FAQ — 3a contributions", what: "How much you may pay into 3a", href: "https://faq.bsv.admin.ch/de/3-saeule/welche-beitraege-kann-ich-die-saeule-3a-einzahlen" },
    { name: "AHV/IV", what: "1st pillar: state pension and contributions", href: "https://www.ahv-iv.ch/en/" },
    { name: "Substitute occupational benefit institution", what: "Unclaimed vested benefits and 2nd pillar questions", href: "https://www.aeis.ch/en/" },
    { name: "Federal Tax Administration (ESTV)", what: "Federal tax information", href: "https://www.estv.admin.ch/en" },
  ] },
  { group: "Tools & checks", items: [
    { name: "FINMA — Authorised institutions", what: "Check that a bank or provider is authorised", href: "https://www.finma.ch/en/finma-public/authorised-institutions-individuals-and-products/" },
    { name: "esisuisse", what: "Swiss depositor protection (CHF 100,000)", href: "https://www.esisuisse.ch/en" },
  ] },
  { group: "Cantonal tax offices (3a deduction, tax returns)", items: [
    { name: "Zurich — Steuern", what: "Cantonal tax office Zurich", href: "https://www.zh.ch/de/steuern-finanzen/steuern.html" },
    { name: "Bern — Steuerverwaltung", what: "Cantonal tax office Bern", href: "https://www.sv.fin.be.ch/" },
    { name: "Vaud — Impôts", what: "Cantonal tax office Vaud", href: "https://www.vd.ch/impots" },
    { name: "Geneva — État de Genève", what: "Cantonal portal (tax section)", href: "https://www.ge.ch/" },
    { name: "Basel-Stadt", what: "Cantonal portal (tax section)", href: "https://www.bs.ch/" },
  ] },
  { group: "India-side", items: [
    { name: "Income Tax Department of India", what: "NRI tax filing and residential status", href: "https://www.incometax.gov.in/iec/foportal/" },
    { name: "Reserve Bank of India", what: "Rules for NRE/NRO accounts and remittances", href: "https://www.rbi.org.in/" },
  ] },
  { group: "Help & advice", items: [
    { name: "Swiss Banking Ombudsman", what: "Free, neutral help in disputes with a bank", href: "https://www.bankingombudsman.ch/en/" },
    { name: "Stiftung für Konsumentenschutz", what: "Consumer protection, including bank fees", href: "https://www.konsumentenschutz.ch/" },
  ] },
];

const PAGE_FAQS: Faq[] = [
  { q: "Can I open a Swiss bank account with an Indian passport?", a: "Yes, as a resident. Each bank sets its own documents and checks — usually passport, permit or registration confirmation and Swiss address. Check the bank's own website." },
  { q: "Is my money safe in a Swiss bank?", a: "Deposits are protected up to CHF 100,000 per client and bank by esisuisse. You can check a bank's authorisation on FINMA's list." },
  { q: "How much can I pay into Pillar 3a?", a: "With a pension fund: CHF 7,258 in 2026 and CHF 7,373 in 2027. Without a pension fund: 20% of earned income, max CHF 36,288 (2026) / CHF 36,864 (2027)." },
  { q: "What happens to my 3a if I move back to India?", a: "Leaving Switzerland permanently is one of the legal reasons for early withdrawal of Pillar 3a." },
  { q: "Can I catch up on missed 3a years?", a: "Yes. Retroactive purchases can cover up to ten years back, limited to the small contribution for the purchase year, and only if that year's regular contribution is paid in full." },
  { q: "What is the cheapest way to send money to India?", a: "It changes with exchange rates and fees. Compare the total amount received in INR on each provider's own site on the day you send." },
  { q: "Do I still have Indian tax obligations?", a: "That depends on your residential status under Indian law — check the Income Tax Department of India or a tax adviser.", links: [{ label: "Taxes guide", href: "/living/taxes" }] },
];

const linkCls = "text-yellow-400 hover:underline";

export default async function BankingPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader width="4xl"
        title={tr("Banking & Finance")}
        subtitle={tr("Opening an account, protecting your savings, Pillar 3a and sending money to India — for newcomers and long-term residents.")}
        badge={tr("Finance Guide")}
        gradient="from-yellow-500 to-amber-500"
        heroImage="/images/heroes/living-banking.webp"
        heroImageAlt={tr("Banking and finance for Indians in Switzerland")}
        heroImagePosition="center 40%"
        breadcrumbs={[
          { label: tr("Living in Switzerland"), href: tr.href("/living") },
          { label: tr("Banking") },
        ]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("As a resident with an Indian passport you can open a Swiss bank account with your passport, permit and Swiss address, either at a branch or in a banking app. Deposits are protected up to CHF 100,000 per bank. To send money to India, compare the rupees received, not just the fee.")}</p>
        <KeyFacts checked="2026-12-05" facts={[
          { text: "Deposits are protected up to <b>CHF 100,000</b> per client and bank.", source: "https://www.esisuisse.ch/en" },
          { text: "Check that a bank or provider is authorised on FINMA's list.", source: "https://www.finma.ch/en/finma-public/authorised-institutions-individuals-and-products/" },
          { text: "Pillar 3a maximum with a pension fund: CHF 7,258 (2026), CHF 7,373 (2027).", source: "https://www.admin.ch/de/newnsb/6ck3kzVxBNQ4" },
          { text: "Without a pension fund: 20% of earned income, up to CHF 36,288 (2026) or CHF 36,864 (2027).", source: "https://www.admin.ch/de/newnsb/6ck3kzVxBNQ4" },
          { text: "Leaving Switzerland permanently allows early withdrawal of pillar 3a.", source: "https://www.bsv.admin.ch/de/die-dritte-saeule" },
        ]} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <div className="glass rounded-2xl p-6 border border-yellow-500/30">
          <h2 className="text-lg font-bold mb-3 text-yellow-400">{tr("In short")}</h2>
          <ul className="space-y-2 text-sm" style={{ color: "var(--text)" }}>
            {IN_SHORT.map((b) => (<li key={b} className="flex gap-2"><span className="text-yellow-400">•</span>{tr(b)}</li>))}
          </ul>
        </div>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Step by step: your first Swiss account")}</h2>
          <ol className="glass rounded-2xl p-6 space-y-2 text-sm list-decimal list-inside" style={{ color: "var(--text-2)" }}>
            {STEPS.map((s) => <li key={s}>{tr(s)}</li>)}
          </ol>
          <p className="text-sm mt-3" style={{ color: "var(--text-2)" }}>{rich(tr("See also <link>First 30 days</link>."), { link: (chunk) => <Link href={tr.href("/living/first-30-days")} className={linkCls}>{chunk}</Link> })}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Choosing a Bank")}</h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-2)" }}>{tr("Examples only, not a recommendation. Fees and opening requirements change — check each bank's own website.")}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {banks.map((b) => (
              <a key={b.name} href={b.url} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-2xl p-5 block group">
                <div className="flex items-start justify-between mb-2">
                  <OrgLogo name={b.name} />
                  <h3 className="text-base font-semibold group-hover:text-yellow-400 transition-colors" style={{ color: "var(--text)" }}>{tr(b.name)}</h3>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400">{tr(b.type)}</span>
                </div>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(b.desc)}</p>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("Sending Money to India")}</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  <th className="text-left py-3 pr-4 font-medium" style={{ color: "var(--text)" }}>{tr("Service")}</th>
                  <th className="text-left py-3 font-medium" style={{ color: "var(--text)" }}>{tr("Notes")}</th>
                </tr>
              </thead>
              <tbody>
                {transferOptions.map((t) => (
                  <tr key={t.name} style={{ borderBottom: "1px solid var(--border)" }}>
                    <td className="py-3 pr-4 font-medium" style={{ color: "var(--text)" }}>
                      {t.url ? <a href={t.url} target="_blank" rel="noopener noreferrer" className={linkCls}>{tr(t.name)}</a> : t.name}
                    </td>
                    <td className="py-3" style={{ color: "var(--text-2)" }}>{tr(t.note)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-3" style={{ color: "var(--text-3)" }}>{tr("Tip: compare the final INR amount received, not just the fee — the exchange-rate margin is often the larger cost.")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Pillar 3a — official limits")}</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-sm" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  <th className="text-left py-3 pr-4" style={{ color: "var(--text)" }}>{tr("Situation")}</th>
                  <th className="text-right py-3 pr-4" style={{ color: "var(--text)" }}>2026</th>
                  <th className="text-right py-3" style={{ color: "var(--text)" }}>2027</th>
                </tr>
              </thead>
              <tbody style={{ color: "var(--text-2)" }}>
                <tr style={{ borderBottom: "1px solid var(--border)" }}><td className="py-3 pr-4">{tr("With a pension fund (most employees)")}</td><td className="py-3 pr-4 text-right">{tr("CHF 7,258")}</td><td className="py-3 text-right">{tr("CHF 7,373")}</td></tr>
                <tr style={{ borderBottom: "1px solid var(--border)" }}><td className="py-3 pr-4">{tr("Without a pension fund (20% of earned income, max.)")}</td><td className="py-3 pr-4 text-right">{tr("CHF 36,288")}</td><td className="py-3 text-right">{tr("CHF 36,864")}</td></tr>
              </tbody>
            </table>
          </div>
          <div className="glass rounded-2xl p-6 text-sm space-y-3 mt-4" style={{ color: "var(--text-2)" }}>
            <p>{tr("You can pay into 3a if you have AHV-liable earned income. Contributions are deductible from taxable income.")}</p>
            <p>{rich(tr("<b>Early withdrawal</b> is allowed, among other reasons, if you leave Switzerland permanently, buy owner-occupied property, or start self-employment."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</p>
            <p>{rich(tr("<b>Catch-up:</b> retroactive purchases are possible for up to ten years back (limited to the small contribution amount of the purchase year)."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</p>
            <p>{rich(tr("Pensions in general (1st and 2nd pillar, leaving Switzerland): see <link>Pension guide</link>."), { link: (chunk) => <Link href={tr.href("/living/pension")} className={linkCls}>{chunk}</Link> })}</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Already living here? Yearly money check")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-2 text-sm" style={{ color: "var(--text-2)" }}>
            <li>{rich(tr("• <b>Pillar 3a for this tax year:</b> the 2026 maximum is CHF 7,258; plan for CHF 7,373 in 2027. Consider retroactive purchases for missed years."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
            <li>{rich(tr("• <b>Review account and card fees</b> against your bank's current price list; switch if you pay for services you don't use."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
            <li>{rich(tr("• <b>Spread savings</b> if you hold more than CHF 100,000 at one bank — depositor protection is per client and bank."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
            <li>{rich(tr("• <b>Remittances:</b> re-compare providers regularly rather than staying with one by habit."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
            <li>{rich(tr("• <b>Insurance:</b> household and liability cover — see <link>Insurance</link>. Family allowances — see <link2>Family</link2>."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: (chunk) => <Link href={tr.href("/living/insurance")} className={linkCls}>{chunk}</Link>, link2: (chunk) => <Link href={tr.href("/living/family")} className={linkCls}>{chunk}</Link> })}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Common mistakes to avoid")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-2 text-sm" style={{ color: "var(--text-2)" }}>
            <li>{tr("• Forgetting to pay into 3a in a year — the limit and deduction apply per tax year.")}</li>
            <li>{tr("• Comparing transfer services only by the fee, ignoring the exchange rate.")}</li>
            <li>{tr("• Using an unauthorised provider — check FINMA's list first.")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("Useful resources")}</h2>
          <div className="space-y-6">
            {RESOURCES.map((g) => (
              <div key={g.group}>
                <h3 className="text-sm font-bold uppercase tracking-wide mb-3 text-yellow-400">{tr(g.group)}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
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
      </div>

      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />

      <RelatedGuides paths={["/living/sending-money-to-india", "/living/nri-india-matters", "/living/taxes", "/living/pension", "/living/first-30-days"]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      </div>
    </div>
  );
}
