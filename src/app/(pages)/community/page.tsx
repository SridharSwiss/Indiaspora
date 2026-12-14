import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import OrgLogo from "@/components/ui/OrgLogo";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { getTr, seoAlternates } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    alternates: await seoAlternates("/community"),
  title: tr("Indian Community & Associations in Switzerland"),
  description: tr("Find the Indian community in Switzerland: associations, temples, student groups and women's networks, including IAGZ, SICC, IAG Geneva and the Telugu Association of Switzerland."),
  keywords: ["Indian community Switzerland", "Indians in Switzerland", "Indian associations Switzerland", "Indian organisations Zurich", "IAGZ", "SICC Switzerland", "Indian expat community Switzerland"],
  openGraph: { images: ["/opengraph-image.jpg"],
    title: tr("Indian Community in Switzerland"),
    description: tr("Indian associations, temples, student groups, and women's networks across Switzerland."),
  },
  };
}

const sections = [
  { label: "Associations & Clubs", href: "/community/associations", img: "/images/heroes/culture-festivals.webp", desc: "Regional, cultural & professional associations", color: "from-orange-500 to-red-500" },
  { label: "Temples & Spiritual", href: "/community/spiritual", img: "/images/heroes/community-spiritual.webp", desc: "Temples, yoga centres, satsang & meditation groups", color: "from-purple-500 to-violet-600" },
  { label: "Panchang & Stotras", href: "/panchang", img: "/images/heroes/culture-festival-calendar.webp", desc: "Daily tithi, muhurta and festival dates for your Swiss city, with stotras in ten scripts", color: "from-indigo-500 to-violet-600" },
  { label: "Women's Network", href: "/community/women", img: "/images/heroes/community-women.webp", desc: "Support networks, WhatsApp groups & events for Indian women", color: "from-rose-500 to-pink-600" },
  { label: "Students", href: "/community/students", img: "/images/heroes/community-students.webp", desc: "ETH, EPFL, UZH, UNIGE student associations & resources", color: "from-blue-500 to-indigo-600" },
];

const orgs = [
  { name: "IAGZ – Indian Association of Greater Zurich", url: "https://iagz.ch", city: "Zurich", desc: "Indian community organisation in the Greater Zurich area. Rang Barse (Holi), Raas Garba, Summer Picnic and annual Gala." },
  { name: "SICC – Swiss-Indian Chamber of Commerce", url: "https://sicc.ch", city: "Zurich", desc: "Bilateral trade and business networking between India and Switzerland." },
  { name: "Indian Association Berne (IAB)", url: "https://iabern.org/", city: "Bern", desc: "Cultural events and support for Indians in the Swiss capital." },
  { name: "Indian Association Geneva (IAG)", url: "https://indianassociationgeneva.com", city: "Geneva", desc: "Community platform for Indians in the Lake Geneva region and UN/diplomatic circles." },
  { name: "Indian Association Lausanne (IAL)", url: "https://www.ialausanne.com/", city: "Lausanne", desc: "Founded 1995. Non-profit for Indians in Lausanne and French-speaking Switzerland." },
  { name: "Telugu Association of Switzerland (TAS)", url: "https://teluguswiss.org", city: "Nationwide", desc: "Telugu-speaking community — Ugadi and other Telugu cultural events." },
  { name: "Swiss Telugu NRI Forum (STNRI)", url: "https://swisstelugunri.com/", city: "Nationwide", desc: "Telugu NRI community platform across Switzerland with cultural events." },
  { name: "PrangaN@Swiss", url: "https://pranganswiss.org", city: "Lausanne", desc: "Women-led Bengali diaspora organisation. Authentic Durga Puja and Vasant Utsav in Lausanne." },
  { name: "Gujarati Samaj Switzerland", url: "https://www.gujaratisamaj.ch", city: "Nationwide", desc: "Navratri Garba, Gujarati language classes and cultural events across Switzerland." },
  { name: "SwissPuja", url: "https://www.swisspuja.org/", city: "Zurich area", desc: "Non-profit socio-cultural organisation established 2003. Organises Sarbojanin Durga Puja." },
  { name: "Keli Swiss", url: "https://www.keliswiss.org/", city: "Zurich area", desc: "Indo-Swiss socio-cultural organisation founded 24 October 1998. Known for the annual Kalamela." },
  { name: "Swiss Tamil Sangam", url: "https://swisstamilsangam.com", city: "Nationwide", desc: "Tamil cultural events, Pongal celebrations, and Tamil language community across Switzerland." },
  { name: "Hindu Swayamsevak Sangh Switzerland", url: "https://hssworld.org", city: "Nationwide", desc: "Hindu cultural values, shakha, yoga, and youth development programmes." },
];

