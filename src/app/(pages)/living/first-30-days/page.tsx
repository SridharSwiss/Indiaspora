/*
 * Sources (checked 28 November 2026):
 * - https://www.ch.ch/en/housing/moving/notification-of-departure-and-registration/ (register within 14 days; eMovingCH 18+)
 * - https://www.stadt-zuerich.ch/de/lebenslagen/neu-in-zuerich/zuzug-ausland/willkommen.html (Zurich: 14 days, appointment at Personenmeldeamt)
 * - https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland (3 months, backdated, surcharge if late, each family member)
 * - https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/ (permit renewal 3 months – 2 weeks before expiry)
 * - https://www.ch.ch/en/documents-and-register-extracts/driving-licence/exchanging-your-driving-licence/ (foreign licence 12 months)
 * - https://www.sbb.ch/en/offers/half-fare-travelcard (CHF 190 → 195 from 13 Dec 2026; youth CHF 120)
 * - https://www.serafe.ch/en/ (CHF 335/household; CHF 312 planned from 2027)
 */
import GuideVideo from "@/components/guide/GuideVideo";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import { rich } from "@/lib/i18n/rich";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import { getTr, seoAlternates } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("First 30 Days in Switzerland: Indian Checklist"),
    description: tr("Checklist for Indians arriving in Switzerland: register at the commune within 14 days, health insurance within 3 months, bank, SIM, Serafe fee and transport."),
    keywords: ["first 30 days Switzerland Indian", "Gemeinde registration Switzerland", "Swiss SIM card new arrival", "health insurance Switzerland new expat", "Swiss bank account Indian passport", "register Switzerland new arrival", "Serafe fee newcomer", "Day 1 Switzerland checklist Indian"],
    alternates: await seoAlternates("/living/first-30-days"),
    openGraph: { images: ["/opengraph-image.jpg"],
      title: tr("First 30 Days in Switzerland: Indian Checklist"),
      description: tr("Step-by-step checklist for your first month in Switzerland as an Indian expat."),
    },
  };
}

const IN_SHORT = [
  "Within 14 days: register at your commune's residents' office (Zurich city: by appointment).",
  "After registering, the cantonal migration office issues your residence permit card.",
  "Within 3 months: basic health insurance for every family member — on time means cover from your arrival date.",
  "Week 1–2: Swiss SIM card and Swiss bank account (needed for salary, rent, TWINT).",
  "Expect the Serafe radio/TV fee: CHF 335 per household per year (planned CHF 312 from 2027).",
  "Within 12 months: exchange your Indian driving licence if you want to keep driving.",
];

type Task = { task: string; detail: string; swissTerm: string; href?: string };

