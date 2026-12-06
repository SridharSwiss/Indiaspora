/*
 * Sources (checked 5 December 2026):
 * - Embassy of India Berne, consular jurisdiction (whole of Switzerland; residents of French-speaking areas such as Neuchâtel,
 *   Lausanne, Nyon, Valais, Vaud, Montreux and Geneva may use CGI Geneva): https://www.indembassybern.gov.in/page/consular-jurisdiction/
 * - Embassy contact (Kirchenfeldstrasse 28, 3005 Berne; +41 31 350 11 30; after-hours emergency +41 76 699 6224; e-mails):
 *   https://www.indembassybern.gov.in/page/contact-us/
 * - Embassy home page (consular services outsourced to VFS Global since 1 July 2025; VFS Weststrasse 2, 3005 Bern; +41 31 381 58 04;
 *   info.inch@vfshelpline.com; fees paid to VFS): https://www.indembassybern.gov.in/
 * - Miscellaneous consular services PDF (PCC, attestations, NRI certificate, life certificate, fees: service fee + CHF 2 ICWF + CHF 18 VFS):
 *   https://www.indembassybern.gov.in/content/MISC-Services-Info_1.pdf
 * - Normal visa page (IVAC Weststrasse 2, hours 08:30-14:00; French-speaking areas apply at CGI Geneva; VFS fee CHF 9.01):
 *   https://www.indembassybern.gov.in/page/normal-visa/
 * - Lost passport notice: https://www.indembassybern.gov.in/page/notice-for-indian-national-who-have-lost-their-passport/
 * - VFS passport page (fees, Emergency Certificate CHF 32, birth registration on indiancitizenshiponline.nic.in, 5-7 weeks, no Tatkal):
 *   https://www.vfsglobal.com/one-pager/india/switzerland/passport-services/index.html
 * - VFS OCI page (new OCI CHF 263, lost/damaged CHF 109, min. 3 months, biometrics 12-70 in person, re-issue rules):
 *   https://www.vfsglobal.com/one-pager/india/switzerland/oci-services/index.html
 * - CGI Geneva (Permanent Mission of India), consular page (Appia 21, 1292 Chambésy; +41 22 717 0600 / 0672; 09:00-17:30):
 *   https://pmindiaun.gov.in/pages/NTE,
 * - CGI Geneva visa page (visa services only for residents of the cantons of Geneva, Vaud, Valais and Neuchâtel): https://pmindiaun.gov.in/pages/NTA
 * - e-Visa (Switzerland eligible; apply at least 4 days before arrival): https://indianvisaonline.gov.in/evisa/tvoa.html
 */
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import { rich } from "@/lib/i18n/rich";

const S = {
  jur: "https://www.indembassybern.gov.in/page/consular-jurisdiction/",
  contact: "https://www.indembassybern.gov.in/page/contact-us/",
  home: "https://www.indembassybern.gov.in/",
  misc: "https://www.indembassybern.gov.in/content/MISC-Services-Info_1.pdf",
  visa: "https://www.indembassybern.gov.in/page/normal-visa/",
  lost: "https://www.indembassybern.gov.in/page/notice-for-indian-national-who-have-lost-their-passport/",
  vfsPass: "https://www.vfsglobal.com/one-pager/india/switzerland/passport-services/index.html",
  vfsOci: "https://www.vfsglobal.com/one-pager/india/switzerland/oci-services/index.html",
  cgi: "https://pmindiaun.gov.in/pages/NTE,",
  cgiVisa: "https://pmindiaun.gov.in/pages/NTA",
  evisa: "https://indianvisaonline.gov.in/evisa/tvoa.html",
  pccPortal: "https://mportal.passportindia.gov.in/mission/",
  oci: "https://ociservices.gov.in/",
  birth: "https://indiancitizenshiponline.nic.in/",
};

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Indian Embassy Bern & Consulate Geneva"),
    description: tr("Embassy of India Bern and Consulate General Geneva: who covers your canton, VFS Bern, passport, OCI, visa, PCC, attestation and fees in CHF."),
    alternates: await seoAlternates("/living/embassy-consulate-services"),
  };
}

const A = "hover:underline";

