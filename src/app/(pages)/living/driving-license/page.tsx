/*
 * Sources (checked 28 November 2026):
 * https://www.zh.ch/de/mobilitaet/fuehrerausweis-fahren-lernen/auslaendischer-fuehrerausweis/auslaendischen-fuehrerausweis-umtauschen.html
 * https://www.zh.ch/de/mobilitaet/fuehrerausweis-fahren-lernen/auslaendischer-fuehrerausweis/so-bereiten-sie-sich-gut-auf-ihre-kontrollfahrt-vor.html
 * https://www.zh.ch/de/mobilitaet/fuehrerausweis-fahren-lernen/verkehrsmedizin/kontrolluntersuchung-ab75.html
 * https://www.zh.ch/de/mobilitaet/fuehrerausweis-fahren-lernen/internationaler-fuehrerschein.html
 * https://www.ge.ch/echanger-son-permis-conduire-etranger
 * https://www.vd.ch/mobilite/automobile-et-navigation/permis/echanger-un-permis-etranger
 * https://www.vd.ch/mobilite/automobile-et-navigation/permis/course-de-controle
 * https://www.vd.ch/prestation/echanger-un-permis-de-conduire-etranger
 * https://www.bs.ch/en/node/13809
 * https://www.bs.ch/jsd/polizei/unsere-hauptabteilungen/verkehr/motorfahrzeugkontrolle/antworten-auf-haeufige-fragen-der-mfk
 * https://www.bs.ch/en/node/13813
 * https://www.svsa.sid.be.ch/
 * https://www.svsa.sid.be.ch/de/start/fuehrerausweise/rund-um-fuehrerausweis/umtausch-fuehrerausweis-ausland.html
 *   (checked 5 Dec 2026: exchange within 12 months of entry date on permit; fee CHF 120; eye test on form valid 24 months;
 *    first submission in person at SVSA, the Gemeinde residents' office or a cantonal police station; control drive per ASTRA directive annex 2)
 * https://www.asa.ch/
 * https://www.fedlex.admin.ch/eli/cc/1976/2423_2423_2423/de (VZV)
 */
import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import KeyFacts from "@/components/guide/KeyFacts";
import HowToSchema from "@/components/guide/HowToSchema";
import RelatedGuides from "@/components/guide/RelatedGuides";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Convert an Indian Driving Licence in Switzerland"),
    description: tr("Exchange your Indian licence within 12 months: one-attempt control drive, eye test, documents and fees in Zurich, Geneva, Basel, Bern and Vaud."),
    keywords: ["convert Indian driving license Switzerland", "Kontrollfahrt", "course de contrôle", "Indian license exchange Zurich", "échange permis Genève", "Führerausweis umtauschen"],
    alternates: await seoAlternates("/living/driving-license"),
    openGraph: { images: ["/opengraph-image.jpg"],
      title: tr("Convert an Indian Driving Licence in Switzerland"),
      description: tr("12-month deadline, one-attempt control drive, documents and fees by canton."),
    },
  };
}

const SRC = {
  zh: "https://www.zh.ch/de/mobilitaet/fuehrerausweis-fahren-lernen/auslaendischer-fuehrerausweis/auslaendischen-fuehrerausweis-umtauschen.html",
  zhPrep: "https://www.zh.ch/de/mobilitaet/fuehrerausweis-fahren-lernen/auslaendischer-fuehrerausweis/so-bereiten-sie-sich-gut-auf-ihre-kontrollfahrt-vor.html",
  zh75: "https://www.zh.ch/de/mobilitaet/fuehrerausweis-fahren-lernen/verkehrsmedizin/kontrolluntersuchung-ab75.html",
  zhIdp: "https://www.zh.ch/de/mobilitaet/fuehrerausweis-fahren-lernen/internationaler-fuehrerschein.html",
  ge: "https://www.ge.ch/echanger-son-permis-conduire-etranger",
  vd: "https://www.vd.ch/mobilite/automobile-et-navigation/permis/echanger-un-permis-etranger",
  vdCourse: "https://www.vd.ch/mobilite/automobile-et-navigation/permis/course-de-controle",
  vdForm: "https://www.vd.ch/prestation/echanger-un-permis-de-conduire-etranger",
  bs: "https://www.bs.ch/en/node/13809",
  bsFaq: "https://www.bs.ch/jsd/polizei/unsere-hauptabteilungen/verkehr/motorfahrzeugkontrolle/antworten-auf-haeufige-fragen-der-mfk",
  bs75: "https://www.bs.ch/en/node/13813",
  be: "https://www.svsa.sid.be.ch/de/start/fuehrerausweise/rund-um-fuehrerausweis/umtausch-fuehrerausweis-ausland.html",
  asa: "https://www.asa.ch/",
  vzv: "https://www.fedlex.admin.ch/eli/cc/1976/2423_2423_2423/de",
};

