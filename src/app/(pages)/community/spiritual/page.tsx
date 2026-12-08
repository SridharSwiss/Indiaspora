import OrgLogo from "@/components/ui/OrgLogo";
import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import { getTr, seoAlternates } from "@/lib/i18n/server";

type Tr = Awaited<ReturnType<typeof getTr>>;

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    alternates: await seoAlternates("/community/spiritual"),
  title: tr("Hindu Temples & Pandits in Switzerland"),
  description: tr("Hindu temples, pandit services for Gruhapravesha, Satyanarayan Puja and rituals, yoga ashrams, and satsang groups across Switzerland."),
  keywords: ["Hindu temples Switzerland", "pandit Switzerland", "Hindu priest Switzerland", "Gruhapravesha Switzerland", "puja ceremony Zurich", "Satyanarayan puja Switzerland", "Hindu priest Zurich", "Gurdwara Switzerland", "Gurdwara Langenthal", "ISKCON Zurich Sunday feast", "Hindu temple Bern", "Hindu temple Lucerne", "Sivananda yoga Geneva"],
  openGraph: { images: ["/opengraph-image.jpg"],
    title: tr("Hindu Temples & Pandits in Switzerland"),
    description: tr("Hindu temples, pandit services for Gruhapravesha, Satyanarayan Puja and rituals, yoga ashrams, and satsang groups across Switzerland."),
  },
  };
}

type Place = { name: string; url: string | null; city: string; desc: string };

// Entries checked against each organisation's own website (Nov 2026)
const temples: Place[] = [
  { name: "Arulmihu Sivan Temple (Sri Sivasubramaniar)", url: "https://sivankovil.ch", city: "Glattbrugg (Zurich)", desc: "Run by Saivath Thamizh Sangam. Industriestrasse 34, 8152 Glattbrugg. Open 09:00–14:00 and 18:00–21:00; pujas at 09:00, 12:00 and 19:00. Source: sivankovil.ch" },
  { name: "Krishna Tempel Zürich (ISKCON)", url: "https://www.krishna.ch", city: "Zurich", desc: "Hare Krishna temple at Bergstrasse 54, 8032 Zurich, active for over 40 years. Open daily from 04:30 (Mon–Sat until 19:15, Sun until 21:30). Tel +41 44 262 33 88. Source: krishna.ch" },
  { name: "Arulgnanamigu Gnanalingesurar Tempel", url: "https://haus-der-religionen.ch/hindus/", city: "Bern", desc: "Shiva temple in the Haus der Religionen, Europaplatz 1, 3008 Bern, run by Verein Saivanerikoodam. Open daily 09:00–20:30, prayers 19:00–20:30; visitors welcome. Source: haus-der-religionen.ch" },
  { name: "Sri Vishnu Thurkkai Amman Temple", url: "https://www.srivishnuthurkkaswiss.com", city: "Dürnten (Zurich)", desc: "Vishnu and Durga (Thurkkai Amman) temple at Edikerstrasse 24, 8635 Dürnten. Pooja list and calendar on the website. Source: srivishnuthurkkaswiss.com" },
  { name: "Arulmigu Durga Amman Temple (Amman Kovil)", url: "https://www.ammankovil.ch", city: "Root (Lucerne)", desc: "Durga Amman temple at Bahnhofstrasse 19a, 6037 Root. Tel +41 41 450 02 84. Source: ammankovil.ch" },
  { name: "BAPS Swaminarayan Satsang", url: "https://www.baps.org", city: "Global network", desc: "Part of the global BAPS Swaminarayan network. A Swiss venue could not be confirmed on an official site; check baps.org for current details." },
];

// Yoga & meditation centres (Nov 2026)
const yoga: Place[] = [
  { name: "Art of Living", url: null, city: "Global network", desc: "Sudarshan Kriya, yoga and meditation programmes by Sri Sri Ravi Shankar. The previous Swiss page link is broken and Swiss centres could not be confirmed." },
  { name: "Brahma Kumaris Switzerland", url: "https://www.brahmakumaris.ch", city: "Switzerland", desc: "Raja Yoga meditation, mindfulness and spiritual education classes. Source: brahmakumaris.ch" },
  { name: "Chinmaya Mission", url: "https://chinmayamission.com", city: "Global network", desc: "Vedanta study, Gita jnana yajna and Bala Vihar children's programme. Global site; no Swiss centre confirmed." },
  { name: "Isha Foundation", url: "https://isha.sadhguru.org", city: "Global network", desc: "Inner Engineering and Sadhguru programmes. Global site; no Swiss centre confirmed." },
  { name: "Centre Sivananda de Yoga Vedanta Genève", url: "https://www.sivananda.ch", city: "Geneva", desc: "Classical Hatha Yoga and Vedanta based on Swami Sivananda's teachings. 1 rue des Minoteries, 1205 Genève. Source: sivananda.ch" },
];

