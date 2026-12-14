import GuideVideo from "@/components/guide/GuideVideo";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
// Sources (checked 24 Nov 2026):
//  VFS Global, India in Switzerland, passport services: https://www.vfsglobal.com/one-pager/india/switzerland/passport-services/index.html
//  Consulate General of India Geneva (Permanent Mission of India): https://pmindiaun.gov.in/pages/NTE,
//  Global Passport Seva portal: https://mportal.passportindia.gov.in/gpsp/
// Added 5 Dec 2026:
//  Embassy consular jurisdiction (whole of Switzerland; French-speaking areas may use CGI Geneva): https://www.indembassybern.gov.in/page/consular-jurisdiction/
//  Embassy contact (Kirchenfeldstrasse 28, 3005 Bern; after-hours emergency +41 76 699 6224): https://www.indembassybern.gov.in/page/contact-us/
//  Lost passport notice (police report, affidavit, emergency certificate or re-issue): https://www.indembassybern.gov.in/page/notice-for-indian-national-who-have-lost-their-passport/
//  VFS passport page: Emergency Certificate CHF 32; birth registration mandatory on indiancitizenshiponline.nic.in for a child's first passport (same VFS URL as above)
//  VFS OCI page (re-issue mandatory with each new passport up to age 20; update online within 3 months for 21-50): https://www.vfsglobal.com/one-pager/india/switzerland/oci-services/index.html
const JUR = "https://www.indembassybern.gov.in/page/consular-jurisdiction/";
const LOST = "https://www.indembassybern.gov.in/page/notice-for-indian-national-who-have-lost-their-passport/";
const VFS = "https://www.vfsglobal.com/one-pager/india/switzerland/passport-services/index.html";
const GENEVA = "https://pmindiaun.gov.in/pages/NTE,";
const GPSP = "https://mportal.passportindia.gov.in/gpsp/";
const CHECKED = "24 November 2026";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Indian Passport Renewal in Switzerland 2026"),
    description: tr("Renew an Indian passport in Switzerland: Passport Seva form, documents, fees from CHF 118 for adults, 5–7 weeks processing, and VFS Bern or Geneva."),
    keywords: ["indian passport renewal switzerland", "indian passport renewal bern", "indian passport renewal geneva", "vfs indian passport switzerland", "renew indian passport zurich"],
    alternates: await seoAlternates("/living/indian-passport-renewal-switzerland"),
  };
}

const FEES: [string, number, number][] = [
  ["Adult re-issue, 36 pages, 10-year validity (also ages 15–18)", 98, 118],
  ["Adult re-issue, 60 pages (jumbo)", 137, 157],
  ["Lost or damaged passport, 36 pages", 196, 216],
  ["Lost or damaged passport, 60 pages", 235, 255],
  ["Minor (under 18) re-issue, 36 pages, 5-year validity", 71, 91],
  ["Minor, fresh passport, 5-year validity", 64, 84],
  ["Minor, lost or damaged passport", 169, 189],
];

const FAQ: [string, string][] = [
  ["Where do I renew my Indian passport in Switzerland?", "The Embassy of India in Bern covers the whole of Switzerland and takes passport applications through VFS Global in Bern. Residents of the French-speaking areas (such as Geneva, Vaud, Valais and Neuchâtel) can apply instead at the Consulate General of India in Geneva (Chambésy)."],
  ["How much does Indian passport renewal cost in Switzerland?", "For an adult 36-page passport with 10-year validity, the total published by VFS Global is CHF 118: CHF 98 mission fee, CHF 2 consular surcharge and CHF 18 VFS service fee. A 60-page passport costs CHF 157. Fees are non-refundable."],
  ["How long does it take?", "VFS Global states 5 to 7 weeks from receipt of all documents, and at least one month; the embassy decides and timelines are not guaranteed."],
  ["When can I renew?", "You can apply for re-issue up to one year before your passport expires."],
  ["Is Tatkal available in Switzerland?", "No. Tatkal passport service is not offered in Switzerland."],
  ["I lost my passport in Switzerland. What do I do?", "Report the loss to the Swiss police and get a written report. Then either apply for a new passport (re-issue for lost passport, CHF 216 for 36 pages via VFS) or, if you only need to fly home, an Emergency Certificate (CHF 32 via VFS) valid for a one-way trip to India."],
  ["Do I need to renew my OCI card for my child's new passport?", "Yes, up to age 20 the OCI card must be re-issued every time a new passport is issued. Between 21 and 50 you only update the new passport details online on the OCI portal within three months."],
  ["Do I need an Indian address?", "Yes. An Indian address with proof is required for police verification; an address in a parent's or spouse's name is accepted."],
];

const card = "glass rounded-2xl p-6";
const h2 = "text-2xl font-bold mb-4";

