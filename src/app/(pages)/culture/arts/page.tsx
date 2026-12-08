import OrgLogo from "@/components/ui/OrgLogo";
import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import { getTr, seoAlternates } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    alternates: await seoAlternates("/culture/arts"),
  title: tr("Bharatanatyam & Bollywood Dance in Switzerland"),
  description: tr("Bharatanatyam and Bollywood dance classes for kids and adults in Zurich, Zug, Uster, Basel, Geneva and Lausanne, plus Carnatic music, tabla and sitar."),
  keywords: ["Bharatanatyam classes Zurich", "Bollywood dance classes kids Switzerland", "Indian dance school Zurich", "Bharatanatyam Uster", "Bollywood dance Zug", "Indian classical dance Switzerland", "Carnatic music Switzerland", "tabla classes Zurich", "Indian music school Switzerland"],
  openGraph: { images: ["/opengraph-image.jpg"],
    title: tr("Bharatanatyam & Bollywood Dance Classes in Switzerland"),
    description: tr("Find Bharatanatyam and Bollywood dance classes for kids and adults in Zurich, Zug, Uster, Basel and Geneva."),
  },
  };
}

const danceSchools = [
  {
    name: "Chidambareshwara School of Bharathanatyam",
    style: "Bharatanatyam",
    city: "Zurich",
    level: "All levels",
    url: "https://www.chidambareshwara.com/",
    desc: "Tamil-Indian Bharathanatyam institution in Zurich, founded by Mathuschanka Baskaran-Kajeep. Classes in Tamil, English & German at GZ Seebach (Wed) and Buchs ZH (Sat). Level exams and Arangetram recitals."
  },
  {
    name: "Omkara School of Indian Dance",
    style: "Bharatanatyam",
    city: "Geneva",
    level: "All levels",
    url: "https://www.omkara-dance.com/en/home/",
    desc: "Promoting Bharata Natyam in Geneva since 1987. Artistic director Sujatha Venkatesh trained under renowned Masters in Bangalore. ISTD (UK) and CID (France) certifications offered. Source: omkara-dance.com"
  },
  {
    name: "Kalasri — School of Indian Dance & Yoga",
    style: "Bharatanatyam & Yoga",
    city: "Basel",
    level: "All levels",
    url: "https://www.kalasri.com/",
    desc: "The first Indian dance and yoga school in Switzerland, founded in 1976 by Esther Jenny and D. Keshava. Located at Freie Strasse 3, Basel (near Marktplatz). Serves students from Switzerland, Germany, and France."
  },
  {
    name: "Nateschwara Academy of Performing Indian Arts",
    style: "Bharata Natyam & Carnatic Music",
    city: "Baden (near Zurich)",
    level: "Beginner to Teacher Training",
    url: "https://nateschwara.ch/en/",
    desc: "One of the most important Indian performing arts schools outside India, founded 1980 by Vijaya Rao. Offers Bharata Natyam, Carnatic Singing, Hindi & Sanskrit, Yoga & Meditation. Annual Festival of Dance & Music."
  },
  {
    name: "NAVARASA — School of Indian Dance",
    style: "Mohiniyattam & Bollywood",
    city: "Switzerland",
    level: "Beginner to Advanced",
    url: "https://navarasa.ch/",
    desc: "Teaches Mohiniyattam (Kerala classical dance) and Bollywood fusion. Workshops from introductory sessions for beginners to advanced training. Active on Instagram @navarasa_swiss."
  },
  {
    name: "Stuti Aga Dance Company",
    style: "Bharatanatyam Fusion",
    city: "Zurich",
    level: "Classes & Performances",
    url: "https://www.stutiaga.com/portfolio/bharatanatyam/",
    desc: "Zurich-based Bharatanatyam Fusion dance company offering classes, workshops, and performances. Blends classical Bharatanatyam with contemporary elements."
  },
];