const cantons = [
  { canton: "Zurich (ZH)", office: "Strassenverkehrsamt", url: SRC.zh, facts: "12 months from entry. Identity check CHF 20 at your Gemeinde or the office. Control drive only once. Licence by post in 10–14 working days if no drive is needed." },
  { canton: "Geneva (GE)", office: "Office cantonal des véhicules (OCV)", url: SRC.ge, facts: "12 months from taking up residence. Fee CHF 150 (CHF 200 for C, C1, D). Optician certificate under 24 months old. Apply in person." },
  { canton: "Basel-Stadt (BS)", office: "Motorfahrzeugkontrolle (MFK)", url: SRC.bs, facts: "Apply in person at the MFK counter (Clarastrasse 38, 2nd floor). Original foreign licence is kept. After 5 years in CH, a driving-record extract from the issuing country is also needed." },
  { canton: "Bern (BE)", office: "Strassenverkehrs- und Schifffahrtsamt (SVSA)", url: SRC.be, facts: "12 months from the entry date on your permit. Exchange fee CHF 120. Eye test on the form, valid 24 months. First application in person at the SVSA, your Gemeinde or a cantonal police station. Whether a control drive is needed follows the federal ASTRA list." },
  { canton: "Vaud (VD)", office: "Service des automobiles et de la navigation (SAN)", url: SRC.vd, facts: "12 months from arrival. Licences from countries without a mutual-recognition agreement: control drive and/or medical exam." },
];

const PAGE_FAQS: Faq[] = [
  { q: "How long can I drive in Switzerland on my Indian licence?", a: "12 months from your entry into Switzerland (Zurich) or from taking up residence (Geneva). After that you may not drive in Switzerland until the licence is exchanged." },
  { q: "Do Indians have to do a control drive (Kontrollfahrt)?", a: "Holders of licences from countries without a recognition agreement with Switzerland can be required to do a control drive and/or an extra theory test (Vaud, Geneva, Basel). The road traffic office tells you if you must, and sends the registration." },
  { q: "How many attempts do I get?", a: "One. Zurich states the control drive can only be taken once; if you fail, you may no longer drive in Switzerland and must get a Swiss licence from scratch." },
  { q: "What documents do I need?", a: "Typically: the application form, an eye test (Zurich: valid 2 years; Geneva: optician certificate under 24 months), a passport photo, your original foreign licence, and your ID or residence permit. A translation is required if the licence is not in Latin script (Zurich: from a consulate or embassy in Switzerland)." },
  { q: "What does it cost?", a: "It depends on the canton. Geneva charges CHF 150 for most categories; Zurich charges CHF 20 for the identity check. Check your canton's page for the full fee list." },
  { q: "I missed the 12-month deadline. What now?", a: "In Geneva you can still apply for the exchange as long as your foreign licence is still valid, but you may not drive in the meantime. Contact your road traffic office." },
  { q: "Do I need an international driving permit?", a: "The Zurich page on international permits covers Swiss licence holders travelling abroad (valid three years, CHF 20, only together with the Swiss licence). For driving here on an Indian licence, ask your cantonal office what translation it accepts." },
  { q: "What happens to my licence when I turn 75?", a: "From age 75, licence holders must have a medical check-up every two years with a recognised doctor (Zurich, based on the federal VZV). The canton sends you an invitation; in Basel-Stadt you pay the doctor yourself." },
];

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }} className="hover:underline">{children}</a>;
}

