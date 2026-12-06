/*
 * Sources (checked 5 December 2026):
 * - ch.ch, health insurance benefits in pregnancy (no deductible/co-pay for maternity services; from week 13 to 8 weeks after birth no co-pay; 2 ultrasounds; CHF 150 antenatal class):
 *   https://www.ch.ch/en/family-and-partnership/maternity-and-paternity/pregnancy-and-birth/health-insurance-benefits/
 * - BAG, health insurance maternity benefits: https://www.bag.admin.ch/bag/en/home/versicherungen/krankenversicherung/krankenversicherung-leistungen-tarife/Leistungen-bei-Mutterschaft.html
 * - ch.ch, registering a birth (within 3 days, civil register office of place of birth, hospital usually reports):
 *   https://www.ch.ch/en/family-and-partnership/maternity-and-paternity/pregnancy-and-birth/registering-a-birth/
 * - ch.ch, civil status certificates (CHF 30 plus postage): https://www.ch.ch/en/documents-and-register-extracts/civil-status-certificates/
 * - BAG, insurance requirement (newborn within 3 months of birth, backdated):
 *   https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland
 * - BSV, income compensation for parents (14 weeks, 80%, CHF 220/day, 9 months insured + 5 months work; other parent 2 weeks within 6 months):
 *   https://www.bsv.admin.ch/en/income-compensation-parents
 * - BSV, family allowances (min CHF 215 child / CHF 268 education): https://www.bsv.admin.ch/en/family-allowances-benefits-and-conditions
 * - VFS Global Switzerland, newborn birth registration & passport (indiancitizenshiponline.nic.in, Section 4(1), Annexure D, 5–7 weeks, Tatkal unavailable):
 *   https://www.vfsglobal.com/one-pager/india/switzerland/passport-services/pdf/PASSPORT%20ISSUE%20NEWBORN%20&%20BIRTH%20REGISTRATION.pdf
 * - Embassy of India Berne, misc. services (sworn affidavit for child's passport issued in India; fees CHF 9 + 2 ICWF + 18 VFS):
 *   https://www.indembassybern.gov.in/content/MISC-Services-Info.pdf
 * - SEM, becoming Swiss (ius sanguinis, no citizenship by birthplace): https://www.sem.admin.ch/en/becoming-a-swiss-citizen
 * - Embassy of India Berne, misc services page (birth registration within one year): https://www.indembassybern.gov.in/page/misc-services-information/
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
  ins: "https://www.ch.ch/en/family-and-partnership/maternity-and-paternity/pregnancy-and-birth/health-insurance-benefits/",
  bag: "https://www.bag.admin.ch/bag/en/home/versicherungen/krankenversicherung/krankenversicherung-leistungen-tarife/Leistungen-bei-Mutterschaft.html",
  reg: "https://www.ch.ch/en/family-and-partnership/maternity-and-paternity/pregnancy-and-birth/registering-a-birth/",
  cert: "https://www.ch.ch/en/documents-and-register-extracts/civil-status-certificates/",
  kvg: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland",
  leave: "https://www.bsv.admin.ch/en/income-compensation-parents",
  famz: "https://www.bsv.admin.ch/en/family-allowances-benefits-and-conditions",
  vfs: "https://www.vfsglobal.com/one-pager/india/switzerland/passport-services/pdf/PASSPORT%20ISSUE%20NEWBORN%20&%20BIRTH%20REGISTRATION.pdf",
  emb: "https://www.indembassybern.gov.in/page/misc-services-information/",
  embPdf: "https://www.indembassybern.gov.in/content/MISC-Services-Info.pdf",
};

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Having a Baby in Switzerland: Indian Guide"),
    description: tr("Pregnancy costs under Swiss insurance, 14 weeks' maternity leave, registering the birth in Switzerland and with India, the baby's Indian passport and allowances."),
    alternates: await seoAlternates("/living/having-a-baby"),
  };
}

const A = "text-pink-400 hover:underline";

const STEPS = [
  { name: "Tell your insurer and doctor early", text: "Pregnancy check-ups are covered by basic health insurance. Maternity services are free of deductible and co-payment." },
  { name: "Plan your leave", text: "Tell your employer the expected date. Maternity leave is 14 weeks at 80% of earnings (max CHF 220 a day); the other parent gets 2 weeks." },
  { name: "Birth registered in Switzerland", text: "The hospital or midwife reports the birth to the civil register office (Zivilstandsamt) of the place of birth within 3 days. Order a birth certificate there." },
  { name: "Insure the baby", text: "Take out basic health insurance for your baby within 3 months of the birth; cover is then backdated to the birth." },
  { name: "Claim the child allowance", text: "Apply through your employer for the family allowance, at least CHF 215 a month per child." },
  { name: "Register the birth with India", text: "Apply online at indiancitizenshiponline.nic.in for birth registration (Section 4(1)), ideally within one year of birth." },
  { name: "Apply for the baby's Indian passport", text: "Apply online on the Passport Seva portal and submit both applications with documents at VFS Global in Bern." },
  { name: "Inform the migration office", text: "Your commune or cantonal migration office issues the baby's residence permit; ask your commune what it needs." },
];

const PAGE_FAQS: Faq[] = [
  { q: "How much does having a baby cost in Switzerland?", a: "Basic health insurance covers check-ups, two ultrasounds, the birth and postnatal care. For maternity services you pay no deductible and no 10% co-payment, so the out-of-pocket cost is usually low. Extras such as a private room need supplementary insurance." },
  { q: "Do I pay the deductible if I get ill while pregnant?", a: "From the 13th week of pregnancy until 8 weeks after the birth you also pay no co-payment for ordinary illness treatment, according to ch.ch." },
  { q: "Who registers the birth in Switzerland?", a: "Usually the hospital, birth centre or midwife reports it to the civil register office of the place of birth within 3 days. If no professional was present, the parents must do it." },
  { q: "Does my baby become Swiss if born in Switzerland?", a: "No. Being born in Switzerland does not make a child Swiss. A child of two Indian parents can be registered as an Indian citizen through the Indian mission." },
  { q: "How long is maternity leave?", a: "14 weeks, paid at 80% of average earnings up to CHF 220 a day, taken in one block right after the birth. You need 9 months of insurance before the birth and at least 5 months of paid work in that time." },
  { q: "Is there paternity leave?", a: "Yes. The other parent gets 2 weeks (10 working days) at 80% of earnings, up to CHF 220 a day, within 6 months of the birth." },
  { q: "How long does the Indian passport for a newborn take?", a: "VFS Global in Bern gives about 5 to 7 weeks from receipt of all documents. The Tatkal (urgent) service is currently not available." },
  { q: "Can I get my baby's passport in India instead?", a: "Yes, but if one parent is working in Switzerland, the Embassy can attest a sworn affidavit for the child's passport to be issued in India. Bring the parent's passport, permit and the child's birth certificate." },
];

export default async function HavingABabyPage() {
  const tr = await getTr();
  const b = (c: React.ReactNode) => <strong style={{ color: "var(--text)" }}>{c}</strong>;
  const ext = (u: string) => (c: React.ReactNode) => <a href={u} target="_blank" rel="noopener noreferrer" className={A}>{c}</a>;
  return (
    <div>
      <HowToSchema name="How to register a baby born in Switzerland to Indian parents" steps={STEPS.map((s) => ({ ...s, url: S.reg }))} />
      <PageHeader
        title={tr("Having a Baby in Switzerland")}
        subtitle={tr("Pregnancy care, leave, birth registration in Switzerland and with India, and your baby's first passport.")}
        badge={tr("Family Guide")}
        gradient="from-pink-500 to-rose-500"
        heroImage="/images/heroes/living-having-a-baby.webp"
        heroImageAlt={tr("Indian family with a newborn in Switzerland")}
        breadcrumbs={[{ label: tr("Living in Switzerland"), href: tr.href("/living") }, { label: tr("Having a baby") }]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)" }}>
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("In Switzerland, basic health insurance pays for pregnancy check-ups and the birth, with no deductible for maternity care. Mothers in work get 14 weeks of paid leave. The hospital registers the birth with the Swiss civil register office; you then register the birth with India and apply for your baby's Indian passport through VFS Global in Bern.")}</p>

        <KeyFacts checked="2026-12-05" facts={[
          { text: "Maternity services are free of <b>deductible and co-payment</b> under basic health insurance.", source: S.ins },
          { text: "Basic insurance covers two ultrasounds in a normal pregnancy and pays CHF 150 towards an antenatal class.", source: S.ins },
          { text: "A birth must be reported to the civil register office of the place of birth within <b>3 days</b>.", source: S.reg },
          { text: "Insure your newborn within <b>3 months</b> of birth; cover is then backdated.", source: S.kvg },
          { text: "Maternity leave: <b>14 weeks</b> at 80% of earnings, up to CHF 220 a day. The other parent gets 2 weeks.", source: S.leave },
          { text: "Child allowance: at least <b>CHF 215</b> a month per child; cantons may pay more.", source: S.famz },
          { text: "The Indian passport for a newborn takes about <b>5 to 7 weeks</b> after VFS receives all documents.", source: S.vfs },
        ]} />

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Step by step: from pregnancy to passport")}</h2>
          <ol className="glass rounded-2xl p-6 space-y-3 list-decimal list-inside">
            {STEPS.map((s) => <li key={s.name}><strong style={{ color: "var(--text)" }}>{tr(s.name)}:</strong> {tr(s.text)}</li>)}
          </ol>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Pregnancy care and costs")}</h2>
          <div className="glass rounded-2xl p-6 space-y-3">
            <p>{rich(tr("Basic health insurance (Grundversicherung) pays for routine check-ups by a doctor or midwife, <b>two ultrasounds</b> (more if the pregnancy is high-risk), first-trimester screening, the birth in hospital, a birth centre or at home, and postnatal care."), { b })}</p>
            <p>{rich(tr("For these maternity services you pay <b>no deductible (franchise)</b>, no 10% co-payment and no hospital daily contribution. From the 13th week of pregnancy until 8 weeks after the birth, ordinary illness treatment is also free of co-payment."), { b })}</p>
            <p>{tr("A private or semi-private hospital room, or free choice of hospital doctor, is only paid by supplementary insurance (Zusatzversicherung). Check your policy early.")}</p>
            <p>{rich(tr("Sources: <link>ch.ch, health insurance benefits</link> and <link2>BAG, maternity</link2>."), { link: ext(S.ins), link2: ext(S.bag) })}</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Maternity and paternity leave")}</h2>
          <table className="w-full text-sm">
            <thead><tr style={{ borderBottom: "2px solid var(--border)" }}><th className="text-left py-2 pr-3" style={{ color: "var(--text)" }}>{tr("Leave")}</th><th className="text-left py-2 pr-3" style={{ color: "var(--text)" }}>{tr("Length")}</th><th className="text-left py-2" style={{ color: "var(--text)" }}>{tr("Pay")}</th></tr></thead>
            <tbody>
              {[
                ["Maternity leave", "14 weeks, in one block right after the birth", "80% of earnings, max. CHF 220 a day"],
                ["Other-parent (paternity) leave", "2 weeks (10 working days) within 6 months", "80% of earnings, max. CHF 220 a day"],
              ].map(([l, d, p]) => (
                <tr key={l} style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3">{tr(l)}</td><td className="py-2 pr-3">{tr(d)}</td><td className="py-2">{tr(p)}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3">{rich(tr("To qualify for maternity pay, the mother must have been insured for 9 months before the birth and worked for at least 5 of them. Your employer or contract may offer more. Source: <link>BSV, income compensation for parents</link>."), { link: ext(S.leave) })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Registering the birth in Switzerland")}</h2>
          <div className="glass rounded-2xl p-6 space-y-3">
            <p>{rich(tr("Every birth is recorded by the <b>civil register office (Zivilstandsamt / état civil)</b> of the place where the baby was born, not where you live. The hospital or midwife normally reports it within 3 days."), { b })}</p>
            <p>{rich(tr("Order an international birth certificate from that office; a civil status certificate costs CHF 30 plus postage. You will need it for the Indian registration, health insurance and allowances. Sources: <link>ch.ch, registering a birth</link>, <link2>ch.ch, certificates</link2>."), { link: ext(S.reg), link2: ext(S.cert) })}</p>
            <p>{tr("Ask the civil register office before the birth which documents it needs from you, especially if your Indian marriage or birth certificates are not yet recorded in Switzerland.")}</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Registering the birth with India and the baby's passport")}</h2>
          <div className="glass rounded-2xl p-6 space-y-3">
            <p>{rich(tr("A child born abroad becomes an Indian citizen by descent only when the birth is registered. Fill in the online form at <link>indiancitizenshiponline.nic.in</link> (Section 4(1)). The Embassy says registration should be made within one year of birth."), { link: ext("https://indiancitizenshiponline.nic.in/") })}</p>
            <p>{rich(tr("At the same time, apply for the passport on the <link>Passport Seva portal</link>. Both applications are submitted together, with payment, at VFS Global in Bern (Weststrasse 2, 3005 Bern)."), { link: ext("https://mportal.passportindia.gov.in/gpsp/") })}</p>
          </div>
          <h3 className="font-semibold mt-5 mb-2" style={{ color: "var(--text)" }}>{tr("Documents checklist (VFS Bern)")}</h3>
          <ul className="glass rounded-2xl p-6 space-y-1 list-disc list-inside">
            {[
              "Printed and signed online application forms (birth registration and passport)",
              "Two passport photos of the baby (white background, 630 x 810 pixels for upload)",
              "Swiss birth certificate of the child",
              "Annexure D: consent of both parents for a minor",
              "Self-attested copies of both parents' passports and Swiss residence permits",
              "Swiss residence permit copy and address proof (Meldebescheinigung or utility bill)",
              "Proof of an Indian address (for police verification)",
              "Payment receipts for both the passport and the birth registration",
            ].map((d) => <li key={d}>{tr(d)}</li>)}
          </ul>
          <p className="mt-3">{rich(tr("Source: <link>VFS Global checklist for newborns (Switzerland)</link>. Fees change; check the current fee list before paying."), { link: ext(S.vfs) })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Money after the birth")}</h2>
          <div className="glass rounded-2xl p-6 space-y-3">
            <p>{rich(tr("You receive a <b>child allowance of at least CHF 215 a month</b> per child, claimed through your employer. Many cantons pay more. Only one parent receives it per child. Source: <link>BSV, family allowances</link>."), { b, link: ext(S.famz) })}</p>
            <p>{rich(tr("Childcare, school and more allowances are covered in our <link>family life guide</link>."), { link: (c) => <Link href={tr.href("/living/family")} className={A}>{c}</Link> })}</p>
          </div>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS.map((f) => ({ ...f, q: tr(f.q), a: tr(f.a) }))} />
      <RelatedGuides paths={["/living/family", "/living/krankenkasse", "/living/healthcare", "/living/indian-passport-renewal-switzerland", "/living/education"]} />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 text-sm">
        <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Sources")}</h2>
        <ul className="space-y-1 list-disc list-inside" style={{ color: "var(--text-2)" }}>
          {[S.ins, S.bag, S.reg, S.cert, S.kvg, S.leave, S.famz, S.vfs, S.embPdf].map((u) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className={A}>{new URL(u).hostname.replace(/^www\./, "")}</a></li>)}
        </ul>
      </section>
    </div>
  );
}
