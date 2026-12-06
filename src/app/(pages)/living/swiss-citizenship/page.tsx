/*
 * Sources (checked 5 December 2026):
 * - SEM, ordinary naturalisation (10 years, C permit, which permits count, 8–18 double, cantonal 2–5 years):
 *   https://www.sem.admin.ch/en/ordinary-naturalisation
 * - ch.ch, regular naturalisation (3 of the last 5 years, fees: commune ~CHF 500–1,000, canton up to CHF 2,000, federal CHF 100 single / CHF 150 couple):
 *   https://www.ch.ch/en/regular-naturalisation
 * - Citizenship Ordinance (OLN, SR 141.01) Art. 6 (B1 oral / A2 written) and Art. 7 (no social assistance in last 3 years or repaid):
 *   https://www.fedlex.admin.ch/eli/cc/2016/405/en
 * - VFS / Embassy of India Bern, renunciation and surrender checklist (Form XXII on indiancitizenshiponline.nic.in, surrender certificate via embassy.passportindia.gov.in, 6–8 weeks, minors):
 *   https://www.vfsglobal.com/one-pager/india/switzerland/consular-services/pdf/Print-Surrender-of-Indian-Passport-Renunciation-of-Indian-Nationality-Checklist-July-2025.pdf
 * - Embassy of India Bern, OCI instructions (documents, VFS Weststrasse 2 Bern, 8–10 weeks, Swiss criminal record extract for 18+):
 *   https://www.indembassybern.gov.in/content/General-Instructions-for-New-OCI-Registration.pdf
 * - MHA, OCI cardholder rights and restrictions: https://www.mha.gov.in/files/documents/OCIIntroduction_23072021.pdf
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

const SEM = "https://www.sem.admin.ch/en/ordinary-naturalisation";
const CHCH = "https://www.ch.ch/en/regular-naturalisation";
const OLN = "https://www.fedlex.admin.ch/eli/cc/2016/405/en";
const VFS = "https://www.vfsglobal.com/one-pager/india/switzerland/consular-services/pdf/Print-Surrender-of-Indian-Passport-Renunciation-of-Indian-Nationality-Checklist-July-2025.pdf";
const OCI_BERN = "https://www.indembassybern.gov.in/content/General-Instructions-for-New-OCI-Registration.pdf";
const MHA_OCI = "https://www.mha.gov.in/files/documents/OCIIntroduction_23072021.pdf";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Swiss Citizenship for Indians: Steps & OCI"),
    description: tr("Becoming Swiss as an Indian: 10 years and a C permit, B1/A2 language, fees, then giving up Indian citizenship, the surrender certificate and OCI."),
    alternates: await seoAlternates("/living/swiss-citizenship"),
  };
}

const A = "text-teal-400 hover:underline";

const STEPS = [
  { name: "Check your years", text: "Count at least 10 years of residence with a B, C or Ci permit (L permit years do not count), including 3 of the last 5 years, and hold a C permit." },
  { name: "Check cantonal rules", text: "Find your canton's and commune's minimum residence period (2 to 5 years) and any extra integration or knowledge tests." },
  { name: "Prove your language level", text: "Get a recognised certificate showing a national language at B1 spoken and A2 written, unless an exemption applies (for example 5 years of compulsory school in a national language)." },
  { name: "Apply to your commune or canton", text: "Submit the application with residence history, tax and debt-collection extracts and criminal record extract as your canton requests. Expect an interview or test." },
  { name: "Receive Swiss citizenship", text: "After commune, canton and the federal naturalisation permit from SEM, you become Swiss on the date in your naturalisation certificate." },
  { name: "Renounce Indian citizenship and surrender your passport", text: "Fill in the renunciation declaration (Form XXII) and the surrender certificate application online, then submit them with originals at the Indian consular application centre in Bern." },
  { name: "Apply for OCI", text: "With the surrender and renunciation certificates, apply for an OCI card at ociservices.gov.in and submit the documents to VFS Global in Bern." },
];

const PAGE_FAQS: Faq[] = [
  { q: "How many years do I need to live in Switzerland to become Swiss?", a: "At least 10 years in total, including 3 of the 5 years before you apply, and you must hold a C permit. Your canton and commune also set a local residence period of 2 to 5 years." },
  { q: "Do my years on an L permit count?", a: "No. Years with a B, C or Ci permit count fully, an F permit counts half, and L and N permits do not count." },
  { q: "What language level do I need?", a: "Federal law asks for a national language at B1 spoken and A2 written. Some cantons ask for more." },
  { q: "Can I keep my Indian passport after becoming Swiss?", a: "No. India does not allow dual citizenship. You must surrender your Indian passport and get a surrender certificate after you become Swiss." },
  { q: "How long does the renunciation and surrender process take?", a: "The VFS checklist for Switzerland gives a minimum of 6 to 8 weeks after the complete application reaches the application centre in Bern." },
  { q: "What happens to my children's Indian citizenship?", a: "Under section 8 of the Citizenship Act, when a parent renounces, every minor child also stops being an Indian citizen. The child can declare to resume Indian citizenship within one year of turning 18." },
  { q: "How long does the OCI card take?", a: "The Embassy of India in Bern says an OCI card is normally issued in 8 to 10 weeks from acknowledgement. For urgent travel in that time, apply for a visa." },
  { q: "Can I vote in India or buy farmland as an OCI cardholder?", a: "No. OCI cardholders cannot vote in India and cannot buy agricultural land, farm houses or plantation property." },
  { q: "How much does Swiss naturalisation cost?", a: "It depends on the commune and canton. ch.ch gives averages of CHF 500–1,000 at the commune and up to CHF 2,000 at the canton, plus a federal fee of CHF 100 for one person or CHF 150 for a couple." },
];

export default async function SwissCitizenshipPage() {
  const tr = await getTr();
  const b = (c: React.ReactNode) => <strong style={{ color: "var(--text)" }}>{c}</strong>;
  return (
    <div>
      <HowToSchema name="How to become a Swiss citizen as an Indian national" steps={STEPS.map((s) => ({ ...s, url: SEM }))} />
      <PageHeader
        title={tr("Swiss Citizenship for Indians")}
        subtitle={tr("From C permit to Swiss passport, and what happens to your Indian citizenship, passport and OCI.")}
        badge={tr("Legal Guide")}
        gradient="from-red-500 to-rose-600"
        heroImage="/images/heroes/living-swiss-citizenship.webp"
        heroImageAlt={tr("Swiss citizenship for Indians")}
        breadcrumbs={[{ label: tr("Living in Switzerland"), href: tr.href("/living") }, { label: tr("Swiss citizenship") }]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)" }}>
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("You can apply for Swiss citizenship after 10 years of residence if you hold a C permit, speak a national language (B1 spoken, A2 written) and are well integrated. India does not allow dual citizenship, so once you become Swiss you must give up Indian citizenship and surrender your passport. Most people then apply for an OCI card, which gives lifelong visa-free travel to India.")}</p>

        <KeyFacts checked="2026-12-05" facts={[
          { text: "Ordinary naturalisation needs <b>10 years</b> of residence and a <b>C permit</b>.", source: SEM },
          { text: "At least 3 of the 5 years before applying must be spent in Switzerland; years aged 8 to 18 count double.", source: CHCH },
          { text: "Language: a national language at <b>B1 spoken</b> and <b>A2 written</b>; cantons may ask for more.", source: OLN },
          { text: "You should not have received social assistance in the 3 years before applying, unless you repaid it in full.", source: OLN },
          { text: "Average fees: commune CHF 500–1,000, canton up to CHF 2,000, federal CHF 100 (single) or CHF 150 (couple).", source: CHCH },
          { text: "Renunciation of Indian citizenship and passport surrender take at least 6 to 8 weeks at the application centre in Bern.", source: VFS },
          { text: "The OCI card is normally issued in 8 to 10 weeks from acknowledgement.", source: OCI_BERN },
        ]} />

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Step by step: from C permit to OCI")}</h2>
          <ol className="glass rounded-2xl p-6 space-y-3 list-decimal list-inside">
            {STEPS.map((s) => <li key={s.name}><strong style={{ color: "var(--text)" }}>{tr(s.name)}:</strong> {tr(s.text)}</li>)}
          </ol>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Which years count")}</h2>
          <table className="w-full text-sm">
            <thead><tr style={{ borderBottom: "2px solid var(--border)" }}><th className="text-left py-2 pr-3" style={{ color: "var(--text)" }}>{tr("Status")}</th><th className="text-left py-2" style={{ color: "var(--text)" }}>{tr("Counts")}</th></tr></thead>
            <tbody>
              {[["B permit, C permit, Ci permit, legitimation card", "Fully"], ["F permit (temporary admission)", "Half"], ["L permit, N (asylum procedure)", "Not at all"], ["Years aged 8–18", "Double (min. 6 actual years)"]].map(([s, c]) => (
                <tr key={s} style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3">{tr(s)}</td><td className="py-2">{tr(c)}</td></tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Cantonal differences")}</h2>
          <p className="mb-3">{tr("The federal rules are the minimum. Your canton and commune decide the local residence period (2 to 5 years), the fees and whether you sit a written or oral knowledge test. Check your canton's own page before you apply.")}</p>
          {/* Geneva: https://www.ge.ch/devenir-suisse/naturalisation-ordinaire-conditions-remplir */}
          <p className="mb-3">{tr("Example: Geneva asks for 2 years of residence in the canton, including the 12 months before you apply, and French at B1 spoken and A2 written.")}</p>
          <ul className="glass rounded-2xl p-6 space-y-1">
            {[["Zurich", "https://www.zh.ch/de/migration-integration/einbuergerung.html"], ["Geneva", "https://www.ge.ch/devenir-suisse"], ["Vaud (Lausanne)", "https://www.vd.ch/population/naturalisation"], ["ch.ch — all cantons", "https://www.ch.ch/en/regular-naturalisation"]].map(([c, u]) => (
              <li key={c}><a href={u} target="_blank" rel="noopener noreferrer" className={A}>{c} ↗</a></li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Giving up Indian citizenship")}</h2>
          <div className="glass rounded-2xl p-6 space-y-3">
            <p>{rich(tr("India does not allow dual citizenship. Adults fill in <b>two online forms</b>: the renunciation declaration (Form XXII) at <link>indiancitizenshiponline.nic.in</link> and the surrender certificate application at <link2>embassy.passportindia.gov.in</link2>."), { b, link: (c) => <a href="https://indiancitizenshiponline.nic.in/Renounce" target="_blank" rel="noopener noreferrer" className={A}>{c}</a>, link2: (c) => <a href="https://embassy.passportindia.gov.in/" target="_blank" rel="noopener noreferrer" className={A}>{c}</a> })}</p>
            <p>{tr("Take the printouts and originals to the Indian consular application centre in Bern (with appointment). You sign the declaration in front of a consular officer. Online form details cannot be changed after submission, so check them carefully.")}</p>
            <p>{tr("Minors do not fill in the renunciation form; they apply only for the passport surrender certificate, and both parents must be present with the child.")}</p>
          </div>
          <h3 className="font-semibold mt-5 mb-2" style={{ color: "var(--text)" }}>{tr("Documents checklist (surrender and renunciation)")}</h3>
          <ul className="glass rounded-2xl p-6 space-y-1 list-disc list-inside">
            {["Printout of the online renunciation application (Form XXII)", "Original Indian passport and copies of the main pages", "Original Swiss or other foreign passport and a colour copy of the first page", "Copy of your naturalisation certificate (Einbürgerungsurkunde or Bürgerrechtsnachweis) with the date you became Swiss", "One recent colour photo, 5 x 5 cm", "Notarised affidavit if your name differs in the new passport", "Second page of Form XXII signed by a witness who is an Indian citizen with a Swiss address"].map((d) => <li key={d}>{tr(d)}</li>)}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("After that: OCI card")}</h2>
          <div className="glass rounded-2xl p-6 space-y-3">
            <p>{rich(tr("Apply online at <link>ociservices.gov.in</link> and submit the documents to VFS Global, Weststrasse 2, 3005 Bern. Adults must include an original Swiss criminal record extract. Pay OCI fees only to the VFS bank account."), { link: (c) => <a href="https://ociservices.gov.in" target="_blank" rel="noopener noreferrer" className={A}>{c}</a> })}</p>
            <p>{tr("OCI gives a multiple-entry, lifelong visa for India and exempts you from police registration for any length of stay. You cannot vote, hold certain public posts or buy agricultural land, farm houses or plantation property.")}</p>
            <p>{rich(tr("More on OCI, bank accounts and tax in India: <link>India matters for NRIs and OCIs</link>."), { link: (c) => <Link href={tr.href("/living/nri-india-matters")} className={A}>{c}</Link> })}</p>
          </div>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS.map((f) => ({ ...f, q: tr(f.q), a: tr(f.a) }))} />
      <RelatedGuides paths={["/living/permits", "/living/language", "/living/legal", "/living/indian-passport-renewal-switzerland", "/living/taxes"]} />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 text-sm">
        <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Sources")}</h2>
        <ul className="space-y-1">
          {[[SEM, "SEM — Ordinary naturalisation"], [CHCH, "ch.ch — Regular naturalisation"], [OLN, "Citizenship Ordinance (SR 141.01)"], [VFS, "VFS / Embassy of India — Renunciation and surrender checklist"], [OCI_BERN, "Embassy of India Bern — OCI instructions"], [MHA_OCI, "Ministry of Home Affairs — OCI cardholder"]].map(([u, l]) => (
            <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className={A}>{tr(l)} ↗</a></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
