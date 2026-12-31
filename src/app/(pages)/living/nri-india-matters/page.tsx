/*
 * Sources (checked 5 December 2026):
 * - RBI FAQ "Accounts in India by Non-residents" (as on 16 Jan 2025): NRI/PIO definitions (OCI counts as PIO), NRE/FCNR(B)/NRO table,
 *   currencies, FCNR deposits 1–5 years, NRE/FCNR interest exempt from income tax, NRO taxable, NRO repatriation up to USD 1 million per financial year:
 *   https://www.rbi.org.in/commonman/Upload/English/FAQs/PDFs/Accountresidents16012025.pdf
 * - RBI FAQ immovable property (NRI/OCI may buy property other than agricultural land/plantation/farm house; payment via banking channels / NRE/FCNR/NRO):
 *   https://www.rbi.org.in/commonman/english/scripts/FAQs.aspx?Id=1855
 * - Income Tax Department, Non-Resident Individual AY 2026-27 (Section 6 residence tests, ITR-2/ITR-3): https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-0
 * - Income Tax e-filing FAQ (due date 31 July 2026 for non-audit cases): https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/non%20resident%20-faq
 * - MHA OCI introduction (lifelong multiple-entry visa, no police registration, no voting, no agricultural land): https://www.mha.gov.in/files/documents/OCIIntroduction_23072021.pdf
 * - Embassy of India Bern, OCI instructions and e-OCI launch: https://www.indembassybern.gov.in/content/General-Instructions-for-New-OCI-Registration.pdf ,
 *   https://www.indembassybern.gov.in/page/launch-of-electronic-overseas-citizen-of-india-e-oci-cards/
 * - ECI Form 6A guidelines (overseas electors, vote in person with original passport, no EPIC): https://voters.eci.gov.in/guidelines/Form-6a_en.pdf
 * - India–Switzerland DTA Art. 6 and 23 (rent from Indian property): https://res.cloudinary.com/adminch/image/private/s--w3vQjBbj--/v1719844893/Bundespublikationen/0-672-942-31d.pdf
 * - ESTV India country page (DTA): https://www.estv.admin.ch/en/india-en
 * New rules from 1 January 2027 (checked 31 December 2026):
 * - RBI Commercial Banks Responsible Business Conduct Third Amendment Directions, 2026, paras 76C-76T (alerts, five-day reporting): https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13543&Mode=0
 * - DoT/PIB 12 Dec 2026, SIM binding from 1.1.2027: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348812&reg=48&lang=1 ; roaming with the SIM in the handset: PIB 1 Dec 2025, PRID=2197146
 * - Income Tax Department ITR-1 FAQ 20-21 (revised return until 31 March, fee u/s 234I): https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/ITR1-FAQ
 * - Central Motor Vehicles (Eighteenth Amendment) Rules, 2026 (SCC Times summary); TRAI press release 167/2026 and Deccan Chronicle (rebates)
 */
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import { rich } from "@/lib/i18n/rich";

const RBI_ACC = "https://www.rbi.org.in/commonman/Upload/English/FAQs/PDFs/Accountresidents16012025.pdf";
const RBI_PROP = "https://www.rbi.org.in/commonman/english/scripts/FAQs.aspx?Id=1855";
const ITD_NRI = "https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-0";
const ITD_FAQ = "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/non%20resident%20-faq";
const MHA_OCI = "https://www.mha.gov.in/files/documents/OCIIntroduction_23072021.pdf";
const OCI_BERN = "https://www.indembassybern.gov.in/content/General-Instructions-for-New-OCI-Registration.pdf";
const EOCI = "https://www.indembassybern.gov.in/page/launch-of-electronic-overseas-citizen-of-india-e-oci-cards/";
const ECI = "https://voters.eci.gov.in/guidelines/Form-6a_en.pdf";
const RBI_ALERTS = "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13543&Mode=0";
const SIM_2026 = "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2348812&reg=48&lang=1";
const SIM_ROAMING = "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2197146&reg=3&lang=1";
const ITD_REVISED = "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/ITR1-FAQ";
const CAR_RULES = "https://www.scconline.com/blog/post/2026/12/29/central-motor-vehicles-amendment-rules-2026/";
const OUTAGES = "https://www.deccanchronicle.com/nation/trai-mandates-telecom-companies-to-offer-rebates-compensate-subscribers-for-network-outages-2009774";
const ESTV = "https://www.estv.admin.ch/en/india-en";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("NRI & OCI: India Matters from Switzerland"),
    description: tr("For Indians in Switzerland: OCI card, NRE, NRO and FCNR accounts, filing an Indian tax return as an NRI, buying property in India and voting from abroad."),
    alternates: await seoAlternates("/living/nri-india-matters"),
  };
}