const musicGroups = [
  {
    name: "Hans Wettstein — Sitar & Dhrupad Vocal",
    genre: "Sitar, Dhrupad & Khyal Vocal",
    city: "Zurich",
    url: "https://www.sitar.ch/",
    desc: "Sitar and Hindustani vocal (Dhrupad, Khyal) instruction. Hans Wettstein studied Indian classical music in Varanasi for 12 years. Individual and small-group lessons."
  },
  {
    name: "Hindustani Vocal — ADEM Zurich",
    genre: "Hindustani Vocal",
    city: "Zurich",
    url: "https://adem.ch/en/classes/hindustani-vocal",
    desc: "Hindustani vocal classes offered through ADEM (Academy of Dance and Ethnic Music), Zurich. Open to all skill levels."
  },
  {
    name: "Swiss Indian Orchestra",
    genre: "Fusion & Classical",
    city: "Switzerland",
    url: "https://mx3.ch/swiss_indian_orchestra",
    desc: "Orchestra blending Indian classical and Swiss/Western musical traditions. Performs at cultural events and festivals across Switzerland."
  },
];

const yogaStudios = [
  { name: "Art of Living Switzerland", url: "https://www.artofliving.org/", city: "Nationwide", desc: "Sudarshan Kriya, Sahaj Samadhi meditation, and yoga courses by Sri Sri Ravi Shankar." },
  { name: "Isha Foundation Switzerland", url: "https://isha.sadhguru.org", city: "Zurich / Online", desc: "Inner Engineering, Hatha Yoga, and online programmes by Sadhguru." },
  { name: "Brahma Kumaris Switzerland", url: "https://www.brahmakumaris.ch", city: "Zurich / Geneva", desc: "Meditation and spiritual study centres. Free Raja Yoga meditation courses." },
];

const ENRICH_FAQS: Faq[] = [
  { q: "Where can my child learn Bharatanatyam in Switzerland?", a: "Several teachers run Bharatanatyam schools around Zurich, Basel and Geneva; see the dance schools listed above and contact them for trial classes." },
  { q: "Can I learn Hindustani classical singing in Geneva?", a: "Yes. ADEM in Geneva offers Hindustani vocal, bhajan and mantra classes for adults and children, in person or online." },
  { q: "Are there Indian music and dance performances in Switzerland?", a: "Yes. For example, Bharatheeya Kalalayam's Swaralayam 2027 takes place on 23 January 2027 in Uster; our events page lists more." },
  { q: "Are there Indian language classes for children too?", a: "Yes. Tamil, Marathi, Telugu and Malayalam classes are run by associations; see our guide to Indian languages for kids." },
];

const SWARALAYAM_LD = {
  "@context": "https://schema.org", "@type": "Event",
  name: "Swaralayam 2027", startDate: "2027-01-23",
  eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: { "@type": "Place", name: "Stadthofsaal Uster", address: { "@type": "PostalAddress", streetAddress: "Theaterstrasse 1", postalCode: "8610", addressLocality: "Uster", addressCountry: "CH" } },
  organizer: { "@type": "Organization", name: "Bharatheeya Kalalayam", url: "https://bharatheeyakalalayam.org/" },
  url: "https://bharatheeyakalalayam.org/index.php/swaralaya-2027/",
};