// [service, service fee CHF, total incl. CHF 2 ICWF + CHF 18 VFS] from the Embassy PDF
const MISC_FEES: [string, string, string][] = [
  ["Police Clearance Certificate (PCC)", "32", "52"],
  ["Attestation of power of attorney", "18", "38"],
  ["Attestation of affidavit / sworn affidavit", "9", "29"],
  ["Attestation of copy of Indian passport or OCI card", "9", "29"],
  ["NRI certificate", "32", "52"],
  ["Date of birth certificate based on Indian passport", "32", "52"],
  ["Attestation of documents issued by Swiss authorities", "18", "38"],
  ["Attestation of commercial documents", "44", "64"],
  ["Attestation of salary certificate", "18", "38"],
  ["Life certificate for pensioners", "0", "0"],
];

const SERVICES: { name: string; how: string; url: string }[] = [
  { name: "Passport renewal (re-issue)", how: "Apply online on the Global Passport Seva portal, then submit at VFS Bern. Adult 36 pages: CHF 118 in total. About 5 to 7 weeks.", url: S.vfsPass },
  { name: "Lost passport / Emergency Certificate", how: "Police report, online application and affidavit. A one-way Emergency Certificate to India costs CHF 32 at VFS.", url: S.lost },
  { name: "Birth registration of a child born in Switzerland", how: "Register the birth online on indiancitizenshiponline.nic.in and apply for the child's first passport at the same time.", url: S.vfsPass },
  { name: "OCI card (new or re-issue)", how: "Apply on ociservices.gov.in (station: Bern), then submit at VFS Bern in person for biometrics. New OCI: CHF 263. At least 3 months.", url: S.vfsOci },
  { name: "Visa for India", how: "Swiss nationals can use the e-Visa online. Regular visas: VFS Bern, or the Consulate General in Geneva for residents of Geneva, Vaud, Valais and Neuchâtel.", url: S.visa },
  { name: "Police Clearance Certificate (PCC)", how: "Apply online on the passport portal for missions, then submit your passport, permit copy, photo and payment proof.", url: S.misc },
  { name: "Attestation and power of attorney", how: "Sign a power of attorney or affidavit before the consular officer. Swiss documents must first get an apostille from the cantonal State Chancellery.", url: S.misc },
];

const FAQS: Faq[] = [
  { q: "Which office covers my canton: Bern or Geneva?", a: "The Embassy of India in Bern has consular jurisdiction over the whole of Switzerland. Residents of the French-speaking areas, such as Geneva, Vaud, Valais and Neuchâtel, can use the Consulate General of India in Geneva instead." },
  { q: "Do I go to the Embassy or to VFS?", a: "Since 1 July 2025 the Embassy in Bern has outsourced consular services to VFS Global at Weststrasse 2, 3005 Bern. You submit applications and pay fees there; the Embassy decides on them." },
  { q: "How long does an OCI card take?", a: "VFS states a minimum of three months after submission in Bern, and it may take longer. If you need to travel urgently, apply for a visa instead." },
  { q: "Do I need a new OCI card when I renew my passport?", a: "Up to age 20, yes: the OCI must be re-issued with every new passport. Between 21 and 50 you only update the passport details online within three months. After 50, a one-time re-issue is advised." },
  { q: "How do I get a Police Clearance Certificate (PCC)?", a: "Fill in the online PCC form on the passport portal for missions, then submit your original passport, a copy of your Swiss permit, one photo and proof of payment. The total cost is CHF 52 (CHF 32 fee, CHF 2 ICWF, CHF 18 VFS)." },
  { q: "Can the Embassy attest my Swiss documents for use in India?", a: "Yes, after the document has an apostille from the State Chancellery of your canton. The Embassy then attests it for a CHF 18 service fee plus CHF 2 ICWF and CHF 18 VFS charge." },
  { q: "What if I have an emergency outside office hours?", a: "Call the Embassy's after-hours emergency number +41 76 699 6224. For any danger to life in Switzerland, call 112, 117 or 144 first." },
  { q: "Is there express (Tatkal) passport service in Switzerland?", a: "No. VFS states that there is no Tatkal service for any category of Indian passport in Switzerland." },
];