// Home rituals: contact a temple directly (Nov 2026)
const pandits: Place[] = [
  { name: "Krishna Tempel Zürich (ISKCON)", url: "https://www.krishna.ch", city: "Zurich", desc: "For questions about Vaishnav rituals or ceremonies, contact the temple: +41 44 262 33 88, info@krishna.ch. Bergstrasse 54, 8032 Zurich." },
  { name: "Arulmihu Sivan Temple", url: "https://sivankovil.ch", city: "Glattbrugg (Zurich)", desc: "Contact the temple office via sivankovil.ch for enquiries about pujas and ceremonies. Industriestrasse 34, 8152 Glattbrugg." },
];

// Gurdwaras (Nov 2026)
const gurdwaras: Place[] = [
  { name: "Gurdwara Sahib Switzerland", url: "https://gurdwarasahib.com", city: "Langenthal (Bern)", desc: "Dennliweg 31A, 4900 Langenthal. Darshan, langar (free community meals) and religious services. Tel 062 293 13 13, info@gurdwarasahib.com. Source: gurdwarasahib.com" },
];

// Satsang & devotional groups (Nov 2026)
const satsang: Place[] = [
  { name: "Hindu Swayamsevak Sangh (HSS)", url: "https://www.hssworld.org", city: "Global network", desc: "Shakha, Sanskrit classes, seva projects and Hindu cultural programmes. Swiss shakhas not confirmed." },
  { name: "Gayatri Parivar / AWGP", url: "https://www.awgp.org", city: "Global network", desc: "Gayatri mantra sadhana, yagna and spiritual workshops. Global site; no Swiss branch confirmed." },
];

const PAGE_FAQS: Faq[] = [
  { q: "Where is the largest Hindu temple near Zurich?", a: "Arulmihu Sivan Temple (Sivan Kovil), Industriestrasse 34, 8152 Glattbrugg. Open 09:00–14:00 and 18:00–21:00, with pujas at 09:00, 12:00 and 19:00. Source: sivankovil.ch", links: [{ label: "sivankovil.ch", href: "https://sivankovil.ch" }] },
  { q: "Is there a Gurdwara in Switzerland?", a: "Yes: Gurdwara Sahib Switzerland, Dennliweg 31A, 4900 Langenthal (tel 062 293 13 13). Source: gurdwarasahib.com", links: [{ label: "gurdwarasahib.com", href: "https://gurdwarasahib.com/" }] },
  { q: "Is there a Hindu temple in Bern?", a: "Yes: the Gnanalingesurar Shiva temple inside the Haus der Religionen, Europaplatz 1, 3008 Bern. Open daily 09:00–20:30. Source: haus-der-religionen.ch", links: [{ label: "Haus der Religionen", href: "https://haus-der-religionen.ch/hindus/" }] },
  { q: "Where is the ISKCON / Hare Krishna temple in Zurich?", a: "Krishna Tempel, Bergstrasse 54, 8032 Zurich, open daily from 04:30. Tel +41 44 262 33 88. Source: krishna.ch", links: [{ label: "krishna.ch", href: "https://www.krishna.ch" }] },
  { q: "Is there a Hindu temple in Lucerne?", a: "Yes: Arulmigu Durga Amman Temple, Bahnhofstrasse 19a, 6037 Root. Source: ammankovil.ch", links: [{ label: "ammankovil.ch", href: "https://www.ammankovil.ch" }] },
  { q: "Where can I do Sivananda yoga in Geneva?", a: "At the Centre Sivananda de Yoga Vedanta, 1 rue des Minoteries, 1205 Genève. Source: sivananda.ch", links: [{ label: "sivananda.ch", href: "https://www.sivananda.ch" }] },
];

function PlaceCard({ p, tr }: { tr: Tr; p: Place }) {
  const inner = (
    <>
      <div className="flex items-start justify-between gap-2 mb-2">
        <OrgLogo name={p.name} size={36} />
        <h3 className="font-semibold text-sm leading-tight" style={{ color: "var(--text)" }}>{p.name}</h3>
        <span className="shrink-0 text-xs px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-400 border border-purple-500/20">{tr(p.city)}</span>
      </div>
      <p className="text-xs leading-relaxed" style={{ color: "var(--text-2)" }}>{tr(p.desc)}</p>
    </>
  );
  return p.url ? (
    <a href={p.url} target="_blank" rel="noopener noreferrer" className="glass rounded-xl p-5 card-hover block group">{inner}</a>
  ) : (
    <div className="glass rounded-xl p-5">{inner}</div>
  );
}

