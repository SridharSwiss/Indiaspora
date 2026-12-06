/*
 * Sources (checked 5 December 2026):
 * - ch.ch, what to do if someone dies (report within 2 days to civil register office of place of death; doctor/emergency services issue death certificate;
 *   hospitals/care homes report; police for accidents; documents to bring; funeral only after registration; funeral director may act):
 *   https://www.ch.ch/en/family-and-partnership/death/what-to-do-if-someone-dies/
 * - ch.ch, civil status certificates (CHF 30 plus postage): https://www.ch.ch/en/documents-and-register-extracts/civil-status-certificates/
 * - ch.ch, certificate of inheritance: https://www.ch.ch/en/documents-and-register-extracts/certificate-of-inheritance/
 * - ch.ch, survivor's pension: https://www.ch.ch/en/family-and-partnership/death/the-survivor-s-pension/
 * - Embassy of India Berne, Miscellaneous Consular Services PDF (item 15 registration of death, gratis; item 16 transport of mortal remains:
 *   death certificate stating cause, embalming certificate, English translation, passport cancelled, flight details, facilitation letter in person by appointment;
 *   checklist incl. Auszug aus dem Todesregister, ärztliche Todesbescheinigung, undertaker packing certificate, Leichenpass):
 *   https://www.indembassybern.gov.in/content/MISC-Services-Info.pdf
 * - MoHFW eCARe FAQ (online clearance of remains/ashes to India, no fee, 48 hours, provisional clearance at Indian arrival airport):
 *   https://ecare.mohfw.gov.in/assets/faq/FAQ%20e-CARe%20ver%202.4_Consignee%20_24.12.2025.pdf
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
  death: "https://www.ch.ch/en/family-and-partnership/death/what-to-do-if-someone-dies/",
  cert: "https://www.ch.ch/en/documents-and-register-extracts/civil-status-certificates/",
  inherit: "https://www.ch.ch/en/documents-and-register-extracts/certificate-of-inheritance/",
  pension: "https://www.ch.ch/en/family-and-partnership/death/the-survivor-s-pension/",
  emb: "https://www.indembassybern.gov.in/content/MISC-Services-Info.pdf",
  ecare: "https://ecare.mohfw.gov.in/",
  ecareFaq: "https://ecare.mohfw.gov.in/assets/faq/FAQ%20e-CARe%20ver%202.4_Consignee%20_24.12.2025.pdf",
};

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Death in Switzerland & Repatriation to India"),
    description: tr("What to do when an Indian dies in Switzerland: reporting the death, cremation or burial, Embassy registration and sending the body or ashes to India."),
    alternates: await seoAlternates("/living/death-repatriation"),
  };
}

const A = "text-slate-300 hover:underline";

const STEPS = [
  { name: "Get the death confirmed", text: "For a death at home, call the family doctor or emergency services (144); they confirm the death and issue the medical death certificate. Hospitals and care homes do this themselves. After an accident or crime, the police must be informed (117)." },
  { name: "Contact a funeral director", text: "A private funeral director or the commune's funeral office can handle the formalities, the cremation or burial, and international transport." },
  { name: "Report the death within 2 days", text: "Report the death to the civil register office (Zivilstandsamt) of the place of death, with the medical certificate and the deceased's passport and residence permit. Hospitals and care homes report it for you." },
  { name: "Decide: cremation in Switzerland or repatriation", text: "The funeral can only take place once the civil register office has confirmed the death is registered." },
  { name: "Register the death with the Embassy of India", text: "Submit the Indian passport, Swiss death certificate and cause-of-death certificate to the Embassy. This service is free." },
  { name: "For repatriation: get the Embassy facilitation letter", text: "Book an appointment and submit the death, embalming and transport documents in person; the passport is cancelled." },
  { name: "Apply for health clearance on eCARe", text: "Upload the documents on India's eCARe portal for public health clearance of the remains or ashes before the flight." },
];

const PAGE_FAQS: Faq[] = [
  { q: "Who do I call first when someone dies at home in Switzerland?", a: "Call the person's doctor or the emergency number 144. A doctor must confirm the death and issue the medical death certificate. If it was an accident or a crime, call the police on 117." },
  { q: "How soon must a death be reported?", a: "Within 2 days, to the civil register office of the place where the person died. Hospitals and care homes report deaths themselves." },
  { q: "Can we hold a Hindu cremation in Switzerland?", a: "A cremation can be arranged through a private funeral director or the commune's funeral office. Ask them early about time and space for family rites. The funeral can only take place after the death is registered." },
  { q: "How do we send the body to India?", a: "A funeral director arranges embalming and international packing. The Embassy of India in Berne issues a facilitation letter after checking the death certificate, embalming certificate, Swiss transit permit (Leichenpass) and flight details, and cancels the passport. Then apply for health clearance on the eCARe portal." },
  { q: "Can we take the ashes to India?", a: "Yes. If the remains were cremated in Switzerland, include the cremation certificate when registering the death with the Embassy, and apply on eCARe, where a certificate of packing and sealing of the urn replaces the embalming certificate." },
  { q: "Does the Embassy charge for this?", a: "Registration of the death of an Indian national is free (no service fee, no consular surcharge). The eCARe clearance is also free. Funeral directors and airlines charge separately." },
  { q: "Do documents need to be in English?", a: "Yes. The Embassy asks that death and embalming certificates be in English or translated into English by an authorised translator." },
  { q: "What about pension and inheritance?", a: "Surviving spouses and children may be entitled to an AHV survivor's pension. To deal with bank accounts and property, heirs usually need a certificate of inheritance from the competent Swiss authority." },
];

export default async function DeathRepatriationPage() {
  const tr = await getTr();
  const b = (c: React.ReactNode) => <strong style={{ color: "var(--text)" }}>{c}</strong>;
  const ext = (u: string) => (c: React.ReactNode) => <a href={u} target="_blank" rel="noopener noreferrer" className={A}>{c}</a>;
  return (
    <div>
      <HowToSchema name="What to do when an Indian national dies in Switzerland" steps={STEPS.map((s) => ({ ...s, url: S.death }))} />
      <PageHeader
        title={tr("When Someone Dies in Switzerland")}
        subtitle={tr("A calm, practical checklist for families: Swiss formalities, cremation, the Indian Embassy and repatriation to India.")}
        badge={tr("Family Guide")}
        gradient="from-slate-600 to-slate-800"
        heroImage="/images/heroes/living-death-repatriation.webp"
        heroImageAlt={tr("Quiet lakeside in Switzerland")}
        breadcrumbs={[{ label: tr("Living in Switzerland"), href: tr.href("/living") }, { label: tr("Death and repatriation") }]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)" }}>
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("We are sorry for your loss. When someone dies in Switzerland, a doctor confirms the death and it must be reported to the local civil register office within two days; a funeral director can do most of this for you. You can then hold a cremation in Switzerland or send the body or ashes to India, which needs documents from the Embassy of India in Berne and health clearance through India's eCARe portal.")}</p>

        <KeyFacts checked="2026-12-05" facts={[
          { text: "A death must be reported within <b>2 days</b> to the civil register office of the place of death.", source: S.death },
          { text: "The funeral can only take place after the civil register office confirms the death is registered.", source: S.death },
          { text: "Registering the death of an Indian national at the Embassy in Berne is <b>free</b>.", source: S.emb },
          { text: "For repatriation, the Embassy needs English (or translated) death and embalming certificates, flight details and the original passport, which it cancels.", source: S.emb },
          { text: "India's <b>eCARe</b> portal gives public health clearance for remains and ashes, free of charge, normally within 48 hours.", source: S.ecareFaq },
          { text: "A Swiss civil status certificate, such as a death certificate, costs CHF 30 plus postage.", source: S.cert },
        ]} />

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Step by step")}</h2>
          <ol className="glass rounded-2xl p-6 space-y-3 list-decimal list-inside">
            {STEPS.map((s) => <li key={s.name}><strong style={{ color: "var(--text)" }}>{tr(s.name)}:</strong> {tr(s.text)}</li>)}
          </ol>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Reporting the death in Switzerland")}</h2>
          <div className="glass rounded-2xl p-6 space-y-3">
            <p>{rich(tr("If the person died in a hospital or care home, the institution reports the death. If they died at home or elsewhere, relatives must report it <b>within two days</b>, in person or in writing, to the civil register office (Zivilstandsamt / état civil) of the place of death. You can authorise a funeral director to do it."), { b })}</p>
            <p>{tr("Bring the medical death certificate, the deceased's passport or ID, their Swiss residence permit, and the family booklet or marriage certificate if available.")}</p>
            <p>{rich(tr("Source: <link>ch.ch, what to do if someone dies</link>."), { link: ext(S.death) })}</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Cremation in Switzerland or repatriation to India")}</h2>
          <table className="w-full text-sm">
            <thead><tr style={{ borderBottom: "2px solid var(--border)" }}><th className="text-left py-2 pr-3" style={{ color: "var(--text)" }}>{tr("Option")}</th><th className="text-left py-2 pr-3" style={{ color: "var(--text)" }}>{tr("What is needed")}</th><th className="text-left py-2" style={{ color: "var(--text)" }}>{tr("Good to know")}</th></tr></thead>
            <tbody>
              {[
                ["Cremation in Switzerland", "Swiss death registration; funeral director or commune's funeral office", "Ashes can later be taken to India; keep the cremation certificate."],
                ["Repatriation of the body", "Embalming, international packing, Swiss Leichenpass, Embassy facilitation letter, eCARe clearance", "Documents must be in English or translated; originals go with the body."],
                ["Taking ashes to India", "Cremation certificate, packing and sealing certificate for the urn, eCARe clearance", "Register the death with the Embassy first."],
              ].map(([o, n, g]) => (
                <tr key={o} style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3">{tr(o)}</td><td className="py-2 pr-3">{tr(n)}</td><td className="py-2">{tr(g)}</td></tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Embassy of India: documents checklist for repatriation")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-1 list-disc list-inside">
            {[
              "International death certificate (Auszug aus dem Todesregister)",
              "Doctor's death certificate (ärztliche Todesbescheinigung) stating the cause of death",
              "Embalming certificate",
              "Undertaker's certificate that the body is packed to international rules",
              "Clearance of the Swiss authorities to release the remains (Leichenpass)",
              "Letter about the shipment of the remains and the flight details",
              "Original Indian passport of the deceased (it will be cancelled)",
            ].map((d) => <li key={d}>{tr(d)}</li>)}
          </ul>
          <p className="mt-3">{tr("If the cause of death is given only as cardio-respiratory arrest, natural death or still to be determined, the Embassy asks for a certificate from the health authority that the person did not die of an infectious or notifiable disease. Submit originals and one set of copies in person, by appointment.")}</p>
          <p className="mt-2">{rich(tr("Source: <link>Embassy of India Berne, miscellaneous consular services</link>. The Embassy may ask for more documents."), { link: ext(S.emb) })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Health clearance on eCARe")}</h2>
          <div className="glass rounded-2xl p-6 space-y-3">
            <p>{rich(tr("India's Ministry of Health runs the <link>eCARe portal</link> (e-Clearance for Afterlife Remains). The family or funeral director uploads the death certificate, embalming certificate (or urn sealing certificate for ashes), the Embassy NOC and the cancelled passport. There is no fee."), { link: ext(S.ecare) })}</p>
            <p>{rich(tr("The provisional clearance must be shown with the original documents at the arrival airport in India. Source: <link>eCARe FAQ</link>."), { link: ext(S.ecareFaq) })}</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Afterwards: pension, estate and support")}</h2>
          <div className="glass rounded-2xl p-6 space-y-3">
            <p>{rich(tr("A surviving spouse or children may receive an AHV survivor's pension; contact the compensation office (Ausgleichskasse). See <link>ch.ch, survivor's pension</link>."), { link: ext(S.pension) })}</p>
            <p>{rich(tr("Banks and land registries usually ask heirs for a <b>certificate of inheritance</b>. See <link>ch.ch, certificate of inheritance</link>."), { b, link: ext(S.inherit) })}</p>
            <p>{rich(tr("Grief is hard far from home. Free, anonymous listening support is available on 143 (Die Dargebotene Hand). See our <link>seniors and wellbeing guide</link> for more help."), { link: (c) => <Link href={tr.href("/living/seniors-wellbeing")} className={A}>{c}</Link> })}</p>
          </div>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS.map((f) => ({ ...f, q: tr(f.q), a: tr(f.a) }))} />
      <RelatedGuides paths={["/living/legal", "/living/pension", "/community/spiritual", "/living/indian-passport-renewal-switzerland", "/living/healthcare"]} />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 text-sm">
        <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Sources")}</h2>
        <ul className="space-y-1 list-disc list-inside" style={{ color: "var(--text-2)" }}>
          {[S.death, S.cert, S.inherit, S.pension, S.emb, S.ecareFaq].map((u) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className={A}>{u.replace(/^https:\/\/(www\.)?/, "").slice(0, 70)}</a></li>)}
        </ul>
      </section>
    </div>
  );
}