export default async function ArtsPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader width="4xl"
        title={tr("Music & Dance")}
        subtitle={tr("From Bharatanatyam to Bhangra — Switzerland's Indian arts community offers classical training, Bollywood fitness, and live music across all major cities.")}
        badge={tr("Arts & Culture")}
        gradient="from-rose-500 to-pink-600"
        heroImage="/images/heroes/culture-arts.webp"
        heroImageAlt={tr("Indiaspora Switzerland cultural dialogue event with Bharatanatyam dancer and alphorn")}
        heroImagePosition="center 25%"
        breadcrumbs={[
          { label: tr("Culture & Arts"), href: tr.href("/culture") },
          { label: tr("Music & Dance") },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-6">
        <p style={{ color: "var(--text-2)", lineHeight: 1.7 }}>{tr("You can learn Bharatanatyam, Kathak, Hindustani and Carnatic music, tabla and sitar in Switzerland, mostly from teachers based around Zurich, Basel and Geneva. Community music and dance evenings are held through the year.")}</p>
        <KeyFacts checked="2026-12-05" facts={[
            { text: "ADEM in Geneva offers Hindustani classical vocal classes for adults and children, in person or online; in person costs CHF 70 per hour for adults and CHF 45 for children.", source: "https://adem.ch/en/classes/hindustani-vocal" },
            { text: "Bharatheeya Kalalayam holds Swaralayam 2027, a music and dance night, on Saturday 23 January 2027 at Stadthofsaal Uster.", source: "https://bharatheeyakalalayam.org/index.php/swaralaya-2027/" }
        ]} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <section>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Dance Schools & Classes")}</h2>
          <p className="mb-8" style={{ color: "var(--text-2)" }}>{tr("Classical and contemporary Indian dance across Switzerland")}</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {danceSchools.map((d) => (
              <a key={d.name} href={d.url} target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-5 card-hover block group">
                <div className="flex justify-between items-start mb-2">
                  <OrgLogo name={d.name} />
                  <h3 className="font-semibold text-sm flex-1 mr-2 group-hover:text-rose-400 transition-colors" style={{ color: "var(--text)" }}>{d.name}</h3>
                  <span className="text-xs bg-rose-500/20 text-rose-400 px-2 py-1 rounded-full shrink-0">{tr(d.city)}</span>
                </div>
                <p className="text-xs mb-1" style={{ color: "var(--text-3)" }}>{tr(d.style)} &middot; {tr(d.level)}</p>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(d.desc)}</p>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Music Teachers & Groups")}</h2>
          <p className="mb-8" style={{ color: "var(--text-2)" }}>{tr("Carnatic, Hindustani, and fusion music communities in Switzerland")}</p>
          <div className="grid md:grid-cols-2 gap-5">
            {musicGroups.map((m) => (
              m.url ? (
                <a key={m.name} href={m.url} target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-5 card-hover block group">
                  <div className="flex justify-between items-start mb-2">
                    <OrgLogo name={m.name} />
                    <h3 className="font-semibold group-hover:text-rose-400 transition-colors" style={{ color: "var(--text)" }}>{m.name}</h3>
                    <span className="text-xs" style={{ color: "var(--text-2)" }}>{tr(m.city)}</span>
                  </div>
                  <p className="text-xs text-rose-400 mb-2">{tr(m.genre)}</p>
                  <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(m.desc)}</p>
                </a>
              ) : (
                <div key={m.name} className="glass rounded-2xl p-5">
                  <div className="flex justify-between items-start mb-2">
                    <OrgLogo name={m.name} />
                    <h3 className="font-semibold" style={{ color: "var(--text)" }}>{m.name}</h3>
                    <span className="text-xs" style={{ color: "var(--text-2)" }}>{tr(m.city)}</span>
                  </div>
                  <p className="text-xs text-rose-400 mb-2">{tr(m.genre)}</p>
                  <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(m.desc)}</p>
                </div>
              )
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Yoga & Wellness")}</h2>
          <p className="mb-8" style={{ color: "var(--text-2)" }}>{tr("Indian spiritual and wellness organisations in Switzerland")}</p>
          <div className="grid md:grid-cols-3 gap-4">
            {yogaStudios.map((y) => (
              <a key={y.name} href={y.url} target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-5 card-hover block group">
                <OrgLogo name={y.name} />
                <h3 className="font-semibold text-sm mb-1 group-hover:text-rose-400 transition-colors" style={{ color: "var(--text)" }}>{y.name}</h3>
                <p className="text-xs mb-2" style={{ color: "var(--text-3)" }}>{tr(y.city)}</p>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(y.desc)}</p>
              </a>
            ))}
          </div>
        </section>
      </div>
      <FaqSection faqs={ENRICH_FAQS} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SWARALAYAM_LD) }} />
      <RelatedGuides paths={["/culture/festivals", "/events", "/community/associations", "/culture/cinema"]} />
    </div>
  );
}
