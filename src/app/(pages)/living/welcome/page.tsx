/*
 * Sources (checked 28 November 2026):
 * - https://www.ch.ch/en/housing/moving/notification-of-departure-and-registration/ (register within 14 days; moving within CH)
 * - https://www.stadt-zuerich.ch/de/lebenslagen/neu-in-zuerich/zuzug-ausland/willkommen.html (Zurich: register within 14 days, appointment)
 * - https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland (3 months, backdated, late = surcharge)
 * - https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/ (permit renewal window)
 * - https://www.sbb.ch/en/offers/half-fare-travelcard (Half Fare CHF 190 → 195 from 13 Dec 2026; youth CHF 120)
 * - https://www.serafe.ch/en/ (radio/TV fee CHF 335/household; CHF 312 planned from 1 Jan 2027)
 * - https://www.indembassybern.gov.in/page/contact-us/ (Embassy address, consular phone)
 * - https://www.indembassybern.gov.in/page/registration-of-nris-and-overseas-citizens-of-india/
 */
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";

export const metadata: Metadata = {
  title: "Welcome to Switzerland — First Steps for Indians",
  description: "Arriving in Switzerland from India? Register at your commune within 14 days, get health insurance within 3 months, open a bank account, SIM card and transport pass.",
  alternates: { canonical: "https://indiaspora.ch/living/welcome" },
  openGraph: {
    title: "Welcome to Switzerland — First Steps for Indians",
    description: "Step-by-step arrival guide: commune registration, health insurance, bank account, SIM card, transport and the Indian Embassy.",
  },
};

const IN_SHORT = [
  "Register at your commune (Gemeinde / commune) — generally within 14 days of moving in.",
  "Take out Swiss basic health insurance within 3 months of arrival; on time, cover is backdated to your arrival.",
  "Open a Swiss bank account and get a Swiss SIM — you will need both for salary, rent and most apps.",
  "Budget for the household radio/TV fee (Serafe): CHF 335 per household per year, planned CHF 312 from 2027.",
  "A Half Fare Travelcard costs CHF 190 (CHF 195 from 13 December 2026) and halves most fares.",
];

const steps = [
  {
    step: "1",
    url: "https://www.ch.ch/en/housing/moving/notification-of-departure-and-registration/",
    title: "Register at your commune (within 14 days)",
    description:
      "Register at the residents' office of your new commune — generally within 14 days of moving in. In the city of Zurich you book an appointment at the Personenmeldeamt. Bring your passport, your rental contract and the documents your commune lists (check its website). Non-EU nationals such as Indians receive their residence permit card through the cantonal migration office after registration.",
    icon: "🏛️",
  },
  {
    step: "2",
    url: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland",
    title: "Get health insurance (within 3 months)",
    description:
      "Everyone living in Switzerland must take out basic health insurance within three months of arriving — each family member individually. If you enrol on time, cover and premiums start from your arrival date. If you are late, cover only starts on enrolment and you pay a surcharge. Compare premiums on the official priminfo.ch calculator. Full guide: Krankenkasse page.",
    icon: "🏥",
  },
  {
    step: "3",
    url: "/living/banking",
    title: "Open a bank account",
    description:
      "You'll need a Swiss account (IBAN) for salary, rent and bills. Digital banks and traditional banks both serve residents — compare account fees and requirements on each bank's own website. See our banking guide.",
    icon: "🏦",
  },
  {
    step: "4",
    url: "https://www.serafe.ch/en/",
    title: "Know the radio/TV fee (Serafe)",
    description:
      "Every private household pays one radio/TV fee to Serafe: currently CHF 335 per year. The Federal Council plans to cut it to CHF 312 from 1 January 2027. If your address or household members on the invoice are wrong, contact your commune's residents' office.",
    icon: "📺",
  },
  {
    step: "5",
    url: "https://www.sbb.ch/en/offers/half-fare-travelcard",
    title: "Set up your transport pass",
    description:
      "The Half Fare Travelcard costs CHF 190 for adults (CHF 195 from 13 December 2026) and CHF 120 for 16–24-year-olds. It halves most train, bus, tram and boat fares. See our transport guide for GA and local passes.",
    icon: "🚆",
  },
  {
    step: "6",
    url: "https://www.indembassybern.gov.in/page/registration-of-nris-and-overseas-citizens-of-india/",
    title: "Register with the Indian Embassy",
    description:
      "The Embassy of India in Berne (Kirchenfeldstrasse 28, CH-3005 Berne) offers online registration for NRIs and OCI holders, so you can receive consular updates and help in emergencies.",
    icon: "🇮🇳",
  },
];

