import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import RelatedGuides from "@/components/guide/RelatedGuides";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import CatalogueBrowser, { type CatSection } from "@/components/spiritual/CatalogueBrowser";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import { rich } from "@/lib/i18n/rich";
import { CATALOGUE } from "@/lib/devotionalGuide";

const PATH = "/community/spiritual/prayers-pujas-guide";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  const title = tr("Hindu mantras, stotras, pujas, bhajans and festival vidhanams: a source guide");
  const description = tr("About 400 mantras, Vedic suktas, stotras by deity, daily shlokas, puja steps, festival pooja vidhanams by tithi and bhajan traditions, each with the scripture or composer it comes from.");
  return {
    title, description, alternates: await seoAlternates(PATH),
    keywords: ["Hindu mantras list", "stotras by deity", "pooja vidhanam", "festival puja procedure", "shodashopachara puja steps", "bhajans by language", "Vishnu Sahasranama source", "Hindu prayers Switzerland"],
    openGraph: { images: ["/opengraph-image.jpg"], title, description },
  };
}

// Column headings per table. `name: true` means the first column is a proper name (a hymn title or its opening words) and stays as written.
const STOTRA = ["Stotra", "Source or author", "Form and use"];
const TABLES: Record<string, { head: string[]; name?: boolean }> = {
  layers: { head: ["Layer", "What it contains", "Examples in this guide", "How fixed is the text"] },
  vedic: { head: ["Mantra", "Source", "Use and notes"], name: true },
  suktas: { head: ["Sukta", "Source", "Use and notes"], name: true },
  nama: { head: ["Mantra", "Deity", "Source", "Notes"], name: true },
  ganesha: { head: STOTRA, name: true }, shiva: { head: STOTRA, name: true }, vishnu: { head: STOTRA, name: true }, rama: { head: STOTRA, name: true },
  krishna: { head: STOTRA, name: true }, devi: { head: STOTRA, name: true }, skanda: { head: STOTRA, name: true }, others: { head: STOTRA, name: true },
  daily: { head: ["Opening words", "When", "Source and meaning"], name: true },
  forms: { head: ["Form", "Meaning", "Example"], name: true },
  pujas: { head: ["Rite", "Category", "What happens", "Texts used"] },
  festivals: { head: ["Festival", "Tithi", "Deity", "Core vidhanam", "Recitations"] },
  monthly: { head: ["Observance", "When", "Practice", "Recitations"] },
  bhajans: { head: ["Tradition", "Language", "Composers", "Representative pieces"] },
  parayana: { head: ["Text", "Size", "Customary reading", "Source"], name: true },
  caveats: { head: ["Issue", "What happens", "What to do"] },
};

const STEPS = [
  "Achamana: sipping water with the Keshava names",
  "Dipa prajvalana: lighting the lamp",
  "Pranayama and sankalpa: stating the place, the date (tithi, vara, nakshatra) and the purpose",
  "Ganapati puja: a turmeric Ganesha, for the removal of obstacles",
  "Kalasha, shankha and ghanta puja: sanctifying the water pot, conch and bell",
  "Dhyana and avahana: the meditation verse, then inviting the deity",
  "Asana: offering a seat",
  "Padya, arghya, achamaniya: water for the feet, hands and mouth",
  "Snana or abhisheka: the bath, with panchamrita on festival days",
  "Vastra, yajnopavita, abharana: cloth, sacred thread and ornaments",
  "Gandha, akshata, pushpa: sandal paste, rice and flowers",
  "Anga puja and ashtottara: worship of the limbs and the 108 names",
  "Dhupa and dipa: incense and lamp",
  "Naivedya and tambula: the food offering and betel",
  "Nirajana (aarti) and mantra pushpa",
  "Pradakshina and namaskara: circumambulation and prostration",
  "Vrata katha: the story, on vrata days",
  "Kshamapana and udvasana: asking pardon and the farewell",
];

