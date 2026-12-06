/*
 * Sources (checked 5 December 2026):
 * - Swiss Embassy India, labour/work permits (employer applies to cantonal authorities; visa only after cantonal approval):
 *   https://www.eda.admin.ch/countries/india/en/home/visa/entry-ch/work-permits.html
 * - Swiss Embassy India, national visa D (cantonal authorisation, one to several months): https://www.schweiz-indien.eda.admin.ch/en/national-visa
 * - ch.ch, working in Switzerland as a foreign national (register with commune within 14 days; cannot start work before):
 *   https://www.ch.ch/en/foreign-nationals-in-switzerland/working-in-switzerland/
 * - BAZG, moving to Switzerland: procedure (transfer of domicile; used personally ≥ 6 months and continued use; Form 18.44; list of removal goods):
 *   https://www.bazg.admin.ch/en/relocation-import-switzerland-procedure
 * - BAZG Form 18.44 (import within 2 years of transfer of domicile; residence permit, lease/purchase proof):
 *   https://www.bazg.admin.ch/dam/de/sd-web/lokVGdOnQG-l/18_44_uebersiedlungsgut_d.pdf
 * - BLV/FSVO, travelling with dogs, cats and ferrets (chip before rabies vaccination; antibody titration from designated lab;
 *   under 7 months not permitted from rabies-risk countries; FSVO import authorisation for direct flights; airports; red channel):
 *   https://www.blv.admin.ch/blv/en/home/tiere/reisen-mit-heimtieren/hunde-katzen-und-frettchen.html
 * - BLV list of countries by rabies status (India not in groups 1 or 2 → rabies-risk country): https://www.blv.admin.ch/dam/en/sd-web/rGF02-RRaF0f/liste-laender-tollwut-en.pdf
 * - Swissmedic, entering Switzerland with medicinal products (one month's supply, non-narcotic, own use, no certificate; not for third parties):
 *   https://www.swissmedic.ch/swissmedic/en/home/news/focus.html
 * - Swissmedic, travelling with narcotic-containing medicines (max 30 days, certificate): https://www.swissmedic.ch/swissmedic/en/home/humanarzneimittel/besondere-arzneimittelgruppen--ham-/authorised-narcotics/sick-travellers.html
 * - Embassy of India Berne, misc services PDF (Indian marriage/birth certificates: state attestation + MEA apostille): https://www.indembassybern.gov.in/content/MISC-Services-Info.pdf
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
  work: "https://www.eda.admin.ch/countries/india/en/home/visa/entry-ch/work-permits.html",
  visa: "https://www.schweiz-indien.eda.admin.ch/en/national-visa",
  reg: "https://www.ch.ch/en/foreign-nationals-in-switzerland/working-in-switzerland/",
  bazg: "https://www.bazg.admin.ch/en/relocation-import-switzerland-procedure",
  form: "https://www.bazg.admin.ch/dam/de/sd-web/lokVGdOnQG-l/18_44_uebersiedlungsgut_d.pdf",
  pets: "https://www.blv.admin.ch/blv/en/home/tiere/reisen-mit-heimtieren/hunde-katzen-und-frettchen.html",
  rabies: "https://www.blv.admin.ch/dam/en/sd-web/rGF02-RRaF0f/liste-laender-tollwut-en.pdf",
  meds: "https://www.swissmedic.ch/swissmedic/en/home/news/focus.html",
  narc: "https://www.swissmedic.ch/swissmedic/en/home/humanarzneimittel/besondere-arzneimittelgruppen--ham-/authorised-narcotics/sick-travellers.html",
  emb: "https://www.indembassybern.gov.in/content/MISC-Services-Info.pdf",
};

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Moving from India to Switzerland: Checklist"),
    description: tr("Before you leave India: Swiss work permit and D visa, documents to apostille, duty-free household goods (form 18.44), pets, medicines and first steps."),
    alternates: await seoAlternates("/living/moving-from-india"),
  };
}

const A = "text-orange-400 hover:underline";

const STEPS = [
  { name: "Employer gets the permit", text: "Your Swiss employer applies for the work permit to the cantonal authorities. You cannot apply yourself." },
  { name: "Apply for the national D visa", text: "Once the canton approves, apply for a national visa D at the Swiss representation in India with the cantonal authorisation, passport, photo and fee." },
  { name: "Get documents attested and apostilled", text: "Have birth, marriage and degree certificates attested by the state and apostilled by the Ministry of External Affairs before you leave." },
  { name: "Plan your shipment", text: "List the household goods you have used for at least 6 months and prepare BAZG form 18.44 for duty-free import." },
  { name: "Prepare pets early", text: "Microchip, rabies vaccination, antibody test and FSVO import authorisation take months; start at least four months ahead." },
  { name: "Pack medicines wisely", text: "Bring at most one month's supply of personal medicines, and a doctor's certificate for any narcotic-containing medicines." },
  { name: "Register within 14 days", text: "After arrival, register at your commune (Gemeinde) within 14 days. You cannot start work before registering." },
];

const PAGE_FAQS: Faq[] = [
  { q: "Who applies for my Swiss work permit?", a: "Your employer applies to the cantonal immigration and labour market authorities. The Swiss Embassy issues your D visa only after the canton approves." },
  { q: "How long does the D visa take?", a: "The Swiss Embassy in India says to expect one to several months, because the cantonal authorities decide." },
  { q: "Can I ship my household goods duty-free?", a: "Yes, if you move your domicile to Switzerland and you have used the items yourself for at least 6 months and keep using them. Declare them on BAZG form 18.44 when they are imported." },
  { q: "How long after moving can I import my goods?", a: "Form 18.44 states that removal goods must be imported within 2 years of moving your domicile to Switzerland. Later shipments must be declared at the first import." },
  { q: "Can I bring my dog or cat from India?", a: "Yes, but India is a rabies-risk country for Switzerland. Your pet needs a microchip, rabies vaccination, a rabies antibody test from a designated lab and must be at least 7 months old. For direct flights you also need an FSVO import authorisation." },
  { q: "How much medicine can I bring?", a: "Up to one month's supply of non-narcotic medicines for your own use, without a certificate. You cannot bring more for a longer stay or bring medicines for someone else." },
  { q: "Which Indian documents should I apostille?", a: "Birth and marriage certificates (and degree certificates if you need them recognised) should be attested by the state government and apostilled by the Ministry of External Affairs in India, which is much easier to do before you leave." },
  { q: "What do I do in the first weeks?", a: "Register at your commune within 14 days, take out health insurance within 3 months, and open a bank account. Our first 30 days guide has the full order." },
];

export default async function MovingFromIndiaPage() {
  const tr = await getTr();
  const b = (c: React.ReactNode) => <strong style={{ color: "var(--text)" }}>{c}</strong>;
  const ext = (u: string) => (c: React.ReactNode) => <a href={u} target="_blank" rel="noopener noreferrer" className={A}>{c}</a>;
  const int = (p: string) => (c: React.ReactNode) => <Link href={tr.href(p)} className={A}>{c}</Link>;
  return (
    <div>
      <HowToSchema name="How to move from India to Switzerland" steps={STEPS.map((s) => ({ ...s, url: S.bazg }))} />
      <PageHeader
        title={tr("Moving from India to Switzerland")}
        subtitle={tr("A pre-departure checklist: permit and visa, documents, shipping, pets, medicines and money.")}
        badge={tr("Moving Guide")}
        gradient="from-orange-500 to-red-500"
        heroImage="/images/heroes/living-moving-from-india.webp"
        heroImageAlt={tr("Moving from India to Switzerland")}
        breadcrumbs={[{ label: tr("Living in Switzerland"), href: tr.href("/living") }, { label: tr("Moving from India") }]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)" }}>
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("Moving from India to Switzerland starts with your employer: they apply for your work permit, and only after the canton approves can you get a national D visa. Before you fly, get your Indian certificates apostilled, list the household goods you will ship duty-free, and start early if you bring a pet. After arrival, register at your commune within 14 days.")}</p>

        <KeyFacts checked="2026-12-05" facts={[
          { text: "Your <b>employer</b> applies for the work permit; the Swiss Embassy issues the D visa only after cantonal approval.", source: S.work },
          { text: "The Swiss Embassy in India says the visa process takes one to several months.", source: S.visa },
          { text: "Household goods are duty-free if you have used them yourself for <b>at least 6 months</b>; declare them on form 18.44.", source: S.bazg },
          { text: "Removal goods must be imported within <b>2 years</b> of moving your domicile to Switzerland.", source: S.form },
          { text: "India is a rabies-risk country: pets need a chip, rabies vaccine, antibody test and must be at least 7 months old.", source: S.pets },
          { text: "You may bring up to <b>one month's supply</b> of non-narcotic medicines for your own use.", source: S.meds },
          { text: "Register with your commune within <b>14 days</b> of arrival; you cannot start work before that.", source: S.reg },
        ]} />

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Step by step")}</h2>
          <ol className="glass rounded-2xl p-6 space-y-3 list-decimal list-inside">
            {STEPS.map((s) => <li key={s.name}><strong style={{ color: "var(--text)" }}>{tr(s.name)}:</strong> {tr(s.text)}</li>)}
          </ol>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Permit and visa")}</h2>
          <div className="glass rounded-2xl p-6 space-y-3">
            <p>{rich(tr("Indian citizens need a permit to work in Switzerland. The <b>employer</b> submits the application to the cantonal authorities. When the canton approves, you apply for a <b>national visa D</b> at the Swiss representation in India with the cantonal authorisation, your passport, a photo and the fee."), { b })}</p>
            <p>{rich(tr("The Embassy gives no updates during the procedure; ask your employer or the cantonal office. It also warns about fake job offers: you can check a visa authorisation letter by emailing a scan to newdelhi.visa@eda.admin.ch. Sources: <link>work permits</link>, <link2>national visa</link2>."), { link: ext(S.work), link2: ext(S.visa) })}</p>
            <p>{rich(tr("Permit types and renewals are explained in our <link>residence permits guide</link>."), { link: int("/living/permits") })}</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Documents to bring")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-1 list-disc list-inside">
            {[
              "Valid passport with the D visa",
              "Employment contract and the cantonal permit approval",
              "Birth certificates for every family member, attested and apostilled",
              "Marriage certificate, attested and apostilled",
              "Degree certificates and mark sheets, attested if you need them recognised",
              "Indian driving licence (it must be exchanged for a Swiss one within a deadline)",
              "Vaccination records for children, and medical reports and prescriptions",
              "Proof of a rented or bought home in Switzerland (needed for customs)",
            ].map((d) => <li key={d}>{tr(d)}</li>)}
          </ul>
          <p className="mt-3">{rich(tr("The Embassy of India in Berne asks for Indian marriage and birth certificates to be attested by the state government and apostilled by the Ministry of External Affairs. This is much easier to do in India. Source: <link>Embassy of India Berne</link>. For the licence, see <link2>converting your driving licence</link2>."), { link: ext(S.emb), link2: int("/living/driving-license") })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Shipping your household goods")}</h2>
          <div className="glass rounded-2xl p-6 space-y-3">
            <p>{rich(tr("Your household goods enter <b>duty-free</b> as removal goods (Übersiedlungsgut) if you move your domicile to Switzerland, you have used them personally for <b>at least 6 months</b>, and you will keep using them here. Present form 18.44 at the customs office when the goods arrive."), { b })}</p>
            <p>{tr("Attach a list of the goods, your Swiss residence permit and proof that you have rented or bought a home. Customs may ask for more, such as your employment contract. New items you have not used for 6 months are not covered.")}</p>
            <p>{rich(tr("Sources: <link>BAZG, moving to Switzerland</link> and <link2>form 18.44</link2>."), { link: ext(S.bazg), link2: ext(S.form) })}</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Pets")}</h2>
          <div className="glass rounded-2xl p-6 space-y-3">
            <p>{rich(tr("India is not on Switzerland's list of low-risk countries, so the stricter <b>rabies-risk</b> rules apply to dogs, cats and ferrets:"), { b })}</p>
            <ul className="list-disc list-inside space-y-1">
              {[
                "Microchip first, then rabies vaccination (from 12 weeks of age)",
                "Rabies antibody test (titration) from a designated laboratory",
                "Animals under 7 months old cannot enter",
                "For a direct flight, an import authorisation from the FSVO",
                "Arrival only at Zurich, Geneva or Basel airport (unaccompanied: Zurich or Geneva), through the red customs exit",
              ].map((d) => <li key={d}>{tr(d)}</li>)}
            </ul>
            <p>{rich(tr("The process takes months, so start early. Sources: <link>FSVO, travelling with pets</link>, <link2>rabies country list</link2>."), { link: ext(S.pets), link2: ext(S.rabies) })}</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Medicines")}</h2>
          <table className="w-full text-sm">
            <thead><tr style={{ borderBottom: "2px solid var(--border)" }}><th className="text-left py-2 pr-3" style={{ color: "var(--text)" }}>{tr("Type")}</th><th className="text-left py-2" style={{ color: "var(--text)" }}>{tr("Rule")}</th></tr></thead>
            <tbody>
              {[
                ["Ordinary medicines", "Up to one month's supply for your own use, no certificate needed"],
                ["Medicines containing narcotics", "Up to 30 days' treatment, with a certificate from the prescribing doctor or pharmacy"],
                ["Medicines for someone else", "Not allowed"],
                ["Longer treatment", "Get a prescription from a Swiss doctor after arrival"],
              ].map(([t, r]) => (
                <tr key={t} style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3">{tr(t)}</td><td className="py-2">{tr(r)}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3">{rich(tr("Sources: <link>Swissmedic, entering Switzerland with medicines</link>, <link2>Swissmedic, narcotics</link2>."), { link: ext(S.meds), link2: ext(S.narc) })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Money and the first weeks")}</h2>
          <div className="glass rounded-2xl p-6 space-y-3">
            <p>{rich(tr("Plan cash for a rent deposit and your first month's costs before your first Swiss salary arrives. See <link>finding a flat</link> and <link2>banking</link2>."), { link: int("/living/housing"), link2: int("/living/banking") })}</p>
            <p>{rich(tr("Once you arrive, follow our <link>first 30 days checklist</link>: commune registration, health insurance within 3 months, bank account and phone."), { link: int("/living/first-30-days") })}</p>
          </div>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS.map((f) => ({ ...f, q: tr(f.q), a: tr(f.a) }))} />
      <RelatedGuides paths={["/living/first-30-days", "/living/permits", "/living/housing", "/living/krankenkasse", "/living/welcome", "/living/driving-license"]} />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 text-sm">
        <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Sources")}</h2>
        <ul className="space-y-1 list-disc list-inside" style={{ color: "var(--text-2)" }}>
          {Object.values(S).map((u) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className={A}>{u.replace(/^https:\/\/(www\.)?/, "").slice(0, 70)}</a></li>)}
        </ul>
      </section>
    </div>
  );
}