export default async function PassportRenewalPage() {
  const tr = await getTr();
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  const howLd = {
    "@context": "https://schema.org", "@type": "HowTo", name: "Renew an Indian passport in Switzerland",
    totalTime: "P7W", estimatedCost: { "@type": "MonetaryAmount", currency: "CHF", value: 118 },
    step: [
      "Fill in the re-issue application online on the Global Passport Seva portal.",
      "Print and sign the completed application form.",
      "Collect the documents: current passport and copies, photos, Swiss residence permit copy, address proof, declaration form.",
      "Pay the fee and submit everything to VFS Global (Bern) or the Consulate General in Geneva.",
      "Track your application status on the passport portal.",
    ].map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })),
  };
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howLd) }} />
      <PageHeader width="4xl"
        title={tr("Indian Passport Renewal in Switzerland")}
        subtitle={tr("Steps, documents, fees in CHF and processing times for renewing (re-issuing) an Indian passport while living in Switzerland.")}
        badge={tr("Living guide")}
        heroImage="/images/heroes/living-passport-renewal.webp"
        heroImageAlt={tr("Bern old town, home of the Embassy of India in Switzerland")}
        breadcrumbs={[{ label: tr("Living"), href: tr.href("/living") }, { label: tr("Indian passport renewal") }]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.75 }}>
        <div className={card}>
          <p className="font-semibold" style={{ color: "var(--text)" }}>{tr("In short")}</p>
          <ul className="mt-2 space-y-1">
            <li>{rich(tr("• Apply online on the <link>Global Passport Seva portal</link>, then submit the signed form and documents."), { link: (chunk) => <a href={GPSP} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>{chunk}</a> })}</li>
            <li>{rich(tr("• Adult 36-page renewal: <b>CHF 118</b> in total. Processing: <b>5–7 weeks</b>."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{rich(tr("• Submit to <b>VFS Global in Bern</b> (Embassy of India) or the <b>Consulate General of India in Geneva</b>, depending on where you live."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{tr("• Tatkal is not available in Switzerland. You can renew up to a year before expiry.")}</li>
          </ul>
          <p className="text-xs mt-3" style={{ color: "var(--text-3)" }}>{tr("Information checked {CHECKED} against the official VFS Global and Consulate General of India Geneva pages. Fees and rules change: always confirm on the official pages linked below before applying.", { CHECKED })}</p>
        </div>

        <KeyFacts checked="2026-12-05" facts={[
          { text: "Adult re-issue, 36 pages, 10 years: <b>CHF 118</b> in total (60 pages: CHF 157).", source: VFS },
          { text: "Processing takes about <b>5 to 7 weeks</b> from receipt of all documents. There is no Tatkal service in Switzerland.", source: VFS },
          { text: "The Embassy of India in Bern has consular jurisdiction over the whole of Switzerland; French-speaking areas can use the Consulate General in Geneva.", source: JUR },
          { text: "Lost or damaged passport, 36 pages: CHF 216. One-way Emergency Certificate: CHF 32.", source: VFS },
          { text: "A child born in Switzerland needs birth registration on indiancitizenshiponline.nic.in before the first passport.", source: VFS },
          { text: "Embassy after-hours emergency number: +41 76 699 6224.", source: "https://www.indembassybern.gov.in/page/contact-us/" },
        ]} />
          <div className="mt-6"><GuideVideo slug="indian-passport-renewal" /></div>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Who handles Indian passport renewal in Switzerland?")}</h2>
          <p>{rich(tr("<b>Embassy of India, Bern:</b> passport applications are processed through <link>VFS Global (India Visa Application Centre)</link>. The embassy decides on each application; VFS collects documents and fees."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <a href={VFS} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>{chunk}</a> })}</p>
          <p className="mt-3">{rich(tr("<b>Consulate General of India, Geneva:</b> handles passport services for its jurisdictional area. Address: Appia 21, 1292 Chambésy. Phone +41 22 717 0600 (general) or +41 22 717 0672 (visa and consular). Open 9:00–17:30, closed weekends and public holidays. <link>Official page</link>."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <a href={GENEVA} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>{chunk}</a> })}</p>
          <p className="mt-3">{rich(tr("<b>Which office?</b> The Embassy in Bern has <link>consular jurisdiction over the whole of Switzerland</link>. For practical reasons, residents of the French-speaking areas (for example Geneva, Vaud, Valais, Neuchâtel, Lausanne, Nyon and Montreux) can go to the Consulate General in Geneva. Everyone else applies through VFS Global in Bern (Weststrasse 2, 3005 Bern)."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <a href={JUR} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>{chunk}</a> })}</p>
          <p className="mt-3">{rich(tr("For OCI, visas, police clearance certificates and document attestation, see our <link>Embassy and consulate services guide</link>."), { link: (chunk) => <Link href={tr.href("/living/embassy-consulate-services")} style={{ color: "var(--in)" }}>{chunk}</Link> })}</p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Step by step (Bern / VFS Global)")}</h2>
          <ol className="space-y-2 list-decimal pl-5">
            <li>{rich(tr("Fill in the re-issue form online on the <link>Global Passport Seva portal</link>."), { link: (chunk) => <a href={GPSP} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>{chunk}</a> })}</li>
            <li>{tr("Print the completed form and sign it. Incomplete applications are not accepted.")}</li>
            <li>{tr("Gather the documents listed below.")}</li>
            <li>{tr("Pay the fee (card except American Express, cash, or bank transfer to VF Services (UK) Limited) and submit the form, documents and proof of payment to VFS Global.")}</li>
            <li>{tr("Track your application on the passport portal.")}</li>
          </ol>
          <p className="mt-3">{rich(tr("<b>Geneva:</b> apply on the mission portal (Europe → Switzerland → Geneva), then submit the printed form in person with the original documents. The applicant must be present."), { b: (chunk) => <strong>{chunk}</strong> })}</p>
          <p className="mt-3 text-xs" style={{ color: "var(--text-3)" }}>{rich(tr("Appointment booking, postal submission and how the new passport is returned: check the current instructions on the <link>VFS Global page</link>."), { link: (chunk) => <a href={VFS} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>{chunk}</a> })}</p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Documents for an adult renewal")}</h2>
          <ul className="space-y-1">
            {["Signed printout of the online application form",
              "2 passport photos (630×810 px, under 250 KB, plain background, face about 85% of the frame)",
              "Your original current passport, plus colour copies of the front and last pages",
              "Copy of your Swiss residence permit",
              "Swiss address proof: residence certificate (Meldebescheinigung / attestation de domicile) or a utility bill",
              "Declaration form (required for all applicants)",
              "Indian address with proof, for police verification (an address in a parent's or spouse's name is accepted)",
              "Proof of payment"].map(d => <li key={d}>• {tr(d)}</li>)}
          </ul>
          <p className="mt-3"><strong>{tr("Minors:")}</strong>{" "}{tr("Annexure D (parental consent), parents' consent or a statutory declaration, and self-attested copies of both parents' passports and residence permits.")}</p>
          <p className="mt-2">{rich(tr("<b>Change of name or address:</b> add a signed covering letter with supporting documents."), { b: (chunk) => <strong>{chunk}</strong> })}</p>
          <p className="mt-2">{rich(tr("<b>Geneva</b> additionally asks for one extra photo, copies of your residence card or CDL, and copies of the front and back of the old passport."), { b: (chunk) => <strong>{chunk}</strong> })}</p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Fees (CHF)")}</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-sm" style={{ borderCollapse: "collapse", fontVariantNumeric: "tabular-nums" }}>
              <thead><tr style={{ borderBottom: "1px solid var(--border-2)", color: "var(--text)" }}>
                <th className="text-left py-2 pr-4">{tr("Service")}</th><th className="text-right py-2 px-2">{tr("Mission fee")}</th><th className="text-right py-2 pl-2">{tr("Total*")}</th></tr></thead>
              <tbody>{FEES.map(([s, m, t]) => (
                <tr key={s} style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-4">{tr(s)}</td><td className="text-right px-2">{m}</td><td className="text-right pl-2 font-semibold" style={{ color: "var(--text)" }}>{t}</td></tr>
              ))}</tbody>
            </table>
          </div>
          <p className="text-xs mt-2" style={{ color: "var(--text-3)" }}>{rich(tr("*Total = mission fee + CHF 2 consular surcharge + CHF 18 VFS service fee, as published by <link>VFS Global</link>. Fees are non-refundable. Courier or return-postage charges may apply. Geneva consulate fees may differ."), { link: (chunk) => <a href={VFS} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>{chunk}</a> })}</p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Processing time")}</h2>
          <p>{rich(tr("VFS Global states <b>5 to 7 weeks</b> from receipt of all documents (at least one month). Timelines are decided by the embassy and are not guaranteed, so apply well before you travel. There is no Tatkal (express) service in Switzerland."), { b: (chunk) => <strong>{chunk}</strong> })}</p>
        </section>

        <section>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Lost or stolen passport")}</h2>
          <ol className="space-y-2 list-decimal pl-5">
            <li>{tr("Report the loss to the Swiss police and ask for a written report that names the lost Indian passport and its details.")}</li>
            <li>{tr("Decide what you need: a new passport (re-issue for a lost passport) or, if you only need to travel to India, a one-way Emergency Certificate.")}</li>
            <li>{tr("Apply online on the passport portal, sign an affidavit before the consular officer, and bring photos, the police report, a copy of the lost passport if you have one, and your flight booking for an Emergency Certificate.")}</li>
          </ol>
          <p className="mt-3 text-xs" style={{ color: "var(--text-3)" }}>{rich(tr("Source: <link>Embassy of India notice on lost passports</link>. Current fees are on the VFS Global page (Emergency Certificate CHF 32). Out of office hours, the Embassy emergency number is +41 76 699 6224."), { link: (chunk) => <a href={LOST} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>{chunk}</a> })}</p>
        </section>

        <section data-seo-open>
          <h2 className={h2} style={{ color: "var(--text)" }}>{tr("Frequently asked questions")}</h2>
          <div className="space-y-4">
            {FAQ.map(([q, a]) => <div key={q}><h3 className="font-semibold" style={{ color: "var(--text)" }}>{tr(q)}</h3><p className="mt-1">{tr(a)}</p></div>)}
          </div>
        </section>


      </div>
      <RelatedGuides paths={["/living/embassy-consulate-services", "/living/nri-india-matters", "/living/permits", "/living/emergencies-helplines", "/living/having-a-baby"]} />
    </div>
  );
}