type Source = { name: string; url?: string; best: string; note: string };
// Sites checked reachable on 14 December 2026. Printed works carry no link.
const SOURCES: Source[] = [
  { name: "sanskritdocuments.org", url: "https://sanskritdocuments.org", best: "The largest free collection of Sanskrit stotras and scriptures, in many scripts, sorted by deity", note: "Typed by volunteers. Each file states whether it has been proofread; check that line" },
  { name: "GRETIL (University of Göttingen)", url: "https://gretil.sub.uni-goettingen.de", best: "Scholarly e-texts of the Vedas, epics, Puranas and Agamas", note: "Academic standard with stated source editions; plain transliteration, no translations" },
  { name: "vedicheritage.gov.in", url: "https://vedicheritage.gov.in", best: "Audio and text of the four Vedas by shakha; a Government of India portal", note: "Authoritative for Vedic recitation with correct svara" },
  { name: "Muktabodha Digital Library", url: "https://muktabodha.org", best: "Shaiva Agamas and Tantras from manuscripts", note: "The main online source for Agama texts; specialist material" },
  { name: "Gita Supersite (IIT Kanpur)", url: "https://www.gitasupersite.iitk.ac.in", best: "The Gita with classical commentaries, and the Upanishads", note: "Academic host; reliable texts" },
  { name: "Valmiki Ramayana (IIT Kanpur)", url: "https://www.valmiki.iitk.ac.in", best: "The Valmiki Ramayana with translation", note: "Academic host; reliable texts" },
  { name: "valmikiramayan.net", url: "https://www.valmikiramayan.net", best: "Verse-by-verse Valmiki Ramayana with word meanings", note: "Good for locating a sarga; some kandas are incomplete" },
  { name: "wisdomlib.org", url: "https://www.wisdomlib.org", best: "English translations of the Puranas and a cross-referenced glossary", note: "Uses older public-domain translations; good for finding chapter numbers" },
  { name: "sacred-texts.com", url: "https://www.sacred-texts.com", best: "Nineteenth-century English translations, such as Griffith's Rigveda and Ganguli's Mahabharata", note: "Dated language and scholarship; useful because complete" },
  { name: "vedabase.io", url: "https://vedabase.io", best: "The Bhagavata Purana and the Gita with word-for-word meaning", note: "Translations and commentary are those of the Gaudiya (ISKCON) school" },
  { name: "stotranidhi.com", url: "https://stotranidhi.com", best: "Stotras in Telugu, Kannada, Tamil, Devanagari and Latin script", note: "Convenient for South Indian scripts; most pages cite no source" },
  { name: "vignanam.org (Vaidika Vignanam)", url: "https://vignanam.org", best: "Stotras and Vedic suktas with svara marks in many scripts", note: "Widely used for chanting practice; cross-check rare texts" },
  { name: "prapatti.com", url: "https://prapatti.com", best: "Sri Vaishnava stotras of Desika, Ramanuja and the Alvars as PDFs", note: "Carefully typeset within the Sri Vaishnava tradition" },
  { name: "kamakoti.org", url: "https://www.kamakoti.org", best: "Works of Adi Shankara and puja kalpas published by the Kanchi matha", note: "Authoritative for Smarta practice" },
  { name: "sringeri.net", url: "https://www.sringeri.net", best: "Works of Adi Shankara and stotras published by the Sringeri matha", note: "Authoritative for Smarta practice" },
  { name: "shaivam.org", url: "https://shaivam.org", best: "Shaiva stotras, the complete Tirumurai and Agama material", note: "Comprehensive for Tamil and Sanskrit Shaiva texts" },
  { name: "Project Madurai", url: "https://www.projectmadurai.org", best: "Tamil classics: Tevaram, Divya Prabandham, Tiruppugazh", note: "Volunteer e-texts of printed editions" },
  { name: "drikpanchang.com", url: "https://www.drikpanchang.com", best: "Festival dates and tithi timings for your city, and step lists for pujas", note: "Set your location first. Its puja procedures follow one North Indian pattern" },
  { name: "archive.org", url: "https://archive.org", best: "Scans of printed stotra collections and puja manuals", note: "Quality depends on the scanned edition" },
  { name: "Gita Press, Gorakhpur", best: "Durga Saptashati, Ramcharitmanas, Stotra Ratnavali, Nitya Karma Puja Prakash", note: "Printed. The standard low-cost editions in Hindi and Sanskrit" },
  { name: "Brihat Stotra Ratnakara", best: "Several hundred Sanskrit stotras in one volume", note: "Printed. The classic anthology, issued by several publishers" },
  { name: "Mantra Pushpam (Ramakrishna Math)", best: "Vedic suktas and Upanishads with svara", note: "Printed. The standard chanting book in South India" },
  { name: "Nirnayasindhu (1612), Dharmasindhu (1790)", best: "Rules for deciding which day a festival falls on", note: "Printed. The digests behind most printed panchangas" },
];

