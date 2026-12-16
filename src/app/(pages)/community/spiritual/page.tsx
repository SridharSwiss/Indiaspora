import OrgLogo from "@/components/ui/OrgLogo";
import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import SpiritualTabs from "@/components/spiritual/SpiritualTabs";

type Tr = Awaited<ReturnType<typeof getTr>>;

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    alternates: await seoAlternates("/community/spiritual"),
  title: tr("Hindu Temples in Switzerland & Pandit Services"),
  description: tr("Hindu temples, pandit services for Gruhapravesha, Satyanarayan Puja and rituals, yoga ashrams, and satsang groups across Switzerland."),
  keywords: ["Hindu temples Switzerland", "pandit Switzerland", "Hindu priest Switzerland", "Gruhapravesha Switzerland", "puja ceremony Zurich", "Satyanarayan puja Switzerland", "Hindu priest Zurich", "Gurdwara Switzerland", "Gurdwara Langenthal", "ISKCON Zurich Sunday feast", "Hindu temple Bern", "Hindu temple Lucerne", "Sivananda yoga Geneva"],
  openGraph: { images: ["/opengraph-image.jpg"],
    title: tr("Hindu Temples in Switzerland & Pandit Services"),
    description: tr("Hindu temples, pandit services for Gruhapravesha, Satyanarayan Puja and rituals, yoga ashrams, and satsang groups across Switzerland."),
  },
  };
}

type Place = { name: string; url: string | null; city: string; desc: string; map?: string };
const mapUrl = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// Temples, by region. Each entry checked against its own website or a public source (Dec 2026); the source is named in the text.
type Temple = Place & { region: string };
const temples: Temple[] = [
  { region: "Zurich region", name: "Arulmihu Sivan Temple (Sivan Kovil)", url: "https://www.sivankovil.ch", city: "Glattbrugg (Zurich)", desc: "Tamil Shiva temple, Industriestrasse 34, 8152 Glattbrugg. Open 09:00–14:00 and 18:00–21:00; pujas at 09:00, 12:00 and 19:00. Tel +41 44 371 02 42. Source: sivankovil.ch", map: "Industriestrasse 34, 8152 Glattbrugg" },
  { region: "Zurich region", name: "Sri Sivasubramaniar Temple (Murugan Temple)", url: "https://www.murugantemple.ch/en/", city: "Adliswil (Zurich)", desc: "Tamil Murugan temple, Sihlweg 3, 8134 Adliswil. Open daily 08:30–13:00 and 18:00–21:00 (Fridays 08:00–21:00); pujas daily at 08:30 and 19:30. Tel +41 44 709 06 30. Source: murugantemple.ch", map: "Sihlweg 3, 8134 Adliswil" },
  { region: "Zurich region", name: "Krishna Tempel Zürich (ISKCON)", url: "https://www.krishna.ch", city: "Zurich", desc: "Hare Krishna temple, Bergstrasse 54, 8032 Zurich. Open daily from early morning (Mon–Sat until 19:15, Sun until 21:30). Tel +41 44 262 33 88. Source: krishna.ch", map: "Bergstrasse 54, 8032 Zürich" },
  { region: "Zurich region", name: "Sri Vishnu Thurkkai Amman Temple", url: "https://www.srivishnuthurkkaswiss.com", city: "Dürnten (Zurich)", desc: "Vishnu and Durga (Thurkkai Amman) temple, Edikerstrasse 24, 8635 Dürnten. Pooja list and calendar on the website. Source: srivishnuthurkkaswiss.com", map: "Edikerstrasse 24, 8635 Dürnten" },
  { region: "Central Switzerland & Basel", name: "Arulmigu Durga Amman Temple (Amman Kovil)", url: "https://ammankovil.ch", city: "Root (Lucerne)", desc: "Durga Amman temple, Bahnhofstrasse 19a, 6037 Root. Temple calendar on the website. Tel +41 41 450 02 84. Source: ammankovil.ch", map: "Bahnhofstrasse 19a, 6037 Root" },
  { region: "Central Switzerland & Basel", name: "Sri Rajarajeswary Amman Tempel", url: null, city: "Emmenbrücke (Lucerne)", desc: "Amman temple in the Emmenweid area of Emmenbrücke, opened in 2017. No street address or website published. Source: Martin Baumann, Versteckte Tempel (2022).", map: "Emmenweid, Emmenbrücke" },
  { region: "Central Switzerland & Basel", name: "Hindu Tempel Basel", url: null, city: "Basel", desc: "The oldest Hindu temple in Switzerland (founded 1985), run by the Stiftung Hindugemeinde. Mailandstrasse 30, 4053 Basel. Tel 061 332 10 96. Source: inforel.ch", map: "Mailandstrasse 30, 4053 Basel" },
  { region: "Central Switzerland & Basel", name: "Sri Manonmani Ampal Tempel", url: null, city: "Trimbach (Solothurn)", desc: "Tamil Amman temple, Mieserenweg 13, 4632 Trimbach, near Olten. Address from a 2014 Oltner Tagblatt report, so check before visiting.", map: "Mieserenweg 13, 4632 Trimbach" },
  { region: "Bern & Mittelland", name: "Arulgnanamigu Gnanalingesurar Tempel", url: "https://haus-der-religionen.ch/hindus/", city: "Bern", desc: "Shiva temple in the Haus der Religionen, Europaplatz 1, 3008 Bern, run by Verein Saivanerikoodam. Open daily 09:00–20:30, prayers 19:00–20:30; visitors welcome. Source: haus-der-religionen.ch", map: "Haus der Religionen, Europaplatz 1, 3008 Bern" },
  { region: "Bern & Mittelland", name: "Gaura Bhakti-Yoga Center (ISKCON)", url: "https://www.gaura-bhakti.ch", city: "Langenthal (Bern)", desc: "Hare Krishna temple, Dorfgasse 43, 4900 Langenthal. Altar open for darshan in the morning and afternoon; Saturday festival 16:00–20:00. Source: gaura-bhakti.ch", map: "Dorfgasse 43, 4900 Langenthal" },
  { region: "Geneva & Lausanne", name: "Centre Védantique (Ramakrishna Order)", url: "https://geneva.rkmm.org", city: "Geneva", desc: "Vedanta centre of the Ramakrishna Order, Avenue d'Aire 63, 1203 Geneva. Daily evening prayer 19:00–19:30; bhajans on the third Sunday of the month. Tel +41 22 340 78 07. Source: geneva.rkmm.org", map: "Avenue d'Aire 63, 1203 Genève" },
  { region: "Geneva & Lausanne", name: "Hindu temple, Prilly", url: null, city: "Prilly (Lausanne)", desc: "Tamil Hindu temple at Avenue de la Rochelle 12, 1008 Prilly. No website. Source: Lausanne University Hospital (CHUV) list of faith contacts.", map: "Avenue de la Rochelle 12, 1008 Prilly" },
];
const REGIONS = ["Zurich region", "Central Switzerland & Basel", "Bern & Mittelland", "Geneva & Lausanne"];