const A = "text-orange-400 hover:underline";

const RULES_2027: { icon: string; title: string; text: string; todo: string; sources: string[] }[] = [
  { icon: "💬", title: "WhatsApp on an Indian number", text: "Messaging apps may open new accounts only if the SIM of that number is in the phone. Existing accounts are checked step by step: you may first see prompts, then limits, and in the end be logged out. You can log in again once the SIM is verified.", todo: "<b>What to do:</b> keep your Indian SIM active and in the phone you use for WhatsApp, for example a dual-SIM phone. Roaming with the SIM in the phone is allowed. The government's notice has no separate rule for Indians living abroad.", sources: [SIM_2026, SIM_ROAMING] },
  { icon: "🧾", title: "Correcting your Indian tax return", text: "You can revise your return for AY 2026-27 until 31 March 2027. From 1 January 2027 this costs ₹1,000 if your total income is up to ₹5 lakh, otherwise ₹5,000. A late first return was possible only until 31 December 2026.", todo: "<b>What to do:</b> compare your return with your Indian bank statements now, and declare the same income in your Swiss tax return.", sources: [ITD_REVISED] },
  { icon: "🏦", title: "Bank alerts and fraud", text: "Banks must send an SMS only for electronic payments above ₹500; for smaller ones each bank decides. Email alerts are required for every electronic payment if the bank has your email address. If neither you nor the bank caused the fraud, you owe nothing if you report it within five calendar days.", todo: "<b>What to do:</b> give your Indian bank your current email address and mobile number, and report any fraud to the bank at once.", sources: [RBI_ALERTS] },
];

const PAGE_FAQS: Faq[] = [
  { q: "Will WhatsApp on my Indian number stop working in Switzerland in 2027?", a: "Not at once. From 1 January 2027 the app checks whether the SIM of your Indian number is in the phone. You may first see prompts and limits, and an account that is never verified can be logged out. Keep the Indian SIM active and in that phone." },
  { q: "Can I still correct my Indian tax return for AY 2026-27?", a: "Yes, until 31 March 2027. A revised return filed from 1 January 2027 costs ₹1,000 if your total income is up to ₹5 lakh, otherwise ₹5,000." },
  { q: "Will I still get SMS alerts from my Indian bank in 2027?", a: "For electronic payments above ₹500, yes. For smaller payments each bank decides. Email alerts are required for every electronic payment if the bank has your email address, so keep it up to date." },
  { q: "Am I an NRI for Indian income tax?", a: "Residence is decided each year under section 6 of the Income Tax Act. You are resident if you spend 182 days or more in India in the year, or 60 days in the year and 365 days in the four years before; Indian citizens visiting India get 182 days instead of 60 in the second test, with a 120-day rule if Indian income is above ₹15 lakh." },
  { q: "Do I have to file an Indian tax return if I live in Switzerland?", a: "If you have taxable income in India, such as rent, NRO interest or capital gains, check whether you must file. Non-residents normally use ITR-2, or ITR-3 if they have business income." },
  { q: "When is the Indian tax return due?", a: "For the assessment year 2026-27, the e-filing portal gives 31 July 2026 for non-audit cases. Check the e-filing calendar every year." },
  { q: "Should I convert my Indian savings account when I move to Switzerland?", a: "Yes. Under RBI rules a person resident outside India uses NRE, NRO or FCNR(B) accounts. Tell your Indian bank about your change of residence so it can redesignate your account." },
  { q: "Is interest on NRE deposits taxable in India?", a: "RBI's FAQ says interest on NRE and FCNR(B) accounts is exempt from Indian income tax, while NRO interest is taxable. You must still declare worldwide income and assets in your Swiss tax return." },
  { q: "Can I send money from my NRO account to Switzerland?", a: "NRO balances are not freely repatriable, except current income. NRIs and PIOs can remit up to USD 1 million per financial year from NRO balances under FEMA rules." },
  { q: "Can I buy a flat in India as an NRI or OCI?", a: "Yes, any immovable property except agricultural land, plantation property and farm houses. Payment must come through normal banking channels or from NRE, FCNR(B) or NRO accounts." },
  { q: "Can I vote in Indian elections from Switzerland?", a: "Indian citizens abroad can register as overseas electors with Form 6A, but must vote in person at their polling station with their original Indian passport. OCI cardholders cannot vote." },
  { q: "Do I still need a physical OCI booklet?", a: "The Embassy of India in Bern announced electronic OCI (e-OCI) cards for new applicants and existing holders. Check the Embassy page for current travel rules before you fly." },
];