const resources: { group: string; items: { name: string; what: string; url: string }[] }[] = [
  { group: "Forms & how to apply", items: [
    { name: "Zurich: Exchange a foreign licence", what: "Steps, documents, 12-month rule, one-attempt control drive", url: SRC.zh },
    { name: "Zurich: Preparing for the control drive", what: "What the examiner checks and how to prepare", url: SRC.zhPrep },
    { name: "Geneva OCV: Exchange a foreign licence", what: "Documents, CHF 150 fee, in-person counter", url: SRC.ge },
    { name: "Vaud SAN: Exchange a foreign licence", what: "Rules for countries without an agreement", url: SRC.vd },
    { name: "Vaud SAN: Online application", what: "Start the exchange request", url: SRC.vdForm },
    { name: "Vaud SAN: Control drive", what: "How the course de contrôle works", url: SRC.vdCourse },
    { name: "Basel-Stadt MFK: Exchange", what: "Application form and counter", url: SRC.bs },
    { name: "Basel-Stadt MFK: FAQ", what: "In-person filing, 5-year rule, documents", url: SRC.bsFaq },
    { name: "Bern SVSA", what: "Road traffic office for the canton of Bern", url: SRC.be },
  ] },
  { group: "Long-term residents", items: [
    { name: "Zurich: Medical check from 75", what: "Every two years, recognised doctor", url: SRC.zh75 },
    { name: "Basel-Stadt: Medical check", what: "Invitation and costs", url: SRC.bs75 },
    { name: "Zurich: International driving permit", what: "For Swiss licence holders driving abroad", url: SRC.zhIdp },
  ] },
  { group: "Official information", items: [
    { name: "VZV (Traffic Licensing Ordinance)", what: "Federal law on driving licences", url: SRC.vzv },
    { name: "asa", what: "Association of Swiss road traffic offices", url: SRC.asa },
  ] },
];

