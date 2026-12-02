/*
 * Sources (checked 28 November 2026):
 * https://www.schweiz-indien.eda.admin.ch/en/visa-entry-to-and-residence-in-switzerland
 * https://www.sem.admin.ch/sem/en/home/themen/einreise/visumantragsformular.html
 * https://www.ch.ch/en/entering-switzerland-visa/
 * https://www.stadt-zuerich.ch/de/lebenslagen/einwohner-services/umziehen-melden/verpflichtungserklaerung.html
 * https://www.bern.ch/themen/auslanderinnen-und-auslander/einreise-und-aufenthalt/visum-und-verpflichtungserklaerung
 * https://www.ge.ch/en/apply-return-visa-visa-extension/visa-extension
 * https://www.sem.admin.ch/sem/en/home/sem/kontakt.html
 * https://visa.vfsglobal.com/one-pager/switzerland/india/english/
 */
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import { getTr } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Indian Parents Visiting Switzerland: Schengen Visa, Guarantee & Insurance"),
    description: tr("Schengen visa for Indian parents: VFS application, 90/180-day rule, host guarantee (Verpflichtungserklärung) in Zurich and Bern, EUR 30,000 insurance and extensions."),
    keywords: ["Indian parents visiting Switzerland", "Schengen visa parents India", "Verpflichtungserklärung Zurich", "visitor insurance Switzerland 30000", "VFS Switzerland India", "extend Schengen visa Switzerland"],
    alternates: { canonical: "https://indiaspora.ch/living/parents-visiting" },
    openGraph: {
      title: tr("Indian Parents Visiting Switzerland: Schengen Visa Guide"),
      description: tr("VFS application, host guarantee, insurance, 90/180 rule and extensions."),
    },
  };
}

const SRC = {
  eda: "https://www.schweiz-indien.eda.admin.ch/en/visa-entry-to-and-residence-in-switzerland",
  vfs: "https://visa.vfsglobal.com/one-pager/switzerland/india/english/",
  semForm: "https://www.sem.admin.ch/sem/en/home/themen/einreise/visumantragsformular.html",
  chch: "https://www.ch.ch/en/entering-switzerland-visa/",
  zhVE: "https://www.stadt-zuerich.ch/de/lebenslagen/einwohner-services/umziehen-melden/verpflichtungserklaerung.html",
  beVE: "https://www.bern.ch/themen/auslanderinnen-und-auslander/einreise-und-aufenthalt/visum-und-verpflichtungserklaerung",
  geExt: "https://www.ge.ch/en/apply-return-visa-visa-extension/visa-extension",
  semContact: "https://www.sem.admin.ch/sem/en/home/sem/kontakt.html",
};

const PAGE_FAQS: Faq[] = [
  { q: "How long can my parents stay?", a: "A Schengen visa (type C) allows up to 90 days within any 180-day period, for Switzerland and the Schengen area together." },
  { q: "Where do my parents apply?", a: "At a VFS Global centre in India (Delhi, Ahmedabad, Bangalore, Hyderabad, Lucknow, Jalandhar, Jaipur, Chandigarh, Kolkata, Cochin, Mumbai, Chennai or Pune). The Embassy of Switzerland in New Delhi processes all applications." },
  { q: "How early can they apply, and how long does it take?", a: "Not earlier than 6 months before entry. Processing is normally 10 to 15 working days after submission at VFS, according to the Swiss Embassy in India." },
  { q: "Do I have to sign a guarantee (Verpflichtungserklärung)?", a: "Only if the Swiss mission asks for it. The mission gives the form to your parents during the visa process; you cannot download it in advance. In the City of Zurich you guarantee CHF 30,000 and pay CHF 60; in the City of Bern the fee is CHF 50." },
  { q: "How much travel insurance do they need?", a: "Cover of at least EUR 30,000 (or the CHF equivalent) for illness and accident for the whole stay, per the City of Bern checklist. Zurich notes that the mission may ask for CHF 50,000 cover." },
  { q: "Can the visa be extended if a parent falls ill?", a: "Only in exceptional cases: force majeure, humanitarian reasons (such as serious, sudden illness) or important personal reasons. Apply to the cantonal migration office before the visa expires (example: Geneva OCPM)." },
  { q: "What about doctor visits during the stay?", a: "Their travel insurance must cover illness and accident for the entire stay, so keep the policy with you." },
];

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }} className="hover:underline">{children}</a>;
}