// Yoga & meditation centres (Nov 2026)
const yoga: Place[] = [
  { name: "Art of Living", url: null, city: "Global network", desc: "Sudarshan Kriya, yoga and meditation programmes by Sri Sri Ravi Shankar. The previous Swiss page link is broken and Swiss centres could not be confirmed." },
  { name: "Brahma Kumaris Switzerland", url: "https://www.brahmakumaris.ch", city: "Switzerland", desc: "Raja Yoga meditation, mindfulness and spiritual education classes. Source: brahmakumaris.ch" },
  { name: "Chinmaya Mission", url: "https://chinmayamission.com", city: "Global network", desc: "Vedanta study, Gita jnana yajna and Bala Vihar children's programme. Global site; no Swiss centre confirmed." },
  { name: "Isha Foundation", url: "https://isha.sadhguru.org", city: "Global network", desc: "Inner Engineering and Sadhguru programmes. Global site; no Swiss centre confirmed." },
  { name: "Centre Sivananda de Yoga Vedanta Genève", url: "https://www.sivananda.ch", city: "Geneva", desc: "Classical Hatha Yoga and Vedanta based on Swami Sivananda's teachings. 1 rue des Minoteries, 1205 Genève. Source: sivananda.ch", map: "1 rue des Minoteries, 1205 Genève" },
];

// Home rituals: contact a temple directly (Nov 2026)
const pandits: Place[] = [
  { name: "Krishna Tempel Zürich (ISKCON)", url: "https://www.krishna.ch", city: "Zurich", desc: "For questions about Vaishnav rituals or ceremonies, contact the temple: +41 44 262 33 88, info@krishna.ch. Bergstrasse 54, 8032 Zurich." },
  { name: "Arulmihu Sivan Temple", url: "https://sivankovil.ch", city: "Glattbrugg (Zurich)", desc: "Contact the temple office via sivankovil.ch for enquiries about pujas and ceremonies. Industriestrasse 34, 8152 Glattbrugg." },
];

