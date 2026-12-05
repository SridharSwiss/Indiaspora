/*
 * Sources (checked 28 November 2026):
 * https://www.sem.admin.ch/en/language-requirements
 * https://www.sem.admin.ch/en/married-with-a-swiss-citizen
 * https://www.sem.admin.ch/en/ordinary-naturalisation
 * https://www.zh.ch/de/migration-integration/niederlassungsbewilligung.html
 * https://fide-service.ch/en/proofs/fide-test
 * https://fide-service.ch/en/faq
 * https://www.deutschkurse.bs.ch/en/discounted-courses/
 * https://www.bs.ch/en/node/28814
 * https://www.stadt-zuerich.ch/de/lebenslagen/unterstuetzung-und-beratung/diversitaet-und-inklusion/integration/sprachfoerderung.html
 * https://www.zh.ch/de/migration-integration/integration/integrationsangebote.html
 * https://www.ge.ch/dossier/geneve-soutient-integration-etrangers/outils-information/trouver-cours-francais
 * https://www.vd.ch/population/integration-des-etrangers-et-prevention-du-racisme
 * https://www.gsi.be.ch/de/start/themen/integration.html
 * https://www.bern.ch/politik-und-verwaltung/stadtverwaltung/bss/kompetenzzentrum-integration
 * https://www.ch.ch/en/foreign-nationals-in-switzerland/integration/
 * KeyFacts sources (checked 2026-12-05): https://www.fedlex.admin.ch/eli/cc/2016/405/en, https://www.sem.admin.ch/dam/sem/de/data/rechtsgrundlagen/weisungen/auslaender/aufenthalt/mb-sprachkompetenzen-d.pdf.download.pdf/mb-sprachkompetenzen-d.pdf, https://www.sem.admin.ch/en/language-requirements
 */
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Language Requirements in Switzerland for Indians"),
    description: tr("Language levels for the C permit and Swiss citizenship, the fide test and fees, and subsidised German and French courses in Zurich, Basel, Geneva and Bern."),
    keywords: ["language requirement C permit Switzerland", "fide test", "A2 B1 Swiss citizenship", "subsidised German course Zurich", "French course Geneva integration", "Swiss German vs Standard German"],
    alternates: await seoAlternates("/living/language"),
    openGraph: { images: ["/opengraph-image.jpg"],
      title: tr("Language Requirements & Integration Courses in Switzerland"),
      description: tr("C permit and naturalisation language levels, the fide test and subsidised courses by canton."),
    },
  };
}

const SRC = {
  semLang: "https://www.sem.admin.ch/en/language-requirements",
  semNat: "https://www.sem.admin.ch/en/married-with-a-swiss-citizen",
  semOrd: "https://www.sem.admin.ch/en/ordinary-naturalisation",
  zhC: "https://www.zh.ch/de/migration-integration/niederlassungsbewilligung.html",
  fideTest: "https://fide-service.ch/en/proofs/fide-test",
  fideFaq: "https://fide-service.ch/en/faq",
  bsCourses: "https://www.deutschkurse.bs.ch/en/discounted-courses/",
  bsNode: "https://www.bs.ch/en/node/28814",
  zhCity: "https://www.stadt-zuerich.ch/de/lebenslagen/unterstuetzung-und-beratung/diversitaet-und-inklusion/integration/sprachfoerderung.html",
  zhCanton: "https://www.zh.ch/de/migration-integration/integration/integrationsangebote.html",
  ge: "https://www.ge.ch/dossier/geneve-soutient-integration-etrangers/outils-information/trouver-cours-francais",
  geBic: "https://www.ge.ch/informations-conseils-personnes-nouvellement-arrivees-geneve/permanence-information-orientation-du-bic",
  vd: "https://www.vd.ch/population/integration-des-etrangers-et-prevention-du-racisme",
  beCanton: "https://www.gsi.be.ch/de/start/themen/integration.html",
  beCity: "https://www.bern.ch/politik-und-verwaltung/stadtverwaltung/bss/kompetenzzentrum-integration",
  chch: "https://www.ch.ch/en/foreign-nationals-in-switzerland/integration/",
};

const levels = [
  { step: "C permit (settlement), ordinary", spoken: "A2", written: "A1", src: SRC.zhC, note: "Language of your place of residence. Example: Canton of Zurich." },
  { step: "Swiss citizenship (naturalisation)", spoken: "B1", written: "A2", src: SRC.semNat, note: "Proof needed when you submit the application. Cantons may ask for more." },
  { step: "Family reunification, B and C permits", spoken: "See canton", written: "See canton", src: SRC.semLang, note: "SEM confirms proof of a national language is needed; it refers you to the cantonal migration office for your level." },
];