export default async function NriIndiaMattersPage() {
  const tr = await getTr();
  const b = (c: React.ReactNode) => <strong style={{ color: "var(--text)" }}>{c}</strong>;
  return (
    <div>
      <PageHeader width="4xl"
        title={tr("India Matters for NRIs and OCIs")}
        subtitle={tr("Bank accounts, Indian tax, property, OCI and voting when you live in Switzerland.")}
        badge={tr("Money & Legal")}
        gradient="from-orange-500 to-amber-600"
        heroImage="/images/heroes/living-nri-india-matters.webp"
        heroImageAlt={tr("Managing Indian finances from Switzerland")}
        breadcrumbs={[{ label: tr("Living in Switzerland"), href: tr.href("/living") }, { label: tr("NRI and OCI matters") }]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)" }}>
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("Once you live in Switzerland, India treats you as a person resident outside India. Your Indian bank accounts should become NRE, NRO or FCNR(B) accounts, your Indian tax residence is decided by the days you spend in India, and you may still need to file an Indian return for Indian income. If you become Swiss, the OCI card keeps lifelong visa-free access to India.")}</p>

        <section id="india-2027" style={{ scrollMarginTop: 110 }}>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("What changes in India in 2027")}</h2>
          <p className="mb-4">{tr("New rules apply in India from 1 January 2027. Three of them matter if you live in Switzerland: WhatsApp on an Indian number, corrections to your Indian tax return, and bank alerts.")}</p>
          <div className="space-y-4">
            {RULES_2027.map((r) => (
              <div key={r.title} className="glass rounded-2xl p-5 sm:p-6">
                <h3 className="text-base font-bold mb-2" style={{ color: "var(--text)" }}><span aria-hidden>{r.icon}</span> {tr(r.title)}</h3>
                <p>{tr(r.text)}</p>
                <p className="mt-2">{rich(tr(r.todo), { b })}</p>
                <p className="text-xs mt-2 flex gap-3">{r.sources.map((u, i) => <a key={u} href={u} target="_blank" rel="noopener noreferrer" className={A}>{new URL(u).hostname.replace(/^www\./, "")}{r.sources.length > 1 && ` (${i + 1})`}</a>)}</p>
              </div>
            ))}
            <div className="glass rounded-2xl p-5 sm:p-6">
              <h3 className="text-base font-bold mb-2" style={{ color: "var(--text)" }}><span aria-hidden>🏡</span> {tr("For your family in India")}</h3>
              <ul className="space-y-2 list-disc list-inside">
                <li>{rich(tr("<b>Selling a vehicle to a dealer:</b> the owner reports the handover online with Form 29C and can take the vehicle back within ten days. If the dealer has not transferred it within six months, it becomes the dealer's. <link>Summary of the rules</link>"), { b, link: (c) => <a href={CAR_RULES} target="_blank" rel="noopener noreferrer" className={A}>{c}</a> })}</li>
                <li>{rich(tr("<b>Phone and internet outages:</b> according to news reports, customers get a rebate or extra validity if a major outage lasts more than 24 hours. <link>Report</link>"), { b, link: (c) => <a href={OUTAGES} target="_blank" rel="noopener noreferrer" className={A}>{c}</a> })}</li>
              </ul>
            </div>
          </div>
        </section>

        <KeyFacts checked="2026-12-05" facts={[
          { text: "An NRI is an Indian citizen resident outside India; an OCI cardholder living abroad counts as a PIO under RBI rules.", source: RBI_ACC },
          { text: "<b>NRE</b> and <b>FCNR(B)</b> accounts are repatriable and their interest is exempt from Indian income tax; <b>NRO</b> interest is taxable.", source: RBI_ACC },
          { text: "From NRO balances you can remit up to <b>USD 1 million</b> per financial year (April–March).", source: RBI_ACC },
          { text: "You are Indian tax-resident if you spend 182 days or more in India in the year (other tests apply).", source: ITD_NRI },
          { text: "Non-residents file ITR-2 (or ITR-3 with business income); for AY 2026-27 the non-audit due date was 31 July 2026.", source: ITD_FAQ },
          { text: "NRIs and OCIs may buy any property in India except agricultural land, plantation property and farm houses.", source: RBI_PROP },
          { text: "OCI is a lifelong multiple-entry visa; OCI cardholders cannot vote in India.", source: MHA_OCI },
        ]} />

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Indian bank accounts compared")}</h2>
          <table className="w-full text-sm">
            <thead><tr style={{ borderBottom: "2px solid var(--border)" }}>{["", "NRE", "FCNR(B)", "NRO"].map((h) => <th key={h} className="text-left py-2 pr-3" style={{ color: "var(--text)" }}>{h}</th>)}</tr></thead>
            <tbody>
              {[
                ["Currency", "Indian rupees", "Freely convertible foreign currency", "Indian rupees"],
                ["Account types", "Savings, current, recurring, fixed deposit", "Term deposit only (1 to 5 years)", "Savings, current, recurring, fixed deposit"],
                ["Money from", "Money sent from abroad", "Money sent from abroad", "Income in India (rent, pension, dividends) and money from abroad"],
                ["Send back abroad", "Freely", "Freely", "Current income; otherwise up to USD 1 million per financial year"],
                ["Interest taxed in India", "No", "No", "Yes"],
              ].map(([k, ...v]) => (
                <tr key={k} style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3 font-semibold" style={{ color: "var(--text)" }}>{tr(k)}</td>{v.map((x, i) => <td key={i} className="py-2 pr-3">{tr(x)}</td>)}</tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs mt-2">{rich(tr("Source: <link>RBI FAQ, accounts in India by non-residents</link>. Interest can still be taxable in Switzerland, where you declare worldwide income and assets."), { link: (c) => <a href={RBI_ACC} target="_blank" rel="noopener noreferrer" className={A}>{c}</a> })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Indian income tax as an NRI")}</h2>
          <ol className="glass rounded-2xl p-6 space-y-2 list-decimal list-inside">
            <li>{tr("Work out your residential status for the Indian tax year (1 April to 31 March) from your days in India.")}</li>
            <li>{tr("List your Indian income: rent, NRO interest, capital gains on shares, mutual funds or property.")}</li>
            <li>{rich(tr("File ITR-2 (or ITR-3) at <link>incometax.gov.in</link> before the due date and e-verify it."), { link: (c) => <a href="https://www.incometax.gov.in/iec/foportal/" target="_blank" rel="noopener noreferrer" className={A}>{c}</a> })}</li>
            <li>{rich(tr("Declare the same income and Indian assets in your Swiss tax return. The India–Switzerland tax treaty decides which country taxes what: see <link>Swiss taxes</link>."), { link: (c) => <Link href={tr.href("/living/taxes")} className={A}>{c}</Link> })}</li>
          </ol>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Property in India")}</h2>
          <div className="glass rounded-2xl p-6 space-y-2">
            <p>{rich(tr("NRIs and OCIs can buy flats, houses and commercial property, and can inherit property. They <b>cannot buy agricultural land, plantation property or farm houses</b>."), { b })}</p>
            <p>{tr("Pay through normal banking channels: money sent from abroad, or from your NRE, FCNR(B) or NRO account. Cash, traveller's cheques and foreign currency notes are not allowed.")}</p>
            <p>{tr("Rent from Indian property is credited to an NRO account and is taxable in India. Under the India–Switzerland tax treaty (Art. 6 and 23), Switzerland exempts this rent but may use it to set your tax rate, so declare it.")}</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("OCI card")}</h2>
          <div className="glass rounded-2xl p-6 space-y-2">
            <p>{tr("OCI is for foreign citizens of Indian origin, for example after you become Swiss. It gives a multiple-entry, lifelong visa for India, no police registration for any length of stay, and parity with NRIs in most economic and educational matters.")}</p>
            <p>{rich(tr("In Switzerland you apply at <link>ociservices.gov.in</link> and submit documents to VFS Global, Weststrasse 2, 3005 Bern. The card normally takes 8 to 10 weeks. Step by step: <link2>Swiss citizenship guide</link2>."), { link: (c) => <a href="https://ociservices.gov.in" target="_blank" rel="noopener noreferrer" className={A}>{c}</a>, link2: (c) => <Link href={tr.href("/living/swiss-citizenship")} className={A}>{c}</Link> })}</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Voting from abroad")}</h2>
          <p className="glass rounded-2xl p-6">{tr("Indian citizens living abroad can register as overseas electors using Form 6A on the Election Commission's voter portal. There is no postal or online vote: you vote in person at the polling station of your home constituency, showing your original Indian passport. If you hold a voter ID card (EPIC), you surrender it when you apply.")}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Checklist when you move to Switzerland")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-1 list-disc list-inside">
            {["Tell your Indian bank you are now resident abroad and convert savings accounts to NRO", "Open an NRE account if you want to send savings to India and take them back later", "Update your residential status and address with brokers, mutual funds and insurers", "Note the days you spend in India each tax year", "Keep Indian bank and property statements for your Swiss tax return"].map((x) => <li key={x}>{tr(x)}</li>)}
          </ul>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS.map((f) => ({ ...f, q: tr(f.q), a: tr(f.a) }))} />
      <RelatedGuides paths={["/living/taxes", "/living/banking", "/living/legal", "/living/indian-passport-renewal-switzerland", "/living/pension"]} />

    </div>
  );
}