export default async function DrivingLicensePage() {
  const tr = await getTr();
  return (
    <div>
      <HowToSchema name="Convert an Indian driving licence in Switzerland" steps={[
        { name: "Check your deadline", text: "You have 12 months from entry into Switzerland to exchange your Indian licence.", url: SRC.zh },
        { name: "Do an eye test", text: "Have an eye test done by an optician or doctor on the official form.", url: SRC.zh },
        { name: "Submit the application", text: "Submit the form, photo, original Indian licence, ID or residence permit and a translation if needed to your cantonal road traffic office.", url: SRC.zh },
        { name: "Take the control drive if asked", text: "If the office requires a control drive, you have one attempt only.", url: SRC.zhPrep },
        { name: "Receive your Swiss licence", text: "The Swiss licence is sent to you by post.", url: SRC.zh },
      ]} />
      <PageHeader width="4xl"
        title={tr("Converting Your Indian Driving Licence")}
        subtitle={tr("12 months to exchange it, a control drive with one attempt, and what each canton asks for.")}
        badge={tr("Driving Guide")}
        gradient="from-blue-500 to-indigo-600"
        heroImage="/images/heroes/living-driving-license.webp"
        heroImageAlt={tr("Swiss driving licence guide for Indians")}
        heroImagePosition="center 40%"
        breadcrumbs={[
          { label: tr("Living"), href: tr.href("/living") },
          { label: tr("Driving Licence") },
        ]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm">
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("You can drive in Switzerland on your Indian licence for 12 months after you arrive. Before that, apply to your cantonal road traffic office to exchange it for a Swiss licence. Because India has no recognition agreement with Switzerland, you may have to pass a control drive, and you get only one attempt.")}</p>

        <KeyFacts checked="2026-12-05" facts={[
          { text: "Deadline: <b>12 months</b> from entry into Switzerland.", source: SRC.zh },
          { text: "The control drive can be taken <b>only once</b>. If you fail, you must get a Swiss licence from scratch.", source: SRC.zh },
          { text: "Geneva charges CHF 150 for the exchange (CHF 200 for C, C1, D).", source: SRC.ge },
          { text: "Bern charges CHF 120 for the exchange; the eye test on the form is valid 24 months.", source: SRC.be },
          { text: "From age 75, drivers need a medical check every two years.", source: SRC.zh75 },
        ]} />

        <section className="glass rounded-2xl p-6 border border-red-500/30">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr("In short")}</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>{rich(tr("• You have <b>12 months</b> from entry to exchange your Indian licence (<link>Zurich</link>, <link2>Geneva</link2>, <link3>Vaud</link3>)."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <A href={SRC.zh}>{chunk}</A>, link2: (chunk) => <A href={SRC.ge}>{chunk}</A>, link3: (chunk) => <A href={SRC.vd}>{chunk}</A> })}</li>
            <li>{rich(tr("• Licences from countries without an agreement can require a <b>control drive</b> and/or theory test."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
            <li>{rich(tr("• The control drive can be taken <b>only once</b>; fail it and you need a full Swiss licence (<link>Zurich</link>)."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <A href={SRC.zh}>{chunk}</A> })}</li>
            <li>{tr("• You need an eye test, a photo, your original licence and ID; non-Latin-script licences need a translation.")}</li>
            <li>{rich(tr("• From age 75: medical check every two years (<link>Zurich</link>)."), { link: (chunk) => <A href={SRC.zh75}>{chunk}</A> })}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Step by step (Zurich example)")}</h2>
          <ol className="space-y-3">
            {[
              "Note your entry date and put a reminder well before the 12 months are up.",
              "Download, fill in, print and sign the exchange application.",
              "Do the eye test at an optician or doctor; it goes on the application and is valid for 2 years.",
              "Add a recent passport photo (or submit it digitally where offered).",
              "Bring the original Indian licence, your passport or residence permit, and a translation if your licence is not in Latin script (from a consulate or embassy in Switzerland).",
              "Submit in person for the identity check (CHF 20).",
              "If a control drive is required, the office sends you the registration. Prepare with a driving school, as the office recommends.",
            ].map((t, i) => (
              <li key={i} className="glass rounded-xl p-4 flex gap-3" style={{ color: "var(--text-2)" }}>
                <span className="shrink-0 w-7 h-7 rounded-full bg-blue-500/20 text-blue-400 font-bold flex items-center justify-center">{i + 1}</span>
                <span>{tr(t)}</span>
              </li>
            ))}
          </ol>
          <p className="mt-2 text-xs" style={{ color: "var(--text-3)" }}>{rich(tr("Source: <link>Strassenverkehrsamt Zurich</link>."), { link: (chunk) => <A href={SRC.zh}>{chunk}</A> })}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("By canton")}</h2>
          <div className="glass rounded-2xl p-2" style={{ overflowX: "auto" }}>
            <table className="w-full text-left" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead><tr style={{ color: "var(--text)" }}><th className="p-3">{tr("Canton")}</th><th className="p-3">{tr("Office")}</th><th className="p-3">{tr("Key facts")}</th></tr></thead>
              <tbody>
                {cantons.map((c) => (
                  <tr key={c.canton} className="border-t align-top" style={{ borderColor: "var(--border)", color: "var(--text-2)" }}>
                    <td className="p-3 font-medium" style={{ color: "var(--text)" }}>{tr(c.canton)}</td>
                    <td className="p-3"><A href={c.url}>{tr(c.office)}</A></td>
                    <td className="p-3">{tr(c.facts)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="glass rounded-2xl p-6 border border-amber-500/20">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Tips for Indians")}</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>{tr("• Start early: the control drive is a real driving test, and there is no second try.")}</li>
            <li>{rich(tr("• Take lessons with a Swiss driving school to learn local rules such as priority from the right and roundabouts; Zurich recommends preparing with a driving school (<link/>)."), { link: () => <A href={SRC.zhPrep}>zh.ch</A> })}</li>
            <li>{rich(tr("• Your Indian licence must still be valid; if it has expired, renew it in India first (<link>Geneva</link>)."), { link: (chunk) => <A href={SRC.ge}>{chunk}</A> })}</li>
          </ul>
        </section>

        <section className="glass rounded-2xl p-6 border border-sky-500/20">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Already living here?")}</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>{rich(tr("• Past 12 months and still on an Indian licence? You may not drive. In Geneva you can still apply while the foreign licence is valid (<link/>)."), { link: () => <A href={SRC.ge}>ge.ch</A> })}</li>
            <li>{rich(tr("• In Basel-Stadt, after five years in Switzerland you also need a driving-record extract from India (<link>MFK</link>)."), { link: (chunk) => <A href={SRC.bsFaq}>{chunk}</A> })}</li>
            <li>{rich(tr("• Turning 75? Expect an invitation for a medical check every two years (<link>Zurich</link>, <link2>Basel-Stadt</link2>)."), { link: (chunk) => <A href={SRC.zh75}>{chunk}</A>, link2: (chunk) => <A href={SRC.bs75}>{chunk}</A> })}</li>
          </ul>
        </section>

        <section className="glass rounded-2xl p-6 border border-red-500/20">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Common mistakes to avoid")}</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>{tr("• Driving after the 12 months without having exchanged the licence.")}</li>
            <li>{tr("• Taking the control drive unprepared: one attempt only.")}</li>
            <li>{tr("• Bringing an old eye test (Zurich: max. 2 years; Geneva: max. 24 months).")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Useful resources")}</h2>
          <div className="space-y-4">
            {resources.map((g) => (
              <div key={g.group} className="glass rounded-2xl p-5">
                <h3 className="font-semibold text-blue-400 mb-3">{tr(g.group)}</h3>
                <ul className="space-y-2">
                  {g.items.map((r) => (<li key={r.url} style={{ color: "var(--text-2)" }}><A href={r.url}>{tr(r.name)}</A> — {tr(r.what)}</li>))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />

      <RelatedGuides paths={["/living/transport", "/living/insurance", "/living/first-30-days", "/living/permits", "/living/moving-from-india"]} />
    </div>
  );
}