const resources: { group: string; items: { name: string; what: string; url: string }[] }[] = [
  { group: "Official information", items: [
    { name: "SEM: Language requirements", what: "Who must prove a national language, and the list of recognised certificates", url: SRC.semLang },
    { name: "SEM: Ordinary naturalisation", what: "Federal conditions for Swiss citizenship", url: SRC.semOrd },
    { name: "SEM: Simplified naturalisation (married to a Swiss)", what: "Spoken B1 and written A2 requirement", url: SRC.semNat },
    { name: "ch.ch: Integration", what: "Federal portal on integration for foreign nationals", url: SRC.chch },
  ] },
  { group: "Tests & proof of language", items: [
    { name: "fide test", what: "Swiss test for everyday language, levels A1 to B1, fees and test centres", url: SRC.fideTest },
    { name: "fide FAQ", what: "Answers on results, language passport and registration", url: SRC.fideFaq },
    { name: "Canton of Zurich: C permit", what: "Accepted proofs (fide, telc, Goethe, ÖSD, KDE and more)", url: SRC.zhC },
  ] },
  { group: "Subsidised courses by canton / city", items: [
    { name: "Zurich (city): Sprachförderung", what: "City-subsidised German courses, some with childcare", url: SRC.zhCity },
    { name: "Zurich (canton): Integrationsangebote", what: "Database of integration and German courses across the canton", url: SRC.zhCanton },
    { name: "Basel-Stadt: Discounted German courses", what: "Course discount for all Basel-Stadt residents", url: SRC.bsCourses },
    { name: "Basel-Stadt: Free German course voucher", what: "80-lesson voucher for newcomers with a B permit", url: SRC.bsNode },
    { name: "Geneva: Find a French course (BIC)", what: "Low-cost French and literacy courses search engine", url: SRC.ge },
    { name: "Geneva: BIC information desk", what: "Orientation for newcomers, including where to learn French", url: SRC.geBic },
    { name: "Vaud: Integration of foreigners", what: "Cantonal integration office (BCI) and French course offers", url: SRC.vd },
    { name: "Bern (canton): Integration", what: "Cantonal integration programme and language support", url: SRC.beCanton },
    { name: "Bern (city): Kompetenzzentrum Integration", what: "City integration centre, advice and course information", url: SRC.beCity },
  ] },
];

const PAGE_FAQS: Faq[] = [
  { q: "What language level do I need for a C permit?", a: "In the Canton of Zurich, at least A2 spoken and A1 written in German. Other cantons apply the same federal minimum in their own language, but always check with your cantonal migration office." },
  { q: "What level do I need for Swiss citizenship?", a: "At least B1 spoken and A2 written in a national language when you apply, according to SEM. Some cantons set higher levels." },
  { q: "What is the fide test and how much does it cost?", a: "fide tests everyday language for life in Switzerland at levels A1 to B1. The full test costs CHF 250; the oral part alone CHF 170 and the written part alone CHF 120. You register directly with a test centre at least 15 days before the exam." },
  { q: "Do I need a course before taking fide?", a: "No. fide says no preparation course is required, but many people take one to reach the level." },
  { q: "Can I get a cheaper German or French course?", a: "Yes, most cantons and cities subsidise courses. Basel-Stadt gives every resident a discount and newcomers with a B permit a voucher for a free 80-lesson course. Zurich, Geneva, Vaud and Bern list subsidised courses on their integration pages (see Useful resources)." },
  { q: "Should I learn Swiss German or Standard German?", a: "Start with Standard German (Hochdeutsch): it is the written language and the language of official tests such as fide. Swiss German dialects are spoken in daily life and you can pick them up later." },
  { q: "I have lived here for years with a B permit. Is it too late?", a: "No. If you plan to apply for a C permit or citizenship, prove your level with a recognised certificate first. Results and the fide language passport arrive by post about four weeks after the test." },
];

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }} className="hover:underline">{children}</a>;
}

