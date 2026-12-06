import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import KeyFacts from "@/components/guide/KeyFacts";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import RelatedGuides from "@/components/guide/RelatedGuides";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import { rich } from "@/lib/i18n/rich";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  const title = tr("Indian language classes for kids");
  const description = tr("Tamil, Marathi, Telugu and Malayalam classes for children in Switzerland, plus how cantonal HSK mother-tongue courses work. Only verified providers listed.");
  return {
    title,
    description,
    alternates: await seoAlternates("/community/indian-languages-for-kids"),
    keywords: ["Tamil school Switzerland", "Marathi classes Zurich", "Malayalam classes Switzerland", "Telugu classes Basel", "HSK Kurse Zürich", "Hindi classes kids Switzerland"],
    openGraph: { images: ["/opengraph-image.jpg"], title, description },
  };
}

type Provider = { name: string; language: string; city: string; url: string; desc: string };

// Each entry checked on the provider's own site or an official cantonal site on 2026-12-05.
const providers: Provider[] = [
  // tamilschool.ch: TESS founded 1995, 103 schools in 23 cantons, ~4,000 students, ~400 teachers; age groups from ~2.5 years to Year 12; online classes
  { name: "Tamil Education Service Switzerland (TESS)", language: "Tamil", city: "Nationwide (office in Steinmaur ZH)", url: "https://www.tamilschool.ch/", desc: "Founded in 1995 to coordinate Tamil mother-tongue schools. About 100 schools in 23 cantons, from toddler groups to Year 12, plus online classes." },
  // bs.ch/ed/volksschulen/hsk: Tamil HSK providers in Basel-Stadt
  { name: "Tamil Kalavan and Sentamil Solai Tamilischer Verein Basel", language: "Tamil", city: "Basel", url: "https://www.bs.ch/ed/volksschulen/hsk", desc: "Two further Tamil providers listed for Basel-Stadt's official mother-tongue (HSK) courses, alongside TESS." },
  // bruhan-mms.org: "official Swiss Cantonal HSK recognized Marathi Shala classes for children"; bs.ch lists BMMS as Marathi HSK provider (CHF 100 per semester)
  { name: "Bruhan Maharashtra Mandal Switzerland (Marathi Shala)", language: "Marathi", city: "Basel / Zurich region", url: "https://bruhan-mms.org/", desc: "Runs Marathi Shala classes for children that are recognised as cantonal HSK courses. Listed as the Marathi provider in Basel-Stadt." },
  // bs.ch: Telugu HSK provider "Verein Anoma", CHF 50 per semester
  { name: "Verein Anoma", language: "Telugu", city: "Basel", url: "https://www.bs.ch/ed/volksschulen/hsk", desc: "Listed as the Telugu mother-tongue (HSK) course provider in Basel-Stadt. Contact details and the registration form are on the canton's page." },
  // keliswiss.org/?p=3732: Aksharakeli, run by Keli Switzerland with the Malayalam Mission (Govt of Kerala Cultural Dept), in person and online
  { name: "Aksharakeli (Keli Switzerland)", language: "Malayalam", city: "Nationwide, in person and online", url: "https://www.keliswiss.org/aksharakeli/", desc: "Malayalam classes run by Keli Switzerland together with the Malayalam Mission of the Government of Kerala's Cultural Department." },
];

const faqs: Faq[] = [
  { q: "What are HSK courses?", a: "HSK (Heimatliche Sprache und Kultur) are mother-tongue and culture courses for children in the Swiss state school system. They are run by associations or embassies and are recognised by the canton." },
  { q: "Do HSK grades count in the Swiss school report?", a: "In the canton of Zurich, yes: HSK teachers give a grade and the class teacher enters it in the school report (Zeugnis)." },
  { q: "How much do HSK courses cost?", a: "The provider sets the fee. In Basel-Stadt, for example, Marathi costs CHF 100 per semester, Telugu CHF 50, and Tamil between CHF 50 and CHF 180 depending on the provider." },
  { q: "How many hours a week are HSK classes?", a: "In Zurich, up to four lessons per week, or up to two in kindergarten and first grade." },
  { q: "Are there Hindi classes for children in Switzerland?", a: "We could not confirm a Hindi children's class on an organiser's own website. Ask your local Indian association, and check your canton's HSK list each school year." },
  { q: "Are there Kannada, Bengali, Gujarati or Punjabi classes?", a: "We found no verified regular classes for these languages yet. Language associations and gurdwaras sometimes run informal groups; ask them directly." },
  { q: "How do I register my child for HSK in Zurich?", a: "The class teacher hands out the HSK flyer in January and parents register online. Courses are searchable by language and municipality on the HSK timetable site." },
];