const resources: { group: string; items: { name: string; what: string; url: string }[] }[] = [
  { group: "Official information", items: [
    { name: "Embassy of Switzerland in India: Visa", what: "Where and when Indians apply, processing time, contact", url: SRC.eda },
    { name: "SEM: Schengen visa application form", what: "Official form in English–German or English–French", url: SRC.semForm },
    { name: "ch.ch: Entering Switzerland", what: "Federal portal on visas and entry", url: SRC.chch },
  ] },
  { group: "Forms & how to apply", items: [
    { name: "VFS Global: Switzerland in India", what: "Appointments, checklists, service fee", url: SRC.vfs },
    { name: "City of Zurich: Verpflichtungserklärung", what: "Host guarantee: CHF 30,000, CHF 60 fee, documents", url: SRC.zhVE },
    { name: "City of Bern: Visa & guarantee", what: "CHF 50 fee, checklist, insurance minimum", url: SRC.beVE },
  ] },
  { group: "During the stay", items: [
    { name: "Geneva OCPM: Visa extension", what: "When and how an extension is possible", url: SRC.geExt },
    { name: "SEM: Contacts", what: "Points you to the competent cantonal migration office", url: SRC.semContact },
  ] },
  { group: "Community", items: [
    { name: "IAGZ", what: "Indian Association Greater Zurich, community events", url: "https://iagz.ch" },
    { name: "Embassy of India, Berne", what: "Community and consular information", url: "https://www.indembassybern.gov.in" },
  ] },
];

