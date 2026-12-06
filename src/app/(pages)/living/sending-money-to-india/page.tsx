/*
 * Sources (checked 5 December 2026):
 * - RBI FAQ "Accounts in India by Non-residents" (NRE credits: inward remittances from outside India; NRE repatriable, interest tax-exempt; NRO up to USD 1 million per FY):
 *   https://www.rbi.org.in/commonman/Upload/English/FAQs/PDFs/Accountresidents16012025.pdf
 * - RBI FAQ Liberalised Remittance Scheme (applies to resident individuals in India, USD 250,000 per financial year; gifts to relatives abroad inside that limit):
 *   https://www.rbi.org.in/commonperson/english/scripts/FAQs.aspx?Id=1834
 * - FINMA list of authorised institutions: https://www.finma.ch/en/finma-public/authorised-institutions-individuals-and-products/
 * - esisuisse deposit protection CHF 100,000: https://www.esisuisse.ch/en
 * - India–Switzerland DTA Art. 11 (interest) via ESTV: https://www.estv.admin.ch/en/india-en
 * - Provider links go to each provider's own website. Wise link is the site owner's existing invite link (also on /living/banking).
 */
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import KeyFacts from "@/components/guide/KeyFacts";
import HowToSchema from "@/components/guide/HowToSchema";
import RelatedGuides from "@/components/guide/RelatedGuides";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import { rich } from "@/lib/i18n/rich";

const RBI_ACC = "https://www.rbi.org.in/commonman/Upload/English/FAQs/PDFs/Accountresidents16012025.pdf";
const RBI_LRS = "https://www.rbi.org.in/commonperson/english/scripts/FAQs.aspx?Id=1834";
const FINMA = "https://www.finma.ch/en/finma-public/authorised-institutions-individuals-and-products/";
const ESI = "https://www.esisuisse.ch/en";
const ESTV = "https://www.estv.admin.ch/en/india-en";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Sending Money from Switzerland to India"),
    description: tr("How to send money from Switzerland to India: compare fee and exchange-rate margin, bank vs online services, NRE vs NRO accounts, limits and tax points."),
    alternates: await seoAlternates("/living/sending-money-to-india"),
  };
}

const A = "text-yellow-400 hover:underline";

const STEPS = [
  { name: "Decide where the money goes", text: "Choose the Indian account: NRE if you want to be able to take the money back out of India later, or a family member's account for support." },
  { name: "Get quotes on the same day", text: "For the same CHF amount, note the fee and the INR amount that will arrive from your Swiss bank and 2 or 3 transfer services." },
  { name: "Compare the INR received", text: "Compare the final INR amount, not only the fee. The difference to the mid-market rate is the hidden exchange-rate margin." },
  { name: "Check the provider", text: "Use only providers that are authorised. Check Swiss providers on FINMA's list." },
  { name: "Send and keep records", text: "Keep the transfer confirmation. It helps your Indian bank classify the credit and helps with your tax returns." },
];

const PAGE_FAQS: Faq[] = [
  { q: "What is the cheapest way to send money to India?", a: "It changes daily. Compare the total INR received for the same CHF amount from your bank and a few transfer services on the day you send." },
  { q: "Should I send money to an NRE or NRO account?", a: "Money sent from abroad can go to an NRE account, which is fully repatriable and whose interest is tax-free in India. NRO accounts are for income earned in India, and only up to USD 1 million per financial year can be sent back abroad from them." },
  { q: "Does the LRS limit of USD 250,000 apply to me?", a: "No, not for sending money into India. The Liberalised Remittance Scheme is the limit for residents of India sending money out of India. It matters if your parents in India send money to you." },
  { q: "Is the interest on my Indian deposits taxed in Switzerland?", a: "If you are tax-resident in Switzerland, you declare worldwide income and assets, including Indian accounts. The India–Switzerland tax treaty decides how interest is shared between the two countries." },
  { q: "Is a transfer service as safe as a bank?", a: "Check that the provider is authorised on FINMA's list. Swiss bank deposits are protected up to CHF 100,000 per client and bank by esisuisse. For a payment service, check its own terms on how customer money is protected." },
  { q: "Why does the amount in India differ from what I expected?", a: "Fees, the exchange-rate margin and sometimes charges by intermediary or receiving banks for SWIFT transfers reduce the amount. Ask your bank which charges apply." },
];