export default async function LanguagesForKidsPage() {
  const tr = await getTr();
  const link = (href: string) => (c: React.ReactNode) => <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)", fontWeight: 700 }}>{c}</a>;
  return (
    <div>
      <PageHeader
        title={tr("Indian language classes for kids")}
        subtitle={tr("Where children in Switzerland can learn Tamil, Marathi, Telugu, Malayalam and other Indian languages.")}
        badge={tr("Family & languages")}
        heroImage="/images/heroes/community-languages-kids.webp"
        heroImageAlt={tr("Children learning in a classroom in Switzerland")}
        breadcrumbs={[{ label: tr("Community"), href: tr.href("/community") }, { label: tr("Indian languages for kids") }]}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <section className="space-y-3" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
          <p>{tr("Children in Switzerland can learn an Indian language through community schools run by associations. Several are recognised as official HSK (mother-tongue) courses by the cantons, so the grade can even appear in the Swiss school report.")}</p>
          <p>{tr("Tamil has by far the largest network. Marathi, Telugu and Malayalam classes also exist; for other Indian languages we list nothing until we can confirm a class on the organiser's own website.")}</p>
        </section>

        <KeyFacts checked="2026-12-05" facts={[
          { text: "Tamil Education Service Switzerland coordinates about 100 Tamil schools in 23 cantons, with around 4,000 students.", source: "https://www.tamilschool.ch/" },
          { text: "In the canton of Zurich, HSK grades are entered in the Volksschule school report.", source: "https://www.zh.ch/de/bildung/schulen/volksschule/volksschule-ergaenzende-unterrichtsangebote/heimatliche-sprache-und-kultur-hsk.html", sourceLabel: "zh.ch" },
          { text: "Zurich HSK courses can have up to four lessons a week (two in kindergarten and first grade).", source: "https://www.zh.ch/de/bildung/schulen/volksschule/volksschule-ergaenzende-unterrichtsangebote/heimatliche-sprache-und-kultur-hsk.html", sourceLabel: "zh.ch" },
          { text: "Basel-Stadt lists HSK courses in Tamil, Marathi and Telugu; Marathi costs CHF 100 and Telugu CHF 50 per semester.", source: "https://www.bs.ch/ed/volksschulen/hsk", sourceLabel: "bs.ch" },
          { text: "Keli Switzerland runs Aksharakeli Malayalam classes with the Malayalam Mission of the Government of Kerala.", source: "https://www.keliswiss.org/aksharakeli/" },
        ]} />

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Verified classes by language")}</h2>
          <table className="w-full text-sm">
            <thead>
              <tr><th className="text-left p-2">{tr("Language")}</th><th className="text-left p-2">{tr("Provider")}</th><th className="text-left p-2">{tr("Where")}</th><th className="text-left p-2">{tr("About")}</th></tr>
            </thead>
            <tbody>
              {providers.map((p) => (
                <tr key={p.name} style={{ borderTop: "1px solid var(--border-2)" }}>
                  <td className="p-2 font-semibold" style={{ color: "var(--text)" }}>{tr(p.language)}</td>
                  <td className="p-2"><a href={p.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)", fontWeight: 700 }}>{p.name}</a></td>
                  <td className="p-2">{tr(p.city)}</td>
                  <td className="p-2" style={{ color: "var(--text-2)" }}>{tr(p.desc)}</td>
                </tr>
              ))}
              <tr style={{ borderTop: "1px solid var(--border-2)" }}>
                <td className="p-2 font-semibold" style={{ color: "var(--text)" }}>{tr("Hindi, Kannada, Bengali, Gujarati, Punjabi")}</td>
                <td className="p-2" colSpan={3} style={{ color: "var(--text-2)" }}>{tr("No regular children's class could be confirmed on an organiser's website yet. Ask your local association or temple.")}</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("How to enrol in an HSK course")}</h2>
          <ol className="list-decimal pl-5 space-y-2 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
            <li>{rich(tr("Look up your language and municipality in the canton's list: Zurich uses the <link>HSK timetable</link>, Basel-Stadt lists providers on its <link2>HSK page</link2>."), { link: link("https://www.hsk-kantonzuerich.ch/"), link2: link("https://www.bs.ch/ed/volksschulen/hsk") })}</li>
            <li>{tr("Contact the provider; in Zurich you can also register online after the class teacher hands out the HSK flyer in January.")}</li>
            <li>{tr("Pay the provider's fee, which is set by the association, not the school.")}</li>
            <li>{tr("Tell the class teacher, so the HSK grade can be added to the school report where the canton allows it.")}</li>
          </ol>
        </section>

        <section className="text-sm" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Other cantons")}</h2>
          <p>{rich(tr("Geneva, Bern, Vaud and the other cantons also support mother-tongue courses, but the providers differ. Ask your school or Gemeinde (commune), and see our <link>Swiss school system guide</link> for how school works."), { link: (c) => <Link href={tr.href("/living/education")} style={{ color: "var(--in)", fontWeight: 700 }}>{c}</Link> })}</p>
        </section>

        <section className="text-sm" style={{ color: "var(--text-2)" }}>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Sources")}</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><a href="https://www.zh.ch/de/bildung/schulen/volksschule/volksschule-ergaenzende-unterrichtsangebote/heimatliche-sprache-und-kultur-hsk.html" target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>{tr("Canton of Zurich: Heimatliche Sprache und Kultur (HSK)")}</a></li>
            <li><a href="https://www.bs.ch/ed/volksschulen/hsk" target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>{tr("Canton of Basel-Stadt: HSK courses")}</a></li>
            <li><a href="https://www.tamilschool.ch/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>tamilschool.ch</a> · <a href="https://bruhan-mms.org/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>bruhan-mms.org</a> · <a href="https://www.keliswiss.org/aksharakeli/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>keliswiss.org</a></li>
          </ul>
        </section>
      </div>

      <FaqSection faqs={faqs} />
      <RelatedGuides paths={["/living/education", "/living/family", "/community/associations", "/culture/arts"]} />
    </div>
  );
}