export default async function ParentsVisitingPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader
        title={tr("Your Parents Visiting Switzerland")}
        subtitle={tr("Schengen visa, host guarantee, travel insurance and what to do if they need to stay longer.")}
        badge={tr("Parents Visiting")}
        gradient="from-rose-500 to-pink-600"
        heroImage="/images/heroes/living-parents-visiting.webp"
        heroImageAlt={tr("Indian parents visiting Switzerland travel guide")}
        heroImagePosition="center 35%"
        breadcrumbs={[
          { label: tr("Living"), href: tr.href("/living") },
          { label: tr("Parents Visiting") },
        ]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm">
        <section className="glass rounded-2xl p-6 border border-rose-500/30">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr("In short")}</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>{tr("• Indian parents need a")}{" "}<strong>{tr("Schengen visa")}</strong>{tr(": max.")}{" "}<strong>{tr("90 days in any 180")}</strong> (<A href={SRC.zhVE}>{tr("City of Zurich")}</A>).</li>
            <li>{tr("• They apply via")}{" "}<strong>{tr("VFS")}</strong>{" "}{tr("in India, not earlier than 6 months before travel; processing 10–15 working days (")}<A href={SRC.eda}>{tr("Swiss Embassy")}</A>).</li>
            <li>{tr("• If the mission asks, you sign a")}{" "}<strong>{tr("Verpflichtungserklärung")}</strong>{" "}{tr("(Zurich: CHF 30,000 guarantee, CHF 60 fee).")}</li>
            <li>{tr("• Travel insurance: at least")}{" "}<strong>{tr("EUR 30,000")}</strong>{" "}{tr("for illness and accident, whole stay (")}<A href={SRC.beVE}>{tr("City of Bern")}</A>).</li>
            <li>{tr("• Extensions only for force majeure, humanitarian or serious personal reasons (")}<A href={SRC.geExt}>{tr("Geneva")}</A>).</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Step by step")}</h2>
          <ol className="space-y-3">
            {[
              "Agree dates. Count the 90 days across all Schengen countries your parents will visit.",
              "Write an invitation letter (relationship, dates, address, who pays) and send copies of your permit and passport.",
              "Your parents book a VFS appointment and submit the application, not earlier than 6 months before entry. They must have lived in India for at least the last six months.",
              "If the Swiss mission requires a guarantee, it hands your parents the Verpflichtungserklärung. They fill it in and send it to you.",
              "You sign it and submit it with your documents at your commune (Zurich: Personenmeldeamt, Stadthaus; Bern: Service-Center). The office checks it and forwards it.",
              "Your parents buy travel insurance covering the whole stay and the Schengen area.",
              "The Embassy in New Delhi decides. Check status with VFS.",
            ].map((t, i) => (
              <li key={i} className="glass rounded-xl p-4 flex gap-3" style={{ color: "var(--text-2)" }}>
                <span className="shrink-0 w-7 h-7 rounded-full bg-rose-500/20 text-rose-400 font-bold flex items-center justify-center">{i + 1}</span>
                <span>{tr(t)}</span>
              </li>
            ))}
          </ol>
          <p className="mt-2 text-xs" style={{ color: "var(--text-3)" }}>{tr("Sources:")}{" "}<A href={SRC.eda}>{tr("Swiss Embassy in India")}</A>, <A href={SRC.zhVE}>{tr("City of Zurich")}</A>, <A href={SRC.beVE}>{tr("City of Bern")}</A>.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Host guarantee: Zurich vs Bern")}</h2>
          <div className="glass rounded-2xl p-2" style={{ overflowX: "auto" }}>
            <table className="w-full text-left" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead><tr style={{ color: "var(--text)" }}><th className="p-3"></th><th className="p-3">{tr("City of Zurich")}</th><th className="p-3">{tr("City of Bern")}</th></tr></thead>
              <tbody style={{ color: "var(--text-2)" }}>
                <tr className="border-t" style={{ borderColor: "var(--border)" }}><td className="p-3 font-medium">{tr("Fee")}</td><td className="p-3">{tr("CHF 60")}</td><td className="p-3">{tr("CHF 50")}</td></tr>
                <tr className="border-t" style={{ borderColor: "var(--border)" }}><td className="p-3 font-medium">{tr("Guarantee")}</td><td className="p-3">{tr("CHF 30,000")}</td><td className="p-3">{tr("Financial guarantee (amount not stated)")}</td></tr>
                <tr className="border-t" style={{ borderColor: "var(--border)" }}><td className="p-3 font-medium">{tr("Income / funds")}</td><td className="p-3">{tr("Payslips or bank statements, last 3 months: gross CHF 4,000/month or assets CHF 30,000")}</td><td className="p-3">{tr("Payslips last 3 months; bank statements last 90 days")}</td></tr>
                <tr className="border-t" style={{ borderColor: "var(--border)" }}><td className="p-3 font-medium">{tr("Debt register extract")}</td><td className="p-3">{tr("Last 2 years, max. 1 month old")}</td><td className="p-3">{tr("Max. 3 months old")}</td></tr>
                <tr className="border-t" style={{ borderColor: "var(--border)" }}><td className="p-3 font-medium">{tr("Insurance")}</td><td className="p-3">{tr("If the mission asks: min. CHF 50,000")}</td><td className="p-3">{tr("Min. EUR 30,000 or CHF equivalent, per person")}</td></tr>
                <tr className="border-t" style={{ borderColor: "var(--border)" }}><td className="p-3 font-medium">{tr("Where")}</td><td className="p-3">{tr("Personenmeldeamt Zürich Süd (Stadthaus), no appointment")}</td><td className="p-3">{tr("Service-Center Stadt Bern")}</td></tr>
              </tbody>
            </table>
            <p className="p-3 text-xs" style={{ color: "var(--text-3)" }}>{tr("Sources:")}{" "}<A href={SRC.zhVE}>stadt-zuerich.ch</A>, <A href={SRC.beVE}>bern.ch</A>{tr(". Other communes have their own rules: ask your Gemeinde.")}</p>
          </div>
        </section>

        <section className="glass rounded-2xl p-6 border border-amber-500/20">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Health care for visiting parents")}</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>{tr("• Travel insurance must cover illness and accident for the whole stay (")}<A href={SRC.beVE}>{tr("Bern")}</A>{tr("). Declare pre-existing conditions when buying it and check exclusions.")}</li>
            <li>{tr("• Bring enough regular medicines and the prescriptions, with generic names.")}</li>
          </ul>
        </section>

        <section className="glass rounded-2xl p-6 border border-sky-500/20">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Already living here? Repeat visits")}</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>{tr("• Track the 90/180 days from earlier trips before booking the next one.")}</li>
            <li>{tr("• Each new Verpflichtungserklärung needs fresh documents (debt extract max. 1 month old in Zurich).")}</li>
            <li>{tr("• If a parent becomes ill and cannot fly, apply for an extension at the cantonal migration office before the visa expires (")}<A href={SRC.geExt}>{tr("Geneva example")}</A>).</li>
          </ul>
        </section>

        <section className="glass rounded-2xl p-6 border border-red-500/20">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Common mistakes to avoid")}</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>{tr("• Searching online for the Verpflichtungserklärung form: it is only issued by the mission during the visa process.")}</li>
            <li>{tr("• Applying more than 6 months before travel.")}</li>
            <li>{tr("• Insurance that does not cover the full stay or the whole Schengen area.")}</li>
            <li>{tr("• Staying beyond 90 days in 180 without an approved extension.")}</li>
          </ul>
        </section>

        <section className="glass rounded-2xl p-6 border border-orange-500/20" style={{ color: "var(--text-2)" }}>
          <h2 className="text-lg font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Keeping parents connected")}</h2>
          <p>{tr("Weekdays can feel long while you work. Community associations such as")}{" "}<A href="https://iagz.ch">{tr("IAGZ")}</A>{" "}{tr("run events, and temples and cultural centres welcome visitors. See")}{" "}<Link href={tr.href("/community/associations")} style={{ color: "var(--in)" }}>{tr("associations")}</Link>{" "}{tr("and")}{" "}<Link href={tr.href("/community/spiritual")} style={{ color: "var(--in)" }}>{tr("temples & spiritual centres")}</Link>.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Useful resources")}</h2>
          <div className="space-y-4">
            {resources.map((g) => (
              <div key={g.group} className="glass rounded-2xl p-5">
                <h3 className="font-semibold text-rose-400 mb-3">{tr(g.group)}</h3>
                <ul className="space-y-2">
                  {g.items.map((r) => (<li key={r.url} style={{ color: "var(--text-2)" }}><A href={r.url}>{tr(r.name)}</A> — {tr(r.what)}</li>))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 text-sm">
        <p className="mt-3">{tr("Related:")}{" "}<Link href={tr.href("/living/family")} style={{ color: "var(--in)" }}>{tr("Family")}</Link> · <Link href={tr.href("/living/insurance")} style={{ color: "var(--in)" }}>{tr("Insurance")}</Link> · <Link href={tr.href("/living/permits")} style={{ color: "var(--in)" }}>{tr("Permits")}</Link></p>
      </div>
    </div>
  );
}