// Gurdwaras (Nov 2026)
const gurdwaras: Place[] = [
  { name: "Gurdwara Sahib Switzerland", url: "https://gurdwarasahib.com", city: "Langenthal (Bern)", desc: "Dennliweg 31A, 4900 Langenthal. Darshan, langar (free community meals) and religious services. Tel 062 293 13 13, info@gurdwarasahib.com. Source: gurdwarasahib.com", map: "Dennliweg 31A, 4900 Langenthal" },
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
  { q: "Is there a Hindu temple in Basel?", a: "Yes: Hindu Tempel Basel, Mailandstrasse 30, 4053 Basel, the oldest Hindu temple in Switzerland (founded 1985). Source: inforel.ch", links: [{ label: "inforel.ch", href: "https://www.inforel.ch/wissen/portraets-der-religionscommunity/hindu-tempel-basel" }] },
  { q: "Is there a Hindu temple in Lucerne?", a: "Yes: Arulmigu Durga Amman Temple, Bahnhofstrasse 19a, 6037 Root. Source: ammankovil.ch", links: [{ label: "ammankovil.ch", href: "https://www.ammankovil.ch" }] },
  { q: "Where can I do Sivananda yoga in Geneva?", a: "At the Centre Sivananda de Yoga Vedanta, 1 rue des Minoteries, 1205 Genève. Source: sivananda.ch", links: [{ label: "sivananda.ch", href: "https://www.sivananda.ch" }] },
];

