/*
 * Sources (checked 5 December 2026):
 * - ch.ch, getting married in Switzerland (age 18, notify civil register office, declaration, licence valid 3 months, 2 adult witnesses,
 *   CHF 300-400, surnames, marriage abroad, non-Swiss couples contact cantonal migration authority):
 *   https://www.ch.ch/en/family-and-partnership/marriage-living-together-as-an-unmarried-couple/getting-married/
 * - Embassy of Switzerland in India, "Marriage to be performed in Switzerland" (Feb 2022): documents for Indian citizens,
 *   documents not older than 6 months, originals kept, legalisation by state Home Ministry + MEA apostille, voluntary verification 3-4 months,
 *   advance INR 40,000 / CHF 500, or INR 80,000 / CHF 1,000 with verification, file forwarded within 2-3 weeks:
 *   https://www.schweiz-indien.eda.admin.ch/dam/en/eda-cms/11-0DS1uQZcX/India_Marriage-to-be-performed-CH-EN.pdf
 * - MEA apostille offices: https://www.mea.gov.in/apostille.htm
 * - ch.ch, family reunification (B/C/Swiss; marriage must be recognised; 5 years, children over 12 within 1 year; A1 oral or course;
 *   housing; no social assistance): https://www.ch.ch/en/foreign-nationals-in-switzerland/living-in-switzerland/family-reunification/
 * - FNIA Art. 42 (spouse of Swiss citizen entitled to residence permit if living together), Art. 43 (spouse of C holder), Art. 44 (B holder, discretionary):
 *   https://www.fedlex.admin.ch/eli/cc/2007/758/en
 * - Embassy of India Berne, miscellaneous consular services (single/marital status: issued only by Indian authorities via SDM/court,
 *   Home Department counter-attestation, MEA apostille; attestation of Indian marriage certificate; fees):
 *   https://www.indembassybern.gov.in/content/MISC-Services-Info_1.pdf
 * - OCI eligibility for a foreign spouse (marriage registered and subsisted for at least two years immediately before applying):
 *   https://www.cgisf.gov.in/page/faq-s-on-oci/  (Consulate General of India, San Francisco; MEA mission)
 * - Indian e-Visa (Switzerland eligible; e-Tourist 30 days / 1 year / 5 years; apply at least 4 days ahead; 6 months passport validity):
 *   https://indianvisaonline.gov.in/evisa/tvoa.html
 * - Embassy of India Berne, normal visa (IVAC Bern; French-speaking areas apply at CGI Geneva): https://www.indembassybern.gov.in/page/normal-visa/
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

const S = {
  marry: "https://www.ch.ch/en/family-and-partnership/marriage-living-together-as-an-unmarried-couple/getting-married/",
  swissEmb: "https://www.schweiz-indien.eda.admin.ch/dam/en/eda-cms/11-0DS1uQZcX/India_Marriage-to-be-performed-CH-EN.pdf",
  apostille: "https://www.mea.gov.in/apostille.htm",
  family: "https://www.ch.ch/en/foreign-nationals-in-switzerland/living-in-switzerland/family-reunification/",
  fnia: "https://www.fedlex.admin.ch/eli/cc/2007/758/en",
  misc: "https://www.indembassybern.gov.in/content/MISC-Services-Info_1.pdf",
  oci: "https://www.cgisf.gov.in/page/faq-s-on-oci/",
  evisa: "https://indianvisaonline.gov.in/evisa/tvoa.html",
  visa: "https://www.indembassybern.gov.in/page/normal-visa/",
};

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Marriage in Switzerland & Spouse Visas"),
    description: tr("Marrying in Switzerland as an Indian: civil registry steps, apostilled Indian documents, bringing your spouse on a B or C permit, and India visa or OCI for a Swiss spouse."),
    alternates: await seoAlternates("/living/marriage-spouse-visa"),
  };
}

const A = "hover:underline";

const STEPS = [
  { name: "Collect Indian documents", text: "Get your birth certificate and proof of marital status from Indian authorities, attested by the state Home Department and apostilled by the Ministry of External Affairs." },
  { name: "Notify the civil register office", text: "Tell the civil register office (Zivilstandsamt / état civil) where you live, or the Swiss representation abroad, that you want to marry. It gives you the application form and the list of documents." },
  { name: "Sign the declaration", text: "Once the documents are checked, both partners sign the declaration concerning the conditions for marriage." },
  { name: "Receive the marriage licence", text: "If everything is in order you receive a marriage licence, valid for three months." },
  { name: "Hold the civil ceremony", text: "Marry at any Swiss civil register office with two adult witnesses. You receive a marriage certificate." },
  { name: "Update your records", text: "Inform your commune, tax office, employer, bank and insurers, and update documents if your name changes." },
];

const FAQS: Faq[] = [
  { q: "Can two Indian citizens get married in Switzerland?", a: "Yes. Both partners must be at least 18, and a non-Swiss partner must be staying in Switzerland legally until the wedding. The marriage takes place at a Swiss civil register office." },
  { q: "Which Indian documents do I need?", a: "The Swiss Embassy in India lists an original birth certificate naming both parents, proof of marital status (a notarised affidavit of never having married, a divorce decree or a death certificate of a former spouse), a residence affidavit and your passport. Your civil register office gives the final list." },
  { q: "Do Indian documents need an apostille?", a: "Yes. Indian civil status documents must be attested by the Home Department of the issuing state and then apostilled by the Ministry of External Affairs. Swiss offices want originals not older than six months." },
  { q: "Can the Indian Embassy in Bern issue a single-status certificate?", a: "No. The Embassy says such certificates can only be issued by authorities in India, for example as an affidavit notarised by an SDM, counter-attested by the state Home Department and apostilled by the MEA. The Embassy can then attest an affidavit." },
  { q: "How much does a Swiss civil wedding cost?", a: "ch.ch states CHF 300 to 400 for documents and the ceremony. Special requests, such as a Saturday wedding, can cost more. Verifying Indian documents can add costs." },
  { q: "Can my spouse from India join me on a B permit?", a: "Possibly. A B permit holder has no automatic right to bring a spouse; the canton decides. You need suitable housing, no reliance on social assistance, and your spouse needs A1 oral in the local language or must register for a course." },
  { q: "Is it different on a C permit or for Swiss citizens?", a: "Yes. Spouses of Swiss citizens (Art. 42 FNIA) and of C permit holders (Art. 43) are entitled to a residence permit if the legal conditions are met, such as living together." },
  { q: "Can my Swiss husband or wife get an OCI card?", a: "Yes, a foreign spouse of an Indian citizen or OCI cardholder can apply once the marriage has been registered and has lasted at least two years immediately before the application, subject to security clearance." },
  { q: "Which visa should my Swiss spouse use to visit India?", a: "Swiss citizens can use the Indian e-Visa, applied for online at least 4 days before arrival. The e-Tourist visa is available for 30 days, 1 year or 5 years." },
];

export default async function MarriageSpousePage() {
  const tr = await getTr();
  const b = (c: React.ReactNode) => <strong style={{ color: "var(--text)" }}>{c}</strong>;
  const ext = (u: string) => (c: React.ReactNode) => <a href={u} target="_blank" rel="noopener noreferrer" className={A} style={{ color: "var(--in)" }}>{c}</a>;
  const th = "text-left py-2 pr-3 font-bold";
  return (
    <div>
      <HowToSchema name="How to get married in Switzerland as an Indian citizen" steps={STEPS.map((s) => ({ ...s, url: S.marry }))} />
      <PageHeader
        title={tr("Marriage & Spouse Visas")}
        subtitle={tr("Getting married in Switzerland with Indian documents, bringing your spouse here, and visas or OCI for a Swiss spouse travelling to India.")}
        badge={tr("Family Guide")}
        gradient="from-rose-500 to-orange-500"
        heroImage="/images/heroes/living-family.webp"
        heroImageAlt={tr("Family life in Switzerland")}
        breadcrumbs={[{ label: tr("Living in Switzerland"), href: tr.href("/living") }, { label: tr("Marriage and spouse visas") }]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("Indian citizens can marry at any Swiss civil register office once they have completed the preparatory procedure. The main work is getting Indian birth and marital-status documents attested and apostilled in India. After the wedding, a spouse from abroad can join you through family reunification; how strong that right is depends on whether you are Swiss or hold a C or B permit.")}</p>

        <KeyFacts checked="2026-12-05" facts={[
          { text: "Both partners must be at least <b>18</b>; you marry before <b>two adult witnesses</b>.", source: S.marry },
          { text: "The marriage licence is valid for <b>three months</b>. A civil wedding costs about <b>CHF 300–400</b>.", source: S.marry },
          { text: "Indian civil status documents need state Home Department attestation and an <b>MEA apostille</b>; originals must be under six months old.", source: S.swissEmb },
          { text: "Family reunification: apply within <b>5 years</b>; for children over 12 within one year.", source: S.family },
          { text: "A spouse joining a B or C holder needs A1 oral in the local language or must register for a course.", source: S.family },
          { text: "A foreign spouse can apply for OCI after <b>two years</b> of registered marriage.", source: S.oci },
        ]} />

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Getting married in Switzerland: step by step")}</h2>
          <ol className="glass rounded-2xl p-6 space-y-2 list-decimal list-inside">
            {STEPS.map((s) => <li key={s.name}><strong style={{ color: "var(--text)" }}>{tr(s.name)}:</strong> {tr(s.text)}</li>)}
          </ol>
          <p className="mt-2 text-xs">{rich(tr("Source: <link>ch.ch, getting married in Switzerland</link>. A religious ceremony is optional and can only follow the civil wedding."), { link: ext(S.marry) })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Indian documents checklist")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-1 list-disc list-inside">
            {["Original birth certificate from the Registrar of Births & Deaths, with your full name and both parents' full names",
              "Proof of current marital status: affidavit on stamp paper that you have never married, or the final divorce decree, or the death certificate of a former spouse",
              "Affidavit on stamp paper confirming your current residence",
              "Valid passport",
              "Certificate of residence in Switzerland, if one partner already lives here",
              "English translations of any documents not in English or a Swiss national language"].map((d) => <li key={d}>{tr(d)}</li>)}
          </ul>
          <div className="glass rounded-2xl p-6 mt-4 space-y-2">
            <p>{rich(tr("<b>Legalisation:</b> have each Indian document attested by the Home Department of the state that issued it, then apostilled by the Ministry of External Affairs. Find the offices on the <link>MEA apostille page</link>."), { b, link: ext(S.apostille) })}</p>
            <p>{rich(tr("<b>Verification:</b> most cantons have Indian documents verified, which takes around 3 to 4 months. Full names must match on every document; abbreviations and laminated documents are not accepted."), { b })}</p>
            <p>{rich(tr("<b>If your partner is still in India,</b> the Swiss Embassy in New Delhi can start the procedure. It asks for an advance of INR 40,000 (CHF 500), or INR 80,000 (CHF 1,000) including voluntary verification."), { b })}</p>
            <p className="text-xs">{rich(tr("Source: <link>Embassy of Switzerland in India, marriage to be performed in Switzerland</link> (February 2022). Your civil register office may ask for more."), { link: ext(S.swissEmb) })}</p>
          </div>
          <p className="mt-3">{rich(tr("<b>Single-status certificate:</b> the Embassy of India in Bern cannot issue one. It must come from Indian authorities (for example an affidavit notarised by an SDM, counter-attested by the state Home Department and apostilled by the MEA); the Embassy can then attest your affidavit for CHF 9 plus CHF 2 ICWF and CHF 18 VFS. See the <link>Embassy's services document</link>."), { b, link: ext(S.misc) })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Bringing your spouse to Switzerland")}</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-sm" style={{ borderCollapse: "collapse" }}>
              <thead><tr style={{ borderBottom: "2px solid var(--border)", color: "var(--text)" }}><th className={th}>{tr("You are")}</th><th className={th}>{tr("Your spouse's right")}</th><th className={th}>{tr("Main conditions")}</th></tr></thead>
              <tbody>
                {[["A Swiss citizen", "Entitled to a residence permit (Art. 42 FNIA)", "You live together; marriage recognised by Switzerland"],
                  ["A C permit holder", "Entitled to a residence permit (Art. 43 FNIA)", "Living together, suitable housing, no social assistance, A1 oral or language course"],
                  ["A B permit holder", "No automatic right; the canton decides (Art. 44 FNIA)", "Living together, suitable housing, no social assistance, A1 oral or language course"]].map(([y, r, c]) => (
                  <tr key={y} style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3" style={{ color: "var(--text)" }}>{tr(y)}</td><td className="py-2 pr-3">{tr(r)}</td><td className="py-2 pr-3">{tr(c)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs">{rich(tr("Sources: <link>ch.ch, family reunification</link> and the <link2>Foreign Nationals and Integration Act</link2>. Apply to the migration office of your canton; your spouse applies for a visa at the Swiss representation in India."), { link: ext(S.family), link2: ext(S.fnia) })}</p>
          <p className="mt-3">{rich(tr("Deadlines, language levels and what happens after divorce are explained in our <link>permits guide</link>."), { link: (c) => <Link href={tr.href("/living/permits")} style={{ color: "var(--in)" }}>{c}</Link> })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Married in India? Using your marriage certificate here")}</h2>
          <div className="glass rounded-2xl p-6 space-y-2">
            <p>{tr("If neither of you is Swiss, contact the migration office of your canton, which handles recognition of a marriage performed abroad.")}</p>
            <p>{rich(tr("An Indian marriage certificate must be attested by the state government and apostilled by the MEA. The Embassy of India in Bern can then attest it if a Swiss office asks. See the <link>Embassy's services document</link>."), { link: ext(S.misc) })}</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("A Swiss spouse travelling to India")}</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-sm" style={{ borderCollapse: "collapse" }}>
              <thead><tr style={{ borderBottom: "2px solid var(--border)", color: "var(--text)" }}><th className={th}>{tr("Option")}</th><th className={th}>{tr("Who it suits")}</th><th className={th}>{tr("Key rules")}</th></tr></thead>
              <tbody>
                {[["e-Visa (e-Tourist)", "Visits for holidays and family", "Online, at least 4 days before arrival; 30 days, 1 year or 5 years; passport valid 6 months"],
                  ["Regular visa", "Other purposes and longer stays", "VFS Bern, or the Consulate General in Geneva for residents of Geneva, Vaud, Valais and Neuchâtel"],
                  ["OCI card", "Spouses after 2 years of registered marriage", "Apply with the registered marriage certificate; subject to security clearance"]].map(([o, w, k]) => (
                  <tr key={o} style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3" style={{ color: "var(--text)" }}>{tr(o)}</td><td className="py-2 pr-3">{tr(w)}</td><td className="py-2 pr-3">{tr(k)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs">{rich(tr("Sources: <link>indianvisaonline.gov.in</link>, <link2>Embassy of India visa page</link2>, <link3>OCI eligibility FAQ</link3>. For how to apply for OCI in Switzerland, see our <link4>Embassy and consulate guide</link4>."), { link: ext(S.evisa), link2: ext(S.visa), link3: ext(S.oci), link4: (c) => <Link href={tr.href("/living/embassy-consulate-services")} style={{ color: "var(--in)" }}>{c}</Link> })}</p>
        </section>
      </div>

      <FaqSection faqs={FAQS.map((f) => ({ ...f, q: tr(f.q), a: tr(f.a) }))} />
      <RelatedGuides paths={["/living/permits", "/living/embassy-consulate-services", "/living/family", "/living/having-a-baby", "/living/swiss-citizenship", "/living/language"]} />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 text-sm">
        <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Sources")}</h2>
        <ul className="space-y-1 list-disc list-inside" style={{ color: "var(--text-2)" }}>
          {Object.values(S).map((u) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className={A}>{u.replace(/^https:\/\/(www\.)?/, "").slice(0, 80)}</a></li>)}
        </ul>
      </section>
    </div>
  );
}