const FAQS: Faq[] = [
  { q: "What is the difference between a mantra, a stotra and a bhajan?", a: "A mantra is a fixed sound formula used for japa, puja or homa, and Vedic mantras carry pitch accents. A stotra is a hymn of praise in classical metre that anyone may recite. A bhajan is a devotional song in a spoken language, set to music." },
  { q: "What are the sixteen steps of a puja (shodashopachara)?", a: "They are the sixteen services offered to the deity as to an honoured guest: invitation, seat, water for the feet, hands and mouth, bath, cloth, sacred thread, sandal paste, flowers, incense, lamp, food, betel, aarti and circumambulation with prostration. Lists differ slightly between traditions." },
  { q: "Where does the Vishnu Sahasranama come from?", a: "From the Anushasana Parva of the Mahabharata, where Bhishma teaches the thousand names of Vishnu to Yudhishthira. It is chapter 149 in the common edition and chapter 135 in the critical edition." },
  { q: "Why does a festival fall on a different date in Switzerland than in India?", a: "A festival follows a tithi, which is an astronomical interval. The same tithi can cover sunrise on different civil dates in India and in Europe, so use a panchang calculated for your own city.", links: [{ label: "Festival dates for your city", href: "/panchang/festivals" }] },
  { q: "Can I read the full text of these stotras on Indiaspora?", a: "Yes, for many of them. The stotra library on the Temples & Spiritual page has hundreds of stotras, aartis and chalisas that you can read in ten Indian scripts.", links: [{ label: "Stotras & prayers", href: "/community/spiritual?tab=stotras" }] },
];