const ALREADY_HERE = [
  { title: "Moving within Switzerland", text: "Deregister at your old commune and register at the new one — generally within 14 days. Many communes support the online eMovingCH service (18+ only).", href: "https://www.ch.ch/en/housing/moving/notification-of-departure-and-registration/" },
  { title: "Renewing your permit card", text: "Apply to your cantonal migration authority no earlier than three months and no later than two weeks before the permit expires.", href: "https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/" },
  { title: "Switching health insurer", text: "Your cancellation must reach your insurer by 30 November to switch from 1 January.", href: "https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" },
];

const RESOURCES: { group: string; items: { name: string; what: string; href: string }[] }[] = [
  { group: "Official information", items: [
    { name: "ch.ch — Registering and deregistering", what: "Federal portal: when and how to register at your commune", href: "https://www.ch.ch/en/housing/moving/notification-of-departure-and-registration/" },
    { name: "ch.ch — Residence permits", what: "Permit types, application and renewal", href: "https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/" },
    { name: "State Secretariat for Migration (SEM)", what: "Federal rules on entry, stay and work permits", href: "https://www.sem.admin.ch/en" },
    { name: "FOPH — Compulsory health insurance", what: "Who must insure, the 3-month rule, late enrolment", href: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland" },
    { name: "AHV/IV information office", what: "Swiss old-age and social insurance explained", href: "https://www.ahv-iv.ch/en/" },
  ] },
  { group: "Tools & calculators", items: [
    { name: "priminfo.ch", what: "Official FOPH health-insurance premium calculator", href: "https://www.priminfo.admin.ch/en/praemien" },
    { name: "SBB Half Fare Travelcard", what: "Prices and purchase of the Half Fare card", href: "https://www.sbb.ch/en/offers/half-fare-travelcard" },
  ] },
  { group: "Forms & how to apply", items: [
    { name: "Serafe", what: "Radio/TV household fee: invoices and questions", href: "https://www.serafe.ch/en/" },
    { name: "Embassy of India — NRI/OCI registration", what: "Register as an Indian living in Switzerland", href: "https://www.indembassybern.gov.in/page/registration-of-nris-and-overseas-citizens-of-india/" },
  ] },
  { group: "Contacts by canton / city", items: [
    { name: "Zurich — Arriving from abroad", what: "City of Zurich registration (Personenmeldeamt)", href: "https://www.stadt-zuerich.ch/de/lebenslagen/neu-in-zuerich/zuzug-ausland/willkommen.html" },
    { name: "Zurich — Cantonal migration office", what: "Permits for the canton of Zurich", href: "https://www.zh.ch/de/sicherheitsdirektion/migrationsamt.html" },
    { name: "Geneva — OCPM", what: "Office cantonal de la population et des migrations", href: "https://www.ge.ch/organisation/office-cantonal-population-migrations" },
    { name: "Basel-Stadt — Einwohneramt", what: "Residents' office and migration, canton Basel-Stadt", href: "https://www.bdm.bs.ch/Einwohneramt.html" },
    { name: "Bern — City of Bern", what: "City services including residents' registration", href: "https://www.bern.ch/" },
    { name: "Vaud — Population étrangère", what: "Permits and foreign residents, canton of Vaud", href: "https://www.vd.ch/population/population-etrangere" },
  ] },
  { group: "Help & advice", items: [
    { name: "Embassy of India, Berne — Contact", what: "Consular help, emergency numbers", href: "https://www.indembassybern.gov.in/page/contact-us/" },
    { name: "Stiftung für Konsumentenschutz", what: "Swiss consumer protection advice", href: "https://www.konsumentenschutz.ch/" },
  ] },
];

const PAGE_FAQS: Faq[] = [
  { q: "How soon must I register after arriving in Switzerland?", a: "Generally within 14 days of moving in, at the residents' office of your commune. Some cities, such as Zurich, require an appointment for people arriving from abroad.", links: [{ label: "First 30 days checklist", href: "/living/first-30-days" }] },
  { q: "When do I need health insurance?", a: "Within three months of arrival. If you enrol on time, cover is backdated to your arrival date; if you enrol late, cover starts later and you pay a surcharge.", links: [{ label: "Krankenkasse guide", href: "/living/krankenkasse" }] },
  { q: "Do I have to pay the Serafe radio/TV fee?", a: "Yes, one fee per private household: CHF 335 per year currently, with a planned reduction to CHF 312 from 1 January 2027." },
  { q: "Is household or liability insurance compulsory?", a: "Rules and landlord expectations vary; read our insurance guide before signing a lease.", links: [{ label: "Insurance guide", href: "/living/insurance" }] },
  { q: "How do I renew my permit card?", a: "Apply to your cantonal migration authority between three months and two weeks before it expires." },
  { q: "Where can Indians get consular help?", a: "The Embassy of India in Berne, Kirchenfeldstrasse 28, CH-3005 Berne. Consular phone +41 31 350 1130 (09:00–17:30 on working days)." },
];

const linkCls = "text-green-400 hover:underline";

export default function WelcomePage() {
  return (
    <div>
      <PageHeader
        title="Welcome to Switzerland"
        subtitle="Your first weeks in Switzerland can feel overwhelming. This step-by-step guide covers everything you need to do to settle in smoothly."
        badge="Getting Started"
        gradient="from-green-500 to-emerald-500"
        heroImage="/images/heroes/living-welcome.webp"
        heroImageAlt="Welcome guide for Indians in Switzerland"
        heroImagePosition="center 45%"
        breadcrumbs={[
          { label: "Living in Switzerland", href: "/living" },
          { label: "Welcome Guide" },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <div className="glass rounded-2xl p-6 border border-green-500/30">
          <h2 className="text-lg font-bold mb-3 text-green-400">In short</h2>
          <ul className="space-y-2 text-sm" style={{ color: "var(--text)" }}>
            {IN_SHORT.map((b) => (<li key={b} className="flex gap-2"><span className="text-green-400">•</span>{b}</li>))}
          </ul>
        </div>

        <section>
          <h2 className="text-2xl font-bold mb-8" style={{ color: "var(--text)" }}>Your First 6 Steps</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {steps.map((s) => (
              <a key={s.step} href={s.url} {...(s.url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="glass card-hover rounded-2xl p-6 block group">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-lg flex-shrink-0">
                    {s.icon}
                  </div>
                  <div>
                    <p className="text-xs text-green-400 font-medium mb-1">Step {s.step}</p>
                    <h3 className="text-base font-semibold mb-2 group-hover:text-green-400 transition-colors" style={{ color: "var(--text)" }}>{s.title}</h3>
                    <p className="text-sm" style={{ color: "var(--text-2)" }}>{s.description}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>Next steps for settling in</h2>
          <div className="glass rounded-2xl p-6">
            <ul className="space-y-3 text-sm" style={{ color: "var(--text)" }}>
              <li className="flex gap-3"><span className="text-green-400">✓</span><span>Day-by-day checklist: <Link href="/living/first-30-days" className={linkCls}>First 30 days</Link></span></li>
              <li className="flex gap-3"><span className="text-green-400">✓</span><span>Finding a flat and your rights as a tenant: <Link href="/living/housing" className={linkCls}>Housing</Link></span></li>
              <li className="flex gap-3"><span className="text-green-400">✓</span><span>Household contents and liability insurance: <Link href="/living/insurance" className={linkCls}>Insurance</Link></span></li>
              <li className="flex gap-3"><span className="text-green-400">✓</span><span>Moving with children (school, childcare, allowances): <Link href="/living/family" className={linkCls}>Family</Link></span></li>
              <li className="flex gap-3"><span className="text-green-400">✓</span><span>Permits and renewals: <Link href="/living/permits" className={linkCls}>Permits</Link> · Taxes: <Link href="/living/taxes" className={linkCls}>Taxes</Link></span></li>
              <li className="flex gap-3"><span className="text-green-400">✓</span><span>Waste and recycling rules in your commune: <Link href="/living/recycling" className={linkCls}>Recycling</Link></span></li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>Already living here?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ALREADY_HERE.map((a) => (
              <a key={a.title} href={a.href} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-2xl p-5 block">
                <h3 className="text-sm font-semibold mb-2 text-green-400">{a.title}</h3>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{a.text}</p>
              </a>
            ))}
          </div>
        </section>

        <div className="glass rounded-2xl p-6 border border-green-500/20">
          <h3 className="text-base font-semibold text-green-400 mb-2">Embassy of India, Berne</h3>
          <div className="text-sm" style={{ color: "var(--text-2)" }}>
            <p>Kirchenfeldstrasse 28, CH-3005 Berne</p>
            <p>Consular: +41 31 350 1130 (09:00–17:30, working days)</p>
            <a href="https://www.indembassybern.gov.in/page/contact-us/" target="_blank" rel="noopener noreferrer" className={linkCls}>indembassybern.gov.in — contact</a>
          </div>
        </div>

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>Useful resources</h2>
          <div className="space-y-6">
            {RESOURCES.map((g) => (
              <div key={g.group}>
                <h3 className="text-sm font-bold uppercase tracking-wide mb-3 text-green-400">{g.group}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {g.items.map((r) => (
                    <a key={r.href} href={r.href} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-xl p-4 block">
                      <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>{r.name} ↗</p>
                      <p className="text-xs" style={{ color: "var(--text-3)" }}>{r.what}</p>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="glass rounded-2xl p-6 text-xs" style={{ color: "var(--text-3)" }}>
          <h2 className="text-sm font-bold mb-2" style={{ color: "var(--text)" }}>Official sources</h2>
          <ul className="space-y-1 break-all">
            <li><a className={linkCls} href="https://www.ch.ch/en/housing/moving/notification-of-departure-and-registration/" target="_blank" rel="noopener noreferrer">ch.ch — Notification of departure and registration</a></li>
            <li><a className={linkCls} href="https://www.stadt-zuerich.ch/de/lebenslagen/neu-in-zuerich/zuzug-ausland/willkommen.html" target="_blank" rel="noopener noreferrer">Stadt Zürich — Zuzug aus dem Ausland</a></li>
            <li><a className={linkCls} href="https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland" target="_blank" rel="noopener noreferrer">FOPH — Requirement to obtain insurance</a></li>
            <li><a className={linkCls} href="https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" target="_blank" rel="noopener noreferrer">FOPH — Prämien und Kosten FAQ</a></li>
            <li><a className={linkCls} href="https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/" target="_blank" rel="noopener noreferrer">ch.ch — Residence permits</a></li>
            <li><a className={linkCls} href="https://www.sbb.ch/en/offers/half-fare-travelcard" target="_blank" rel="noopener noreferrer">SBB — Half Fare Travelcard</a></li>
            <li><a className={linkCls} href="https://www.serafe.ch/en/" target="_blank" rel="noopener noreferrer">Serafe</a></li>
            <li><a className={linkCls} href="https://www.indembassybern.gov.in/page/contact-us/" target="_blank" rel="noopener noreferrer">Embassy of India, Berne — Contact</a></li>
          </ul>
          <p className="mt-3">Information checked 28 November 2026.</p>
        </div>
      </div>
    </div>
  );
}