const PAGE_FAQS: Faq[] = [
  { q: "How do I find an Indian association near me in Switzerland?", a: "Our associations directory lists Indian community associations, cultural clubs and regional-language groups across Switzerland, each linked to its official website so you can contact them directly.", links: [{ label: "Associations & clubs", href: "/community/associations" }] },
  { q: "Where are Indian temples and gurdwaras in Switzerland?", a: "The Temples & Spiritual page lists Hindu temples, gurdwaras, ISKCON and meditation centres with their official websites.", links: [{ label: "Temples & spiritual", href: "/community/spiritual" }] },
  { q: "Are there groups for Indian women and students?", a: "Yes. See our Women's Network and Students pages for professional networks, student associations at Swiss universities and support organisations.", links: [{ label: "Women's network", href: "/community/women" }, { label: "Students", href: "/community/students" }] },
  { q: "How can my association get listed on Indiaspora?", a: "Send your association's name, city and official website through the contact form. We check details against your website before publishing, and you can add a free 'Listed on Indiaspora' badge to your site.", links: [{ label: "Get listed", href: "/get-verified" }, { label: "Contact us", href: "/contact" }] },
  { q: "Where can Indians in Switzerland find community groups?", a: "Start with the Embassy of India's list of associations in Switzerland and Liechtenstein, which covers city, language and cultural groups.", links: [{ label: "Embassy list", href: "https://www.indembassybern.gov.in/page/indian-associations-in-switzerland-and-liechtenstein/" }] },
  { q: "Is there a Malayali / Kerala association in Switzerland?", a: "Yes. Keli Swiss was founded on 24 October 1998, and World Malayalee Council Switzerland is also active.", links: [{ label: "keliswiss.org", href: "https://www.keliswiss.org/" }, { label: "wmcswiss.com", href: "https://wmcswiss.com/" }] },
  { q: "Is there a Bengali community or Durga Puja in Switzerland?", a: "SwissPuja is a non-profit socio-cultural organisation established in 2003 that organises Sarbojanin Durga Puja.", links: [{ label: "swisspuja.org", href: "https://www.swisspuja.org/" }] },
  { q: "Is there a Telugu association in Switzerland?", a: "Yes. The Telugu Association of Switzerland (TAS) and the Swiss Telugu NRI Forum both run community events.", links: [{ label: "teluguswiss.org", href: "https://teluguswiss.org/" }, { label: "swisstelugunri.com", href: "https://swisstelugunri.com/" }] },
  { q: "Is there an umbrella organisation for Hindus in Switzerland?", a: "The Swiss Federation for Hinduism (SDH) was founded in Winterthur in 2017 and is an umbrella for about 60,000 Hindus.", links: [{ label: "hindus.ch", href: "https://www.hindus.ch/en" }] },
  { q: "Is there an Indian student association at ETH/UZH or EPFL?", a: "Yes. InSAZ serves ETH Zurich and UZH, and YUVA serves EPFL.", links: [{ label: "InSAZ", href: "https://blogs.ethz.ch/insaz/" }, { label: "YUVA EPFL", href: "https://www.epfl.ch/campus/associations/yuva/" }] },
  { q: "Where can I ask the community a question?", a: "Use Seek Advice to ask about moving, paperwork, schools or work in Switzerland; members who have been through it reply.", links: [{ label: "Seek advice", href: "/advice" }] },
];

export default async function CommunityPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader
        title={tr("Indian Community in Switzerland")}
        subtitle={tr("Connect with the Indian community across Switzerland. Find your tribe — by region, language, profession, or interest.")}
        badge={`🤝 ${tr("{n} groups listed", { n: orgs.length })}`}
        heroImage="/images/ai/events.webp"
        heroImageAlt={tr("Indian community Switzerland")}
        heroImagePosition="center 30%"
        breadcrumbs={[{ label: tr("Community") }]}
      />

      {/* Sub-sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {sections.map((s) => (
            <Link key={s.label} href={tr.href(s.href)} className="glass rounded-2xl p-6 card-hover group block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.img} alt="" loading="lazy" className="w-full object-cover rounded-xl mb-4" style={{ height: 130 }} />
              <h2 className="font-bold text-lg mb-2 group-hover:text-orange-400 transition-colors" style={{ color: "var(--text)" }}>{tr(s.label)}</h2>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-2)" }}>{tr(s.desc)}</p>
            </Link>
          ))}
        </div>

        {/* Directory */}
        <h2 className="text-2xl sm:text-3xl font-black mb-2" style={{ color: "var(--text)" }}>{tr("Community Directory")}</h2>
        <p className="mb-8" style={{ color: "var(--text-2)" }}>{tr("Major Indian associations and organisations active in Switzerland")}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {orgs.map((org) => (
            <a key={org.name} href={org.url} target="_blank" rel="noopener noreferrer"
              className="glass rounded-xl p-5 card-hover block group">
              <div className="flex items-start justify-between gap-2 mb-2">
                <OrgLogo name={org.name} />
                <h3 className="font-semibold text-sm group-hover:text-orange-400 transition-colors leading-tight" style={{ color: "var(--text)" }}>{org.name}</h3>
                <span className="shrink-0 text-xs px-2 py-0.5 rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/20">{tr(org.city)}</span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "var(--text-2)" }}>{tr(org.desc)}</p>
            </a>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mt-16">
          {[{v:String(orgs.length),l:"Associations Listed"},{v:String(orgs.filter((o)=>o.city==="Nationwide").length),l:"Nationwide groups"}].map((s)=>(
            <div key={s.l} className="glass rounded-xl p-4 sm:p-6 text-center">
              <div className="text-2xl sm:text-3xl font-black gradient-text mb-1">{tr(s.v)}</div>
              <div className="text-xs sm:text-sm" style={{ color: "var(--text-2)" }}>{tr(s.l)}</div>
            </div>
          ))}
        </div>
      </section>
      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />
    </div>
  );
}