export default async function SendingMoneyPage() {
  const tr = await getTr();
  const b = (c: React.ReactNode) => <strong style={{ color: "var(--text)" }}>{c}</strong>;
  return (
    <div>
      <HowToSchema name="How to send money from Switzerland to India" steps={STEPS} />
      <PageHeader
        title={tr("Sending Money to India")}
        subtitle={tr("How to compare costs, which Indian account to use and the rules that matter.")}
        badge={tr("Finance Guide")}
        gradient="from-yellow-500 to-amber-500"
        heroImage="/images/heroes/living-sending-money.webp"
        heroImageAlt={tr("Sending money from Switzerland to India")}
        breadcrumbs={[{ label: tr("Living in Switzerland"), href: tr.href("/living") }, { label: tr("Sending money to India") }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)" }}>
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("You can send money from Switzerland to India by bank (SWIFT) transfer or through an online transfer service. The real cost is the fee plus the exchange-rate margin, so compare the final amount in rupees on the day you send. If the money is your savings, an NRE account in India keeps it freely transferable back out of India.")}</p>

        <KeyFacts checked="2026-12-05" facts={[
          { text: "Money sent from abroad can be credited to an <b>NRE</b> account; NRE balances are repatriable and the interest is exempt from Indian income tax.", source: RBI_ACC },
          { text: "<b>NRO</b> accounts hold income earned in India; NRIs can send up to USD 1 million per financial year from them.", source: RBI_ACC },
          { text: "The LRS limit of USD 250,000 per financial year applies to residents of India sending money abroad, not to you sending money into India.", source: RBI_LRS },
          { text: "Check that a Swiss bank or payment provider is authorised on FINMA's list.", source: FINMA },
          { text: "Swiss bank deposits are protected up to CHF 100,000 per client and bank.", source: ESI },
        ]} />

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("How to compare the real cost")}</h2>
          <ol className="glass rounded-2xl p-6 space-y-2 list-decimal list-inside">
            {STEPS.map((s) => <li key={s.name}><strong style={{ color: "var(--text)" }}>{tr(s.name)}:</strong> {tr(s.text)}</li>)}
          </ol>
          <p className="mt-3">{rich(tr("<b>Total cost</b> = fee + (mid-market rate − rate you get) × amount. We do not publish exchange rates here because they change by the minute."), { b })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Options compared")}</h2>
          <table className="w-full text-sm">
            <thead><tr style={{ borderBottom: "2px solid var(--border)" }}>{["Option", "How it works", "What to check"].map((h) => <th key={h} className="text-left py-2 pr-3" style={{ color: "var(--text)" }}>{tr(h)}</th>)}</tr></thead>
            <tbody>
              {[
                ["Your Swiss bank (SWIFT)", "International transfer from your own account to any Indian bank account.", "Your bank's price list, the exchange rate it applies, and possible intermediary bank charges."],
                ["Online transfer service", "You pay in CHF, the service pays out INR in India.", "The fee, the rate shown before you confirm, and FINMA authorisation or licence in its home country."],
                ["Cash transfer service", "Cash or card payment, with bank credit or cash pickup in India.", "Usually higher costs; compare the INR received."],
              ].map(([o, h, c]) => <tr key={o} style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3 font-semibold" style={{ color: "var(--text)" }}>{tr(o)}</td><td className="py-2 pr-3">{tr(h)}</td><td className="py-2">{tr(c)}</td></tr>)}
            </tbody>
          </table>
          <p className="mt-3">{rich(tr("Examples of providers: <wise>Wise</wise> (invite link: fee-free first transfer), <wu>Western Union</wu>, or your own Swiss bank. Not a recommendation; compare on the day."), { wise: (c) => <a href="https://wise.com/invite/dic/sridharg7" target="_blank" rel="noopener noreferrer" className={A}>{c}</a>, wu: (c) => <a href="https://www.westernunion.com/ch/en/home.html" target="_blank" rel="noopener noreferrer" className={A}>{c}</a> })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Which Indian account?")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-2 list-disc list-inside">
            <li>{rich(tr("<b>NRE:</b> for savings sent from Switzerland. Freely transferable back abroad; interest tax-free in India."), { b })}</li>
            <li>{rich(tr("<b>NRO:</b> for rent, pension or other income earned in India. Interest is taxable in India."), { b })}</li>
            <li>{rich(tr("<b>A family member's resident account:</b> for supporting parents or relatives in India."), { b })}</li>
          </ul>
          <p className="mt-3">{rich(tr("Details on NRE, NRO and FCNR(B) accounts: <link>India matters for NRIs and OCIs</link>."), { link: (c) => <Link href={tr.href("/living/nri-india-matters")} className={A}>{c}</Link> })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Tax points")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-2 list-disc list-inside">
            <li>{tr("In your Swiss tax return, declare Indian bank balances as wealth and the interest as income.")}</li>
            <li>{rich(tr("The India–Switzerland tax treaty decides which country may tax interest and how double tax is avoided. See <link>Swiss taxes</link>."), { link: (c) => <Link href={tr.href("/living/taxes")} className={A}>{c}</Link> })}</li>
            <li>{tr("If you have taxable Indian income, such as NRO interest, you may need to file an Indian tax return.")}</li>
          </ul>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS.map((f) => ({ ...f, q: tr(f.q), a: tr(f.a) }))} />
      <RelatedGuides paths={["/living/banking", "/living/taxes", "/living/pension", "/living/parents-visiting"]} />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 text-sm">
        <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Sources")}</h2>
        <ul className="space-y-1">
          {[[RBI_ACC, "RBI — Accounts in India by non-residents (FAQ)"], [RBI_LRS, "RBI — Liberalised Remittance Scheme (FAQ)"], [FINMA, "FINMA — Authorised institutions"], [ESI, "esisuisse — Deposit protection"], [ESTV, "Swiss Federal Tax Administration — India"]].map(([u, l]) => (
            <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className={A}>{tr(l)} ↗</a></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