const checklist: { week: string; color: string; tasks: Task[] }[] = [
  {
    week: "Days 1–3",
    color: "bg-red-500/15 text-red-400 border-red-500/20",
    tasks: [
      { task: "Get a Swiss SIM card", detail: "Buy a prepaid or subscription SIM from a Swiss mobile operator (shop or online) — bring your passport. Many Swiss services send SMS codes to a Swiss number.", swissTerm: "Prepaid SIM / Handy-Abo" },
      { task: "Book your commune registration appointment", detail: "Some cities, e.g. Zurich, require an appointment for people arriving from abroad. Book early so you stay within 14 days.", swissTerm: "Termin Personenmeldeamt", href: "https://www.stadt-zuerich.ch/de/lebenslagen/neu-in-zuerich/zuzug-ausland/willkommen.html" },
      { task: "Learn your commune's waste rules", detail: "Many communes require official fee-paid bags and have collection calendars. Check your commune's website.", swissTerm: "Kehrichtsack / Entsorgung", href: "/living/recycling" },
      { task: "Find Indian groceries nearby", detail: "See our verified list of Indian grocery stores by city.", swissTerm: "Indischer Lebensmittelladen", href: "/food/grocery" },
    ],
  },
  {
    week: "Days 4–14",
    color: "bg-orange-500/15 text-orange-400 border-orange-500/20",
    tasks: [
      { task: "Register at the commune (Anmeldung)", detail: "Mandatory, generally within 14 days of moving in. Bring your passport, rental contract and the documents listed by your commune. Arrivals from abroad cannot use eMovingCH — go in person.", swissTerm: "Anmeldung / Contrôle des habitants", href: "https://www.ch.ch/en/housing/moving/notification-of-departure-and-registration/" },
      { task: "Residence permit card", detail: "As a non-EU national, your permit card is issued by the cantonal migration office after registration. Keep your passport and registration confirmation until it arrives.", swissTerm: "Ausländerausweis / Permis", href: "/living/permits" },
      { task: "Open a Swiss bank account", detail: "Compare digital and traditional banks; each lists its documents and fees on its own website. You need a Swiss IBAN for salary and rent deposit.", swissTerm: "Bankkonto eröffnen", href: "/living/banking" },
      { task: "Get a transport pass", detail: "Half Fare Travelcard: CHF 190 adults (CHF 195 from 13 December 2026), CHF 120 for ages 16–24.", swissTerm: "Halbtax / GA", href: "/living/transport" },
    ],
  },
  {
    week: "Days 15–30",
    color: "bg-blue-500/15 text-blue-400 border-blue-500/20",
    tasks: [
      { task: "Choose health insurance (Krankenkasse)", detail: "Deadline: 3 months after arrival, but doing it now avoids surprise bills. Each family member needs a policy. Compare on priminfo.ch.", swissTerm: "Krankenkasse / Grundversicherung", href: "/living/krankenkasse" },
      { task: "Household and liability insurance", detail: "Not part of health insurance — read our guide before you sign or move in.", swissTerm: "Hausrat / Privathaftpflicht", href: "/living/insurance" },
      { task: "Serafe radio/TV fee", detail: "One fee per household: CHF 335/year now, planned CHF 312 from 1 January 2027. Wrong address or household members on the invoice? Contact your commune.", swissTerm: "Serafe / Haushaltabgabe", href: "https://www.serafe.ch/en/" },
      { task: "Kids: school and childcare", detail: "Contact your commune's school administration. Our family guide covers school entry, childcare and family allowances.", swissTerm: "Schulanmeldung / Kita", href: "/living/family" },
    ],
  },
  {
    week: "Before Month 3 – Month 12",
    color: "bg-purple-500/15 text-purple-400 border-purple-500/20",
    tasks: [
      { task: "Health insurance deadline (3 months)", detail: "Enrol late and cover only starts on enrolment, plus a surcharge.", swissTerm: "Versicherungspflicht", href: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland" },
      { task: "Exchange your Indian driving licence (12 months)", detail: "You may drive with a foreign licence for 12 months after moving here; for most non-EU licences a driving test is required for the exchange.", swissTerm: "Führerausweis-Umtausch", href: "/living/driving-license" },
      { task: "Start a language course", detail: "Local language skills help with work, school and permits. See our language guide.", swissTerm: "Deutschkurs / Cours de français", href: "/living/language" },
      { task: "Join the community", detail: "Meet other Indians through verified associations.", swissTerm: "Indische Gemeinschaft", href: "/community/associations" },
    ],
  },
];

const ALREADY_HERE = [
  { title: "Moving to a new commune", text: "Deregister at the old commune and register at the new one, generally within 14 days. Many communes offer eMovingCH online (18+).", href: "https://www.ch.ch/en/housing/moving/notification-of-departure-and-registration/" },
  { title: "Renewing your permit", text: "Apply no earlier than three months and no later than two weeks before expiry, to your cantonal migration authority.", href: "https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/" },
  { title: "Yearly health-insurance switch", text: "Cancellation must reach your insurer by 30 November to switch on 1 January.", href: "https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" },
];

const RESOURCES: { group: string; items: { name: string; what: string; href: string }[] }[] = [
  { group: "Official information", items: [
    { name: "ch.ch — Registration", what: "Registering, deregistering and eMovingCH", href: "https://www.ch.ch/en/housing/moving/notification-of-departure-and-registration/" },
    { name: "ch.ch — Residence permits", what: "Permit types and renewal rules", href: "https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/" },
    { name: "ch.ch — Exchanging a driving licence", what: "12-month rule, test, eye exam", href: "https://www.ch.ch/en/documents-and-register-extracts/driving-licence/exchanging-your-driving-licence/" },
    { name: "SEM", what: "Federal migration authority", href: "https://www.sem.admin.ch/en" },
    { name: "FOPH — Compulsory health insurance", what: "3-month rule and late enrolment", href: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland" },
    { name: "AHV/IV", what: "Social insurance basics for employees", href: "https://www.ahv-iv.ch/en/" },
  ] },
  { group: "Tools & calculators", items: [
    { name: "priminfo.ch", what: "Official health premium comparison", href: "https://www.priminfo.admin.ch/en/praemien" },
    { name: "SBB Half Fare Travelcard", what: "Prices and purchase", href: "https://www.sbb.ch/en/offers/half-fare-travelcard" },
  ] },
  { group: "Forms & how to apply", items: [
    { name: "Serafe", what: "Radio/TV fee invoices", href: "https://www.serafe.ch/en/" },
    { name: "Embassy of India — NRI registration", what: "Register with the Embassy online", href: "https://www.indembassybern.gov.in/page/registration-of-nris-and-overseas-citizens-of-india/" },
  ] },
  { group: "Contacts by canton / city", items: [
    { name: "Zurich city — Zuzug aus dem Ausland", what: "Registration appointment", href: "https://www.stadt-zuerich.ch/de/lebenslagen/neu-in-zuerich/zuzug-ausland/willkommen.html" },
    { name: "Zurich — Migrationsamt", what: "Cantonal permits", href: "https://www.zh.ch/de/sicherheitsdirektion/migrationsamt.html" },
    { name: "Zurich — Strassenverkehrsamt", what: "Driving licence exchange", href: "https://www.zh.ch/de/sicherheitsdirektion/strassenverkehrsamt.html" },
    { name: "Geneva — OCPM", what: "Population and migration office", href: "https://www.ge.ch/organisation/office-cantonal-population-migrations" },
    { name: "Geneva — Office cantonal des véhicules", what: "Driving licences", href: "https://www.ge.ch/organisation/office-cantonal-vehicules" },
    { name: "Basel-Stadt — Einwohneramt", what: "Registration and migration", href: "https://www.bdm.bs.ch/Einwohneramt.html" },
    { name: "Bern — Strassenverkehrsamt (SVSA)", what: "Driving licences, canton of Bern", href: "https://www.svsa.sid.be.ch/" },
    { name: "Vaud — Population étrangère", what: "Permits, canton of Vaud", href: "https://www.vd.ch/population/population-etrangere" },
    { name: "Vaud — Service des automobiles (SAN)", what: "Driving licences, canton of Vaud", href: "https://www.vd.ch/san" },
  ] },
  { group: "Help & advice", items: [
    { name: "Embassy of India, Berne", what: "Consular help and emergencies", href: "https://www.indembassybern.gov.in/page/contact-us/" },
    { name: "Stiftung für Konsumentenschutz", what: "Consumer advice", href: "https://www.konsumentenschutz.ch/" },
  ] },
];

const PAGE_FAQS: Faq[] = [
  { q: "What is the deadline to register at the Gemeinde?", a: "Generally 14 days after moving in. If you arrive from abroad you register in person (eMovingCH is not for arrivals from abroad)." },
  { q: "Can I start health insurance later than 3 months?", a: "You must enrol within three months. If you are late, cover only starts when you enrol and you pay a surcharge, unless the delay is justified.", links: [{ label: "Krankenkasse guide", href: "/living/krankenkasse" }] },
  { q: "Does my spouse or child need their own health insurance?", a: "Yes. Every family member, adult or child, must be insured individually." },
  { q: "What is the Serafe bill?", a: "The household radio/TV fee: CHF 335 per year now, with a planned cut to CHF 312 from 1 January 2027." },
  { q: "How long can I drive with my Indian licence?", a: "12 months after moving to Switzerland. After that you need a Swiss licence; for most non-EU licences a driving test is required.", links: [{ label: "Driving licence guide", href: "/living/driving-license" }] },
  { q: "Do I need household or liability insurance?", a: "It is separate from health insurance. See our guide for what it covers and when landlords ask for it.", links: [{ label: "Insurance guide", href: "/living/insurance" }] },
  { q: "When do I renew my permit?", a: "Between three months and two weeks before it expires, with your cantonal migration authority." },
];

const linkCls = "text-orange-400 hover:underline";

export default async function First30DaysPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader width="4xl"
        title={tr("First 30 Days in Switzerland")}
        subtitle={tr("Your step-by-step settling-in checklist — from landing to your first month living like a local.")}
        badge={tr("🛬 New Arrival Guide")}
        gradient="from-orange-500 to-red-500"
        heroImage="/images/heroes/living-first-30-days.webp"
        heroImageAlt={tr("First 30 days guide for Indians arriving in Switzerland")}
        heroImagePosition="center 40%"
        breadcrumbs={[
          { label: tr("Living in Switzerland"), href: tr.href("/living") },
          { label: tr("First 30 Days") },
        ]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-3">
        <KeyFacts checked="2026-12-05" facts={[
        { text: "Register with your commune within <b>14 days</b> of arrival; you cannot start work before that.", source: "https://www.ch.ch/en/foreign-nationals-in-switzerland/working-in-switzerland/" },
        { text: "Take out basic health insurance within <b>3 months</b>; if you are late, cover starts only on enrolment, with a surcharge.", source: "https://www.bag.admin.ch/en/health-insurance-requirement-to-obtain-insurance-for-persons-resident-in-switzerland" },
        ]} />
          <div className="mt-6"><GuideVideo slug="first-30-days" /></div>
        <p className="text-sm" style={{ color: "var(--text-2)" }}>{rich(tr("See also our guides on <l0>moving from India</l0>."), { l0: (c) => <Link href={tr.href("/living/moving-from-india")} style={{ color: "var(--in)", fontWeight: 600 }}>{c}</Link> })}</p>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="glass rounded-2xl p-5 mb-10 border border-orange-500/20">
          <h2 className="font-bold mb-3 text-orange-400">{tr("In short")}</h2>
          <ul className="space-y-2 text-sm" style={{ color: "var(--text)" }}>
            {IN_SHORT.map((b) => (<li key={b} className="flex gap-2"><span className="text-orange-400">•</span>{tr(b)}</li>))}
          </ul>
        </div>

        <div className="space-y-10">
          {checklist.map((week) => (
            <section key={week.week}>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-3" style={{ color: "var(--text)" }}>
                <span className={`text-xs font-bold px-3 py-1 rounded-full border ${week.color}`}>{tr(week.week)}</span>
              </h2>
              <div className="space-y-4">
                {week.tasks.map((t, i) => (
                  <div key={i} className="glass rounded-xl p-5">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-semibold" style={{ color: "var(--text)" }}>{tr(t.task)}</h3>
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/5 max-w-full break-words" style={{ color: "var(--text-3)" }}>🇨🇭 {tr(t.swissTerm)}</span>
                    </div>
                    <p className="text-sm" style={{ color: "var(--text-2)" }}>
                      {tr(t.detail)}{" "}
                      {t.href && (t.href.startsWith("http")
                        ? <a href={t.href} target="_blank" rel="noopener noreferrer" className={linkCls}>{tr("More ↗")}</a>
                        : <Link href={tr.href(t.href)} className={linkCls}>{tr("Read guide →")}</Link>)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-12">
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Already living here?")}</h2>
          <div className="space-y-3">
            {ALREADY_HERE.map((a) => (
              <a key={a.title} href={a.href} target="_blank" rel="noopener noreferrer" className="glass rounded-xl p-5 block card-hover">
                <h3 className="font-semibold text-orange-400 mb-1">{tr(a.title)}</h3>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(a.text)}</p>
              </a>
            ))}
          </div>
        </section>

        <div className="mt-12 glass rounded-2xl p-6 border border-blue-500/20">
          <h3 className="font-semibold mb-2" style={{ color: "var(--text)" }}>{tr("Quick Reference: Key Terms")}</h3>
          <div className="grid sm:grid-cols-2 gap-2 text-sm mt-4">
            {[
              ["Anmeldung", "Registration at the commune"],
              ["Krankenkasse", "Health insurance (mandatory)"],
              ["Hausordnung", "House rules in your building"],
              ["Personenmeldeamt", "Residents' office (Zurich)"],
              ["Contrôle des habitants", "Residents' office (French-speaking areas)"],
              ["Halbtax", "Half Fare Travelcard"],
              ["Serafe", "Radio/TV household fee"],
              ["Hausrat / Haftpflicht", "Contents / liability insurance"],
            ].map(([de, en]) => (
              <div key={de} className="flex gap-2">
                <span className="font-semibold text-orange-400 shrink-0">{tr(de)}:</span>
                <span style={{ color: "var(--text-2)" }}>{tr(en)}</span>
              </div>
            ))}
          </div>
        </div>

        <section className="mt-12">
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Useful resources")}</h2>
          <div className="space-y-6">
            {RESOURCES.map((g) => (
              <div key={g.group}>
                <h3 className="text-xs font-bold uppercase tracking-wide mb-2 text-orange-400">{tr(g.group)}</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {g.items.map((r) => (
                    <a key={r.href} href={r.href} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-xl p-4 block">
                      <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>{tr(r.name)} ↗</p>
                      <p className="text-xs" style={{ color: "var(--text-3)" }}>{tr(r.what)}</p>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />
      <RelatedGuides paths={["/living/permits", "/living/krankenkasse", "/living/housing", "/living/banking", "/living/transport", "/living/welcome"]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      </div>
    </div>
  );
}