export default async function DevotionalGuidePage() {
  const tr = await getTr();
  const total = Object.values(CATALOGUE).reduce((n, rows) => n + rows.length, 0) + SOURCES.length;
  const link = (h: string) => (c: React.ReactNode) => <Link href={tr.href(h)} style={{ color: "var(--in-hi)", textDecoration: "underline" }}>{c}</Link>;

  const Table = ({ id }: { id: string }) => {
    const t = TABLES[id];
    return (
      <div data-cat={id}>
        <div className="rounded-2xl overflow-x-auto" style={{ background: "var(--surface)", border: "1px solid var(--border-2)" }}>
          <table className="w-full text-sm">
            <thead><tr>{t.head.map((h) => <th key={h} scope="col" className="text-left p-2">{tr(h)}</th>)}</tr></thead>
            <tbody>
              {CATALOGUE[id].map((r) => (
                <tr key={r[0]}>{r.map((c, i) => <td key={i} className="p-2">{i === 0 && t.name ? c : tr(c)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };
  const H2 = ({ children }: { id: string; children: React.ReactNode }) => <h2 className="sr-only" style={{ color: "var(--text)" }}>{children}</h2>;
  const P = ({ children }: { children: React.ReactNode }) => <p className="mb-3 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.6, maxWidth: "110ch" }}>{children}</p>;

  const sections: CatSection[] = [
    { id: "layers", label: tr("Sources"), cats: [{ id: "about", label: tr("About this guide") }, { id: "layers", label: tr("Where the material comes from") }] },
    { id: "mantras", label: tr("Mantras"), cats: [{ id: "vedic", label: tr("Vedic and shanti mantras") }, { id: "suktas", label: tr("Vedic suktas") }, { id: "nama", label: tr("Nama and bija mantras") }] },
    { id: "stotras", label: tr("Stotras"), cats: [{ id: "ganesha", label: tr("Ganesha") }, { id: "shiva", label: tr("Shiva") }, { id: "vishnu", label: tr("Vishnu") }, { id: "rama", label: tr("Rama and Hanuman") }, { id: "krishna", label: tr("Krishna") }, { id: "devi", label: tr("Devi") }, { id: "skanda", label: tr("Subrahmanya") }, { id: "others", label: tr("Surya, Guru and others") }] },
    { id: "daily", label: tr("Daily shlokas"), cats: [{ id: "daily", label: tr("Daily shlokas") }] },
    { id: "forms", label: tr("Forms of hymn"), cats: [{ id: "forms", label: tr("Forms of hymn") }] },
    { id: "puja", label: tr("Puja"), cats: [{ id: "steps", label: tr("Steps of a home puja") }, { id: "pujas", label: tr("Types of puja and rite") }] },
    { id: "festivals", label: tr("Festival vidhanams"), cats: [{ id: "festivals", label: tr("Festivals through the year") }, { id: "monthly", label: tr("Monthly and weekly observances") }] },
    { id: "bhajans", label: tr("Bhajans"), cats: [{ id: "bhajans", label: tr("Bhajans, kirtans and aartis") }] },
    { id: "parayana", label: tr("Parayana"), cats: [{ id: "parayana", label: tr("Parayana") }] },
    { id: "sources", label: tr("Source assessment"), cats: [{ id: "sources", label: tr("Online and printed sources") }, { id: "caveats", label: tr("Why sources disagree") }] },
  ];

  return (
    <div>
      <PageHeader width="6xl"
        title={tr("Mantras, stotras, pujas, bhajans and festival vidhanams")}
        subtitle={tr("A finding-aid to Hindu devotional practice. Every entry names the scripture or composer it comes from, so you can locate the full text in a reliable edition.")}
        badge={tr("🕉️ Source guide")}
        breadcrumbs={[{ label: tr("Community"), href: tr.href("/community") }, { label: tr("Temples & Spiritual"), href: tr.href("/community/spiritual") }, { label: tr("Prayers & pujas guide") }]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <CatalogueBrowser sections={sections} total={total}>
        <section data-sec="layers">
          <H2 id="layers">{tr("Where the material comes from")}</H2>
          <P>{tr("Almost everything recited in a Hindu home or temple belongs to one of eight layers. Knowing the layer tells you how fixed the text is, who may recite it by custom, and where to look for it.")}</P>
          <div data-cat="about" className="rounded-2xl p-5 sm:p-6" style={{ background: "var(--in-bg)", border: "1px solid var(--border-2)" }}>
            <p className="mb-4" style={{ color: "var(--text-2)", lineHeight: 1.7, maxWidth: "75ch" }}><strong style={{ color: "var(--text)" }}>{tr("Scope.")}</strong> {tr("No list of this material can be complete. The Rigveda alone has 1,028 hymns, the Puranas hold thousands of stotras, and every region, sampradaya and temple adds its own. This guide covers about 400 of the most widely used items across Smarta, Vaishnava, Shaiva and Shakta practice and the major languages.")}</p>
            <p className="mb-4" style={{ color: "var(--text-2)", lineHeight: 1.7, maxWidth: "75ch" }}><strong style={{ color: "var(--text)" }}>{tr("How it was compiled.")}</strong> {tr("From the primary texts and the standard printed and online editions listed in the last section. Verse and chapter numbers follow the common editions; where recensions disagree, the entry says so. Regional customs vary widely, and your family or temple tradition takes precedence over any list.")}</p>
            <p style={{ color: "var(--text-2)", lineHeight: 1.7, maxWidth: "75ch" }}>{rich(tr("This page is a map, not the texts themselves. To read a hymn in full, open the <lib>stotra library</lib>, and for exact festival dates in your Swiss city use the <fest>festival calendar of the panchang</fest>."), { lib: link("/community/spiritual?tab=stotras"), fest: link("/panchang/festivals") })}</p>
          </div>
          <Table id="layers" />
        </section>

        <section data-sec="mantras">
          <H2 id="mantras">{tr("Mantras")}</H2>
          <P>{tr("A mantra is a fixed sound formula used for japa, puja or homa. Vedic mantras carry pitch accents (svara) and are traditionally learned by ear from a teacher. Bija mantras from the Tantras are traditionally given by a guru. Nama mantras are open to everyone.")}</P>
          <Table id="vedic" />
          <Table id="suktas" />
          <Table id="nama" />
        </section>

        <section data-sec="stotras">
          <H2 id="stotras">{tr("Stotras by deity")}</H2>
          <P>{tr("A stotra is a hymn of praise in classical metre, free to recite without initiation. Attributions to Adi Shankara are traditional; scholars accept some and question others, and the entries follow the traditional ascription.")}</P>
          <Table id="ganesha" />
          <Table id="shiva" />
          <Table id="vishnu" />
          <Table id="rama" />
          <Table id="krishna" />
          <Table id="devi" />
          <Table id="skanda" />
          <Table id="others" />
        </section>

        <section data-sec="daily">
          <H2 id="daily">{tr("Daily shlokas")}</H2>
          <P>{tr("Short verses tied to moments of the day. Most children learn these first.")}</P>
          <Table id="daily" />
        </section>

        <section data-sec="forms">
          <H2 id="forms">{tr("Forms of hymn")}</H2>
          <P>{tr("The name of a hymn usually tells you its shape. This glossary decodes the suffixes.")}</P>
          <Table id="forms" />
        </section>

        <section data-sec="puja">
          <H2 id="puja">{tr("Puja: procedure and types")}</H2>
          <P>{tr("Every festival vidhanam is the same skeleton with a different deity, a different naivedya and a different vrata katha. Learn the skeleton once and each festival becomes a variation.")}</P>
          <div data-cat="steps">
            <ol className="list-decimal pl-6 grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
              {STEPS.map((s) => <li key={s}>{tr(s)}</li>)}
            </ol>
            <p className="mt-4" style={{ color: "var(--text-2)", lineHeight: 1.7, maxWidth: "75ch" }}>{tr("Steps 6 to 16 are the shodashopachara, the sixteen services; lists differ slightly between the Grihya Sutra and Agama traditions. The short form is the panchopachara: gandha, pushpa, dhupa, dipa, naivedya.")}</p>
          </div>
          <Table id="pujas" />
        </section>

        <section data-sec="festivals">
          <H2 id="festivals">{tr("Festival pooja vidhanams")}</H2>
          <P>{tr("Ordered through the lunar year from Chaitra. Month names follow the amanta system (the month ends at new moon) used in South and West India; in the North Indian purnimanta system, a dark-fortnight festival falls under the next month's name. Dates are given by tithi because the calendar date changes every year and can differ by a day between India and Switzerland.")}</P>
          <Table id="festivals" />
          <Table id="monthly" />
        </section>

        <section data-sec="bhajans">
          <H2 id="bhajans">{tr("Bhajans, kirtans and aartis")}</H2>
          <P>{tr("Unlike mantra and stotra, this layer is in the spoken languages, set to music, and still growing. Listed by tradition with representative pieces.")}</P>
          <Table id="bhajans" />
        </section>

        <section data-sec="parayana">
          <H2 id="parayana">{tr("Parayana")}</H2>
          <P>{tr("Scriptures read through over a fixed number of days as a discipline in itself.")}</P>
          <Table id="parayana" />
        </section>

        <section data-sec="sources">
          <H2 id="sources">{tr("Assessment of sources")}</H2>
          <P>{tr("What each source is good for, and what to watch for.")}</P>
          <div data-cat="sources">
            <div className="rounded-2xl overflow-x-auto" style={{ background: "var(--surface)", border: "1px solid var(--border-2)" }}>
              <table className="w-full text-sm">
                <thead><tr>{["Source", "Best for", "Reliability and cautions"].map((h) => <th key={h} scope="col" className="text-left p-2">{tr(h)}</th>)}</tr></thead>
                <tbody>
                  {SOURCES.map((s) => (
                    <tr key={s.name}>
                      <td className="p-2">{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a> : s.name}</td>
                      <td className="p-2">{tr(s.best)}</td>
                      <td className="p-2">{tr(s.note)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Table id="caveats" />
        </section>
        </CatalogueBrowser>
      </div>

      <FaqSection faqs={FAQS.map((f) => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map((l) => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />
      <RelatedGuides paths={["/community/spiritual", "/culture/festival-calendar", "/culture/festivals"]} />
    </div>
  );
}