export default async function LanguagePage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader
        title={tr("Language Requirements & Courses")}
        subtitle={tr("Which level you need for a C permit or Swiss citizenship, how the fide test works, and where to find subsidised courses.")}
        badge={tr("Language Guide")}
        gradient="from-teal-500 to-cyan-500"
        heroImage="/images/heroes/living-language.webp"
        heroImageAlt={tr("Swiss language learning guide for Indian expats")}
        heroImagePosition="center 50%"
        breadcrumbs={[
          { label: tr("Living"), href: tr.href("/living") },
          { label: tr("Language") },
        ]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-3">
        <KeyFacts checked="2026-12-05" facts={[
        { text: "C permit (ordinary): the local national language at <b>A2 spoken</b> and <b>A1 written</b>.", source: "https://www.sem.admin.ch/dam/sem/de/data/rechtsgrundlagen/weisungen/auslaender/aufenthalt/mb-sprachkompetenzen-d.pdf.download.pdf/mb-sprachkompetenzen-d.pdf" },
        { text: "Early C permit after 5 years: <b>B1 spoken</b> and A1 written.", source: "https://www.sem.admin.ch/dam/sem/de/data/rechtsgrundlagen/weisungen/auslaender/aufenthalt/mb-sprachkompetenzen-d.pdf.download.pdf/mb-sprachkompetenzen-d.pdf" },
        { text: "Naturalisation: <b>B1 spoken</b> and <b>A2 written</b>; cantons may ask for more.", source: "https://www.fedlex.admin.ch/eli/cc/2016/405/en" },
        { text: "Language levels are minimums, and the cantonal migration office checks them.", source: "https://www.sem.admin.ch/en/language-requirements" },
        ]} />
        <p className="text-sm" style={{ color: "var(--text-2)" }}>{rich(tr("See also our guides on <l0>moving from India</l0>, <l1>seniors and wellbeing</l1>."), { l0: (c) => <Link href={tr.href("/living/moving-from-india")} style={{ color: "var(--in)", fontWeight: 600 }}>{c}</Link>, l1: (c) => <Link href={tr.href("/living/seniors-wellbeing")} style={{ color: "var(--in)", fontWeight: 600 }}>{c}</Link> })}</p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm">
        <section className="glass rounded-2xl p-6 border border-teal-500/30">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr("In short")}</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>{rich(tr("• Family reunification, B/C permits and naturalisation require proof of a national language (<link>SEM</link>)."), { link: (chunk) => <A href={SRC.semLang}>{chunk}</A> })}</li>
            <li>{rich(tr("• C permit: at least <b>A2 spoken, A1 written</b> (Canton of Zurich, <link/>)."), { b: (chunk) => <strong>{chunk}</strong>, link: () => <A href={SRC.zhC}>zh.ch</A> })}</li>
            <li>{rich(tr("• Swiss citizenship: at least <b>B1 spoken, A2 written</b> (<link>SEM</link>); cantons may ask for more."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <A href={SRC.semNat}>{chunk}</A> })}</li>
            <li>{rich(tr("• The <b>fide test</b> covers A1–B1 and costs CHF 250 for both parts (<link>fide</link>)."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <A href={SRC.fideTest}>{chunk}</A> })}</li>
            <li>{tr("• Cantons and cities subsidise German and French courses; start at your canton's integration office.")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Step by step")}</h2>
          <ol className="space-y-3">
            {[
              "Find out which language counts where you live: German (e.g. Zurich, Basel, Bern), French (Geneva, Vaud) or Italian (Ticino). The level must be in the language of your place of residence.",
              "Check the level you need with your cantonal migration office (table below).",
              "Enrol in a subsidised course through your canton or city integration office (see Useful resources).",
              "When you are ready, register for the fide test or another recognised certificate at least 15 days before the date.",
              "Keep the original certificate or fide language passport; you attach it to your C permit or naturalisation application.",
            ].map((t, i) => (
              <li key={i} className="glass rounded-xl p-4 flex gap-3" style={{ color: "var(--text-2)" }}>
                <span className="shrink-0 w-7 h-7 rounded-full bg-teal-500/20 text-teal-400 font-bold flex items-center justify-center">{i + 1}</span>
                <span>{tr(t)}</span>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Minimum levels")}</h2>
          <div className="glass rounded-2xl p-2" style={{ overflowX: "auto" }}>
            <table className="w-full text-left" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead><tr style={{ color: "var(--text)" }}><th className="p-3">{tr("Situation")}</th><th className="p-3">{tr("Spoken")}</th><th className="p-3">{tr("Written")}</th><th className="p-3">{tr("Note")}</th></tr></thead>
              <tbody>
                {levels.map((l) => (
                  <tr key={l.step} className="border-t" style={{ borderColor: "var(--border)", color: "var(--text-2)" }}>
                    <td className="p-3 font-medium" style={{ color: "var(--text)" }}>{l.step}</td>
                    <td className="p-3">{tr(l.spoken)}</td><td className="p-3">{tr(l.written)}</td>
                    <td className="p-3">{tr(l.note)} <A href={l.src}>{tr("Source")}</A></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="glass rounded-2xl p-2 mt-4" style={{ overflowX: "auto" }}>
            <table className="w-full text-left" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead><tr style={{ color: "var(--text)" }}><th className="p-3">{tr("fide test")}</th><th className="p-3">{tr("Fee")}</th><th className="p-3">{tr("Duration")}</th></tr></thead>
              <tbody style={{ color: "var(--text-2)" }}>
                <tr className="border-t" style={{ borderColor: "var(--border)" }}><td className="p-3">{tr("Full test (oral + written)")}</td><td className="p-3">{tr("CHF 250")}</td><td className="p-3">{tr("100 min")}</td></tr>
                <tr className="border-t" style={{ borderColor: "var(--border)" }}><td className="p-3">{tr("Oral only (speaking & comprehension)")}</td><td className="p-3">{tr("CHF 170")}</td><td className="p-3">{tr("40 min")}</td></tr>
                <tr className="border-t" style={{ borderColor: "var(--border)" }}><td className="p-3">{tr("Written only (reading & writing)")}</td><td className="p-3">{tr("CHF 120")}</td><td className="p-3">{tr("60 min")}</td></tr>
              </tbody>
            </table>
            <p className="p-3 text-xs" style={{ color: "var(--text-3)" }}>{rich(tr("Source: <link/>. Results arrive by post after about four weeks."), { link: () => <A href={SRC.fideTest}>fide-service.ch</A> })}</p>
          </div>
        </section>

        <section className="glass rounded-2xl p-6 border border-amber-500/20">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Tips for Indians")}</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>{tr("• Good English does not count as proof: the level must be in a Swiss national language.")}</li>
            <li>{tr("• Learn Standard German first. It is used in writing, media and official tests; Swiss German dialects differ by region.")}</li>
            <li>{tr("• If you move canton (e.g. Zurich to Geneva), the required language may change.")}</li>
            <li>{tr("• Ask about childcare: some subsidised courses in Zurich and Bern offer it, useful for parents.")}</li>
          </ul>
        </section>

        <section className="glass rounded-2xl p-6 border border-sky-500/20">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Already living here?")}</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>{rich(tr("• Planning a C permit or citizenship? Get your certificate before you apply, since naturalisation needs proof at the time of application (<link>SEM</link>)."), { link: (chunk) => <A href={SRC.semNat}>{chunk}</A> })}</li>
            <li>{rich(tr("• Already at B1 or higher? fide points you to the fide dossier instead of the test (<link>fide</link>)."), { link: (chunk) => <A href={SRC.fideTest}>{chunk}</A> })}</li>
            <li>{rich(tr("• A degree completed in German, or at least three years of Swiss compulsory school, can count as proof in Zurich (<link/>)."), { link: () => <A href={SRC.zhC}>zh.ch</A> })}</li>
          </ul>
        </section>

        <section className="glass rounded-2xl p-6 border border-red-500/20">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Common mistakes to avoid")}</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>{tr("• Booking a certificate that is not on the SEM list of recognised certificates.")}</li>
            <li>{tr("• Registering for fide too late: centres need at least 15 days.")}</li>
            <li>{tr("• Assuming the federal minimum applies everywhere: some cantons ask for more for citizenship.")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Useful resources")}</h2>
          <div className="space-y-4">
            {resources.map((g) => (
              <div key={g.group} className="glass rounded-2xl p-5">
                <h3 className="font-semibold text-teal-400 mb-3">{tr(g.group)}</h3>
                <ul className="space-y-2">
                  {g.items.map((r) => (
                    <li key={r.url} style={{ color: "var(--text-2)" }}><A href={r.url}>{tr(r.name)}</A> — {tr(r.what)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />
      <RelatedGuides paths={["/living/permits", "/living/swiss-citizenship", "/living/education", "/living/welcome"]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 text-sm">
        <p className="mt-3">{rich(tr("Related: <link>Permits L, B, C</link> · <link2>Education</link2> · <link3>First 30 days</link3>"), { link: (chunk) => <Link href={tr.href("/living/permits")} style={{ color: "var(--in)" }}>{chunk}</Link>, link2: (chunk) => <Link href={tr.href("/living/education")} style={{ color: "var(--in)" }}>{chunk}</Link>, link3: (chunk) => <Link href={tr.href("/living/first-30-days")} style={{ color: "var(--in)" }}>{chunk}</Link> })}</p>
      </div>
    </div>
  );
}