function PlaceCard({ p, tr }: { tr: Tr; p: Place }) {
  return (
    <article className="rounded-2xl p-5 flex flex-col gap-3 h-full" style={{ background: "var(--surface)", border: "1px solid var(--border-2)" }}>
      <div className="flex items-start gap-3">
        <OrgLogo name={p.name} size={40} />
        <div className="min-w-0">
          <h3 className="font-bold leading-snug" style={{ color: "var(--text)" }}>{p.name}</h3>
          <span className="inline-block mt-1 text-xs font-semibold px-2.5 py-0.5 rounded-full" style={{ background: "var(--in-bg)", color: "var(--in-hi)", border: "1px solid var(--border-2)" }}>📍 {tr(p.city)}</span>
        </div>
      </div>
      <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--text-2)" }}>{tr(p.desc)}</p>
      {(p.url || p.map) && (
        <div className="flex flex-wrap gap-2 pt-1">
          {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 rounded-full text-sm font-semibold" style={{ minHeight: 36, background: "var(--in)", color: "#fff" }}>{tr("Website")} ↗</a>}
          {p.map && <a href={mapUrl(p.map)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 rounded-full text-sm font-semibold" style={{ minHeight: 36, border: "1px solid var(--border-2)", color: "var(--text)" }}>{tr("Map")} ↗</a>}
        </div>
      )}
    </article>
  );
}

function Section({ id, icon, title, sub, children }: { id: string; icon: string; title: string; sub: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="flex items-center gap-3 mb-1">
        <span aria-hidden className="text-2xl">{icon}</span>
        <h2 className="text-2xl font-bold" style={{ color: "var(--text)" }}>{title}</h2>
      </div>
      <p className="text-sm mb-5" style={{ color: "var(--text-2)" }}>{sub}</p>
      {children}
    </section>
  );
}

export default async function SpiritualPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader width="6xl"
        title={tr("Hindu Temples, Pandits & Spiritual Centres in Switzerland")}
        subtitle={tr("Temples, gurdwaras and spiritual centres across Switzerland, plus stotras, prayers and bhajans to read in your own script.")}
        badge={tr("🕉️ Spiritual Community")}
        heroImage="/images/heroes/community-spiritual.webp"
        heroImageAlt={tr("Indian cultural and spiritual event in Switzerland")}
        heroImagePosition="center 25%"
        breadcrumbs={[{ label: tr("Community"), href: tr.href("/community") }, { label: tr("Temples & Spiritual") }]}
      />

      <SpiritualTabs temples={
        <div className="py-8 space-y-14">
          <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] items-start">
            <div className="space-y-4">
              <p className="text-base" style={{ color: "var(--text)", lineHeight: 1.7 }}>{tr("There are Hindu temples in and around Zurich, Bern and Lucerne, a Krishna (ISKCON) temple in central Zurich, and gurdwaras for the Sikh community. Most welcome visitors; take off your shoes and check each temple's timings before you go.")}</p>
              <nav aria-label={tr("On this page")} className="flex flex-wrap gap-2">
                {([["temples", "🛕", tr("Hindu Temples")], ["gurdwaras", "🪯", tr("Gurdwaras in Switzerland")], ["pandits", "🪔", tr("Hindu Priests & Pandit Services")], ["yoga", "🧘", tr("Yoga & Meditation Centres")], ["satsang", "🎶", tr("Satsang & Devotional Groups")]] as const).map(([id, icon, label]) => (
                  <a key={id} href={`#${id}`} className="inline-flex items-center gap-2 px-4 rounded-full text-sm font-semibold" style={{ minHeight: 40, background: "var(--surface)", border: "1px solid var(--border-2)", color: "var(--text)" }}><span aria-hidden>{icon}</span>{label}</a>
                ))}
              </nav>
            </div>
            <KeyFacts checked="2026-12-05" facts={[
              { text: "The Krishna temple at Bergstrasse 54, Zurich, opens daily from 04:30, until 19:15 Monday to Saturday and until 21:30 on Sundays.", source: "https://www.krishna.ch" },
              { text: "The Shiva temple in the Haus der Religionen, Europaplatz 1, Bern, is open daily 09:00–20:30, with prayers from 19:00.", source: "https://haus-der-religionen.ch/hindus/" },
              { text: "Visitors are welcome at the Bern temple: remove shoes and hats, bring no meat, do not touch the statues, and walk clockwise.", source: "https://haus-der-religionen.ch/hindus/" },
            ]} />
          </div>

          <Section id="temples" icon="🛕" title={tr("Hindu Temples")} sub={tr("Temples and Hindu prayer centres in Switzerland")}>
            <div className="space-y-8">
              {REGIONS.map((r) => (
                <div key={r}>
                  <h3 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr(r)}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {temples.filter((p) => p.region === r).map((p) => <PlaceCard tr={tr} key={p.name} p={p} />)}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm mt-4" style={{ color: "var(--text-2)" }}>{tr("Haus der Religionen in Bern also houses a mosque, a Buddhist centre and a church:")} <a href="https://haus-der-religionen.ch/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--in-hi)", textDecoration: "underline" }}>haus-der-religionen.ch</a></p>
          </Section>

          <Section id="gurdwaras" icon="🪯" title={tr("Gurdwaras in Switzerland")} sub={tr("Sikh prayer centres and Gurdwaras serving the Punjabi community across Switzerland")}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {gurdwaras.map((p) => <PlaceCard tr={tr} key={p.name} p={p} />)}
            </div>
          </Section>

          <Section id="pandits" icon="🪔" title={tr("Hindu Priests & Pandit Services")} sub={tr("For Gruhapravesha (housewarming), Satyanarayan Puja, Namkaran and other rituals, contact a temple directly")}>
            <div className="rounded-2xl p-5 mb-4" style={{ background: "var(--in-bg)", border: "1px solid var(--border-2)" }}>
              <p className="text-sm" style={{ color: "var(--text-2)" }}>
                <strong style={{ color: "var(--text)" }}>{tr("Need a Hindu priest in Switzerland?")}</strong> {tr("Finding a qualified pandit for Gruhapravesha (Griha Pravesh), Satyanarayan Puja, Namkaran, Upanayana, or other home rituals is one of the most common requests in the Swiss Indian community. We list no individual priests; the temples below can answer enquiries directly.")}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {pandits.map((p) => <PlaceCard tr={tr} key={p.name} p={p} />)}
            </div>
          </Section>

          <Section id="yoga" icon="🧘" title={tr("Yoga & Meditation Centres")} sub={tr("Indian yoga traditions, pranayama and meditation in Switzerland")}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {yoga.filter((p) => p.city !== "Global network").map((p) => <PlaceCard tr={tr} key={p.name} p={p} />)}
            </div>
          </Section>

          <Section id="satsang" icon="🎶" title={tr("Satsang & Devotional Groups")} sub={tr("Community bhajans, kathas and devotional gatherings")}>
            <ul className="rounded-2xl divide-y" style={{ background: "var(--surface)", border: "1px solid var(--border-2)" }}>
              {[...satsang, ...yoga.filter((p) => p.city === "Global network"), ...temples.filter((p) => !p.map)].map((p) => (
                <li key={p.name} className="p-4 flex flex-wrap items-baseline justify-between gap-2" style={{ borderColor: "var(--border-2)" }}>
                  <div className="min-w-0">
                    <p className="font-semibold" style={{ color: "var(--text)" }}>{p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>{p.name}</a> : p.name}</p>
                    <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(p.desc)}</p>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full shrink-0" style={{ background: "var(--surface-2)", color: "var(--text-2)" }}>{tr(p.city)}</span>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      } />

      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />
      <RelatedGuides paths={["/community/spiritual/prayers-pujas-guide", "/community/associations", "/culture/festival-calendar", "/culture/festivals", "/events"]} />
    </div>
  );
}