export default async function EmbassyConsulatePage() {
  const tr = await getTr();
  const b = (c: React.ReactNode) => <strong style={{ color: "var(--text)" }}>{c}</strong>;
  const ext = (u: string) => (c: React.ReactNode) => <a href={u} target="_blank" rel="noopener noreferrer" className={A} style={{ color: "var(--in)" }}>{c}</a>;
  const th = "text-left py-2 pr-3 font-bold";
  return (
    <div>
      <PageHeader
        title={tr("Embassy of India Bern & Consulate Geneva")}
        subtitle={tr("Which office covers you, what goes through VFS Global, and the fees for passports, OCI, visas, PCC and attestations.")}
        badge={tr("Official services")}
        gradient="from-orange-500 to-amber-600"
        heroImage="/images/heroes/living-embassy-services.webp"
        heroImageAlt={tr("Bern old town, home of the Embassy of India in Switzerland")}
        breadcrumbs={[{ label: tr("Living in Switzerland"), href: tr.href("/living") }, { label: tr("Embassy and consulate") }]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("The Embassy of India in Bern serves the whole of Switzerland, and most of its passport, OCI, visa and document services now go through VFS Global in Bern. If you live in the French-speaking part of Switzerland, such as Geneva, Vaud, Valais or Neuchâtel, you can use the Consulate General of India in Geneva instead.")}</p>

        <KeyFacts checked="2026-12-05" facts={[
          { text: "The Embassy in Bern has consular jurisdiction over the <b>whole of Switzerland</b>; French-speaking areas can use the Consulate General in Geneva.", source: S.jur },
          { text: "Since 1 July 2025, consular services in Bern are handled by <b>VFS Global</b>, Weststrasse 2, 3005 Bern. Fees are paid to VFS.", source: S.home },
          { text: "Adult passport re-issue (36 pages): CHF 118 in total, about 5 to 7 weeks. No Tatkal in Switzerland.", source: S.vfsPass },
          { text: "New OCI registration: CHF 263, at least 3 months in Bern. Biometrics in person for ages 12 to 70.", source: S.vfsOci },
          { text: "Most miscellaneous services add CHF 2 ICWF and a CHF 18 VFS charge to the Embassy fee; a PCC costs CHF 52 in total.", source: S.misc },
          { text: "Embassy after-hours emergency number: <b>+41 76 699 6224</b>.", source: S.contact },
        ]} />

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Which office covers you?")}</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-sm" style={{ borderCollapse: "collapse" }}>
              <thead><tr style={{ borderBottom: "2px solid var(--border)", color: "var(--text)" }}>
                <th className={th}>{tr("Office")}</th><th className={th}>{tr("Who it serves")}</th><th className={th}>{tr("Contact")}</th>
              </tr></thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  <td className="py-2 pr-3" style={{ color: "var(--text)" }}>{tr("Embassy of India, Bern")}<br /><span className="text-xs">Kirchenfeldstrasse 28, 3005 Bern</span></td>
                  <td className="py-2 pr-3">{tr("The whole of Switzerland (and Liechtenstein). Applications are submitted through VFS Global in Bern.")}</td>
                  <td className="py-2 pr-3 text-xs">+41 31 350 11 30<br />cons.berne@mea.gov.in<br />{tr("Emergency after hours:")} +41 76 699 6224</td>
                </tr>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  <td className="py-2 pr-3" style={{ color: "var(--text)" }}>VFS Global (India Visa Application Centre)<br /><span className="text-xs">Weststrasse 2, 3005 Bern</span></td>
                  <td className="py-2 pr-3">{tr("Submission and fee payment for the Embassy's passport, OCI, visa and miscellaneous services.")}</td>
                  <td className="py-2 pr-3 text-xs">+41 31 381 58 04<br />info.inch@vfshelpline.com</td>
                </tr>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  <td className="py-2 pr-3" style={{ color: "var(--text)" }}>{tr("Consulate General of India, Geneva")}<br /><span className="text-xs">Appia 21, 1292 Chambésy</span></td>
                  <td className="py-2 pr-3">{tr("Residents of the French-speaking areas. Its visa services are only for residents of the cantons of Geneva, Vaud, Valais and Neuchâtel.")}</td>
                  <td className="py-2 pr-3 text-xs">+41 22 717 0600<br />{tr("Visa and consular:")} +41 22 717 0672<br />{tr("Mon–Fri 9:00–17:30")}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs">{rich(tr("Sources: <link>Embassy consular jurisdiction</link>, <link2>Embassy contact page</link2>, <link3>Consulate General Geneva</link3>."), { link: ext(S.jur), link2: ext(S.contact), link3: ext(S.cgi) })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Services at a glance")}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <div key={s.name} className="glass rounded-xl p-4">
                <p className="font-semibold" style={{ color: "var(--text)" }}>{tr(s.name)}</p>
                <p className="mt-1">{tr(s.how)}</p>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-xs mt-2 inline-block" style={{ color: "var(--in)" }}>{new URL(s.url).hostname.replace(/^www\./, "")} ↗</a>
              </div>
            ))}
          </div>
          <p className="mt-3">{rich(tr("Full steps, documents and fees for passports are in our <link>Indian passport renewal guide</link>. For NRI status, bank accounts and tax in India, see <link2>India matters for NRIs</link2>."), { link: (c) => <Link href={tr.href("/living/indian-passport-renewal-switzerland")} style={{ color: "var(--in)" }}>{c}</Link>, link2: (c) => <Link href={tr.href("/living/nri-india-matters")} style={{ color: "var(--in)" }}>{c}</Link> })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("OCI card: new and re-issue")}</h2>
          <ol className="glass rounded-2xl p-6 space-y-2 list-decimal list-inside">
            <li>{rich(tr("Fill in the form on <link>ociservices.gov.in</link>, choose Bern as the station, and upload self-attested copies of your documents."), { link: ext(S.oci) })}</li>
            <li>{tr("Print and sign the form, and book an appointment at VFS Bern. Applicants aged 12 to 70 must give biometrics in person; postal applications are not accepted.")}</li>
            <li>{tr("Pay the fee at VFS: CHF 263 for a new OCI, CHF 109 for a lost or damaged card.")}</li>
            <li>{tr("Wait at least three months. If you must travel to India sooner, apply for a visa.")}</li>
          </ol>
          <div style={{ overflowX: "auto" }} className="mt-4">
            <table className="w-full text-sm" style={{ borderCollapse: "collapse" }}>
              <thead><tr style={{ borderBottom: "2px solid var(--border)", color: "var(--text)" }}><th className={th}>{tr("Your age when the new passport is issued")}</th><th className={th}>{tr("What to do with your OCI")}</th></tr></thead>
              <tbody>
                {[["Up to 20", "Re-issue of the OCI is mandatory every time a new passport is issued."],
                  ["21 to 50", "No re-issue. Update the new passport details online on the OCI portal within three months."],
                  ["Over 50", "A one-time re-issue is advised after the first new passport issued after age 50."]].map(([a, w]) => (
                  <tr key={a} style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3" style={{ color: "var(--text)" }}>{tr(a)}</td><td className="py-2 pr-3">{tr(w)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs">{rich(tr("Source: <link>VFS Global, OCI services in Switzerland</link>."), { link: ext(S.vfsOci) })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Visas for India")}</h2>
          <div className="glass rounded-2xl p-6 space-y-2">
            <p>{rich(tr("Swiss citizens can apply for an <b>e-Visa</b> online at least 4 days before arrival; the passport needs at least six months' validity. The e-Tourist visa is available for 30 days, 1 year or 5 years. See <link>indianvisaonline.gov.in</link>."), { b, link: ext(S.evisa) })}</p>
            <p>{rich(tr("For a regular (paper) visa, residents of Geneva, Vaud, Valais and Neuchâtel apply at the Consulate General in Geneva; everyone else applies at the India Visa Application Centre run by VFS in Bern, which adds a service fee of CHF 9.01. See the <link>Embassy visa page</link>."), { link: ext(S.visa) })}</p>
            <p>{rich(tr("Married to a Swiss or other foreign national? See our <link>marriage and spouse visa guide</link>."), { link: (c) => <Link href={tr.href("/living/marriage-spouse-visa")} style={{ color: "var(--in)" }}>{c}</Link> })}</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("PCC, attestations and other services: fees (CHF)")}</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-sm" style={{ borderCollapse: "collapse", fontVariantNumeric: "tabular-nums" }}>
              <thead><tr style={{ borderBottom: "2px solid var(--border)", color: "var(--text)" }}><th className={th}>{tr("Service")}</th><th className="text-right py-2 px-2 font-bold">{tr("Embassy fee")}</th><th className="text-right py-2 pl-2 font-bold">{tr("Total*")}</th></tr></thead>
              <tbody>
                {MISC_FEES.map(([s, f, t]) => (
                  <tr key={s} style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3">{tr(s)}</td><td className="text-right px-2">{f}</td><td className="text-right pl-2 font-semibold" style={{ color: "var(--text)" }}>{t}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs">{rich(tr("*Total = Embassy service fee + CHF 2 ICWF + CHF 18 VFS charge, as listed in the <link>Embassy's miscellaneous services document</link>. The life certificate for pensioners is free and can be done directly at the Embassy."), { link: ext(S.misc) })}</p>
          <ul className="glass rounded-2xl p-6 mt-4 space-y-2 list-disc list-inside">
            <li>{rich(tr("<b>PCC:</b> apply online on the <link>passport portal for missions</link>, then bring your original passport and copies, a copy of your Swiss permit, one 35 × 45 mm photo and the payment receipts."), { b, link: ext(S.pccPortal) })}</li>
            <li>{rich(tr("<b>Swiss documents for India</b> (salary certificates, Swiss civil status documents): get an apostille from your canton's State Chancellery (Staatskanzlei) first, then have them attested."), { b })}</li>
            <li>{rich(tr("<b>Indian documents</b> such as marriage or birth certificates must be attested by the State Government and apostilled by the Ministry of External Affairs in India before the Embassy can attest them."), { b })}</li>
            <li>{rich(tr("<b>Power of attorney:</b> sign it in front of the consular officer, with your name exactly as in your passport, and bring a copy of the attorney's ID."), { b })}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Documents checklist for most services")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-1 list-disc list-inside">
            {["Original Indian passport and copies of the first and last pages",
              "Copy of your valid Swiss residence permit",
              "Swiss address proof, where asked",
              "Recent passport photo (35 × 45 mm), white background",
              "The online application or the Embassy's miscellaneous services form, signed",
              "Covering letter stating the purpose, for attestations",
              "Proof of payment to VFS"].map((d) => <li key={d}>{tr(d)}</li>)}
          </ul>
        </section>

        <section className="glass rounded-2xl p-6 border border-red-500/30">
          <h2 className="text-lg font-bold mb-2" style={{ color: "var(--text)" }}>{tr("In an emergency")}</h2>
          <p>{rich(tr("For danger to life, call Swiss emergency services first (112, 117, 144). For urgent help from the Embassy outside office hours, call <b>+41 76 699 6224</b>. See all numbers in our <link>emergencies and helplines guide</link>."), { b, link: (c) => <Link href={tr.href("/living/emergencies-helplines")} style={{ color: "var(--in)" }}>{c}</Link> })}</p>
        </section>
      </div>

      <FaqSection faqs={FAQS.map((f) => ({ ...f, q: tr(f.q), a: tr(f.a) }))} />
      <RelatedGuides paths={["/living/indian-passport-renewal-switzerland", "/living/nri-india-matters", "/living/marriage-spouse-visa", "/living/having-a-baby", "/living/emergencies-helplines", "/living/permits"]} />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 text-sm">
        <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Sources")}</h2>
        <ul className="space-y-1 list-disc list-inside" style={{ color: "var(--text-2)" }}>
          {[S.jur, S.contact, S.home, S.misc, S.visa, S.lost, S.vfsPass, S.vfsOci, S.cgi, S.cgiVisa, S.evisa].map((u) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className={A}>{u.replace(/^https:\/\/(www\.)?/, "").slice(0, 80)}</a></li>)}
        </ul>
      </section>
    </div>
  );
}