export default async function SpiritualPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader width="4xl"
        title={tr("Hindu Temples, Pandits & Spiritual Centres in Switzerland")}
        subtitle={tr("Find Hindu temples, qualified pandits for home rituals (Gruhapravesha, Satyanarayan Puja), yoga ashrams, and satsang communities across Switzerland.")}
        badge={tr("🕉️ Spiritual Community")}
        heroImage="/images/heroes/community-spiritual.webp"
        heroImageAlt={tr("Indian cultural and spiritual event in Switzerland")}
        heroImagePosition="center 25%"
        breadcrumbs={[{ label: tr("Community"), href: tr.href("/community") }, { label: tr("Temples & Spiritual") }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-6">
        <p style={{ color: "var(--text-2)", lineHeight: 1.7 }}>{tr("There are Hindu temples in and around Zurich, Bern and Lucerne, a Krishna (ISKCON) temple in central Zurich, and gurdwaras for the Sikh community. Most welcome visitors; take off your shoes and check each temple's timings before you go.")}</p>
        <KeyFacts checked="2026-12-05" facts={[
            { text: "The Krishna temple at Bergstrasse 54, Zurich, opens daily from 04:30, until 19:15 Monday to Saturday and until 21:30 on Sundays.", source: "https://www.krishna.ch" },
            { text: "The Shiva temple in the Haus der Religionen, Europaplatz 1, Bern, is open daily 09:00–20:30, with prayers from 19:00.", source: "https://haus-der-religionen.ch/hindus/" },
            { text: "Visitors are welcome at the Bern temple: remove shoes and hats, bring no meat, do not touch the statues, and walk clockwise.", source: "https://haus-der-religionen.ch/hindus/" }
        ]} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <section className="mb-12">
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--text)" }}>{tr("Hindu Priests & Pandit Services")}</h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-2)" }}>{tr("For Gruhapravesha (housewarming), Satyanarayan Puja, Namkaran and other rituals, contact a temple directly")}</p>
          <div className="glass rounded-2xl p-5 mb-4 border border-orange-500/20">
            <p className="text-sm" style={{ color: "var(--text-2)" }}>
              <strong style={{ color: "var(--text)" }}>{tr("Need a Hindu priest in Switzerland?")}</strong> {tr("Finding a qualified pandit for Gruhapravesha (Griha Pravesh), Satyanarayan Puja, Namkaran, Upanayana, or other home rituals is one of the most common requests in the Swiss Indian community. We list no individual priests; the temples below can answer enquiries directly.")}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pandits.map((p) => <PlaceCard tr={tr} key={p.name} p={p} />)}
          </div>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--text)" }}>{tr("Hindu Temples")}</h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-2)" }}>{tr("Temples and Hindu prayer centres in Switzerland")}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {temples.map((p) => <PlaceCard tr={tr} key={p.name} p={p} />)}
          </div>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--text)" }}>{tr("Yoga & Meditation Centres")}</h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-2)" }}>{tr("Indian yoga traditions, pranayama and meditation in Switzerland")}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {yoga.map((p) => <PlaceCard tr={tr} key={p.name} p={p} />)}
          </div>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--text)" }}>{tr("Satsang & Devotional Groups")}</h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-2)" }}>{tr("Community bhajans, kathas and devotional gatherings")}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {satsang.map((p) => <PlaceCard tr={tr} key={p.name} p={p} />)}
          </div>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-bold mb-1" style={{ color: "var(--text)" }}>{tr("Gurdwaras in Switzerland")}</h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-2)" }}>{tr("Sikh prayer centres and Gurdwaras serving the Punjabi community across Switzerland")}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {gurdwaras.map((p) => <PlaceCard tr={tr} key={p.name} p={p} />)}
          </div>
        </section>
        <p className="text-xs mb-4" style={{ color: "var(--text-2)" }}>{tr("Haus der Religionen in Bern also houses a mosque, a Buddhist centre and a church:")} <a href="https://haus-der-religionen.ch/" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300">haus-der-religionen.ch</a></p>
      </div>
      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />
      <RelatedGuides paths={["/community/associations", "/culture/festival-calendar", "/culture/festivals", "/events"]} />
    </div>
  );
}
