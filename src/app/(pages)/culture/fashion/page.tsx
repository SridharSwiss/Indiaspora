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
    alternates: await seoAlternates("/culture/fashion"),
  title: tr("Indian Fashion & Boutiques in Switzerland"),
  description: tr("Find Indian sarees, lehengas, designer wear, and jewellery in Switzerland — physical boutiques and online options."),
  openGraph: { images: ["/opengraph-image.jpg"],
    title: tr("Indian Fashion & Boutiques in Switzerland"),
    description: tr("Find Indian sarees, lehengas, designer wear, and jewellery in Switzerland — physical boutiques and online options."),
  },
  };
}

const boutiques = [
  {
    name: "Manjari Sarees",
    city: "Zurich",
    address: "Hohlstrasse 480, 8048 Zürich",
    phone: "+41 44 558 63 63",
    url: "https://www.manjarisarees.com/",
    speciality: "Sarees, Salwar Kameez & Lehengas",
    desc: "One of the most established Indian fashion stores in Zurich. Stocks north and south Indian women's and children's fashion — sarees, salwar kameez, lehengas, and blouse pieces. In-house alterations and custom stitching. Open Tue–Sun 2–8 pm. Source: manjarisarees.com"
  },
  {
    name: "Rukkumani",
    city: "Near Basel",
    address: "Showroom near Basel (online + in-person)",
    phone: null,
    url: "https://rukkumani.ch/",
    speciality: "Tamil Ethnic Wear — Sarees, Salwars, Lehengas & Vetti",
    desc: "Switzerland's premier destination for traditional Tamil Indian attire. Specialises in sarees, lehengas, salwars, and vetti. Partners with artisans from Sri Lanka and India with 20+ years of expertise. Ships free across Switzerland. Custom saree stitching available. Source: rukkumani.ch"
  },
  {
    name: "SKT Nathan",
    city: "Zurich",
    address: "Josefstrasse 137, 8005 Zürich",
    phone: null,
    url: "https://www.google.com/maps/search/SKT+Nathan+Josefstrasse+Zurich",
    speciality: "Indian Clothing & Gold Jewellery",
    desc: "Zurich store in the Langstrasse neighbourhood offering Indian clothing alongside gold jewellery. Popular with the Tamil and South Indian community in Zurich."
  },
  {
    name: "Sareeka — Online Shop (Ships to Switzerland)",
    city: "Online",
    address: null,
    phone: null,
    url: "https://www.sareeka.com/indian-clothes-in-switzerland",
    speciality: "Sarees, Salwars & Indian Outfits",
    desc: "Dedicated online Indian fashion retailer with a Switzerland-specific page. Wide range of sarees, salwar kameez, and Indian outfits delivered to Switzerland. Source: sareeka.com"
  },
];

const online = [
  { name: "Utsav Fashion", url: "https://www.utsavfashion.com", desc: "Designer ethnic wear with international shipping — sarees, lehengas, and salwars. Popular with the Indian diaspora in Europe." },
  { name: "Craftsvilla", url: "https://www.craftsvilla.com", desc: "Authentic Indian handicrafts and ethnic wear. Handloom sarees, block print fabric, and artisan products shipped internationally." },
  { name: "Myntra (India)", url: "https://www.myntra.com", desc: "India's largest fashion platform. Ships internationally; check Swiss customs duties before ordering. Good for designer and fast-fashion ethnic wear." },
  { name: "BAZG Swiss Customs", url: "https://www.bazg.admin.ch/bazg/en/home/information-individuals/travel-and-purchases--allowances-and-duty-free-limit/importation-into-switzerland/tax-free-limit.html", desc: "Check Swiss customs rules before ordering or bringing goods from India. Since 2025 the VAT-free allowance for travellers is CHF 150 per person; declare anything above it." },
];

const community = [
  { channel: "IAGZ Community — Indian Clothing Tips", desc: "IAGZ (iagz.ch) members frequently share tips on Indian clothing boutiques, home boutique owners, and sale events in the Zurich area. Join their community to stay updated." },
  { channel: "Facebook: Indian Wardrobe Switzerland", desc: "Buy, sell, and swap pre-loved Indian outfits. Active community with regular posts from home boutique owners and personal sellers." },
  { channel: "Instagram: #IndianFashionZurich", desc: "Follow the hashtag for boutique announcements, outfit inspiration, and sale events from the Zurich Indian fashion community." },
  { channel: "WhatsApp Community Groups", desc: "Many home boutique owners take orders via WhatsApp. Ask for recommendations in IAGZ member groups or local Indian WhatsApp networks." },
];

const jewellery = [
  { name: "Gold in Switzerland", note: "22K gold jewellery is harder to find in Switzerland than in India. SKT Nathan (Josefstrasse 137, Zurich) and some shops in the city centre carry Indian-style gold. Families often bring gold on trips to India." },
  { name: "Rukkumani — Jewellery Section", note: "Rukkumani (rukkumani.ch) stocks Indian jewellery alongside ethnic wear, including temple jewellery and traditional pieces for weddings and festivals." },
  { name: "Tanishq (India Duty-Free)", note: "Many Indians purchase Tanishq jewellery at Indian airports and bring it to Switzerland. Swiss VAT applies above the CHF 150 per-person allowance, so declare it at customs." },
];

const ENRICH_FAQS: Faq[] = [
  { q: "How much can I bring from India without paying Swiss VAT?", a: "Goods worth up to CHF 150 per person, once a day. Above that, declare the goods at customs and pay VAT." },
  { q: "Do I pay VAT on gold jewellery bought in India?", a: "If the total value is above CHF 150 per person, or a single piece is worth more than CHF 150, you must declare it and pay VAT." },
  { q: "Do I pay extra when I order Indian clothes online?", a: "Parcels from India can incur Swiss VAT and handling fees; check the Swiss customs (BAZG) rules for postal consignments before ordering." },
];

export default async function FashionPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader width="4xl"
        title={tr("Indian Fashion & Boutiques")}
        subtitle={tr("Find Indian ethnic wear in Switzerland — from Kanjivaram silk sarees to bridal lehengas — through boutiques, community networks, and online orders.")}
        badge={tr("Fashion Guide")}
        gradient="from-rose-500 to-pink-600"
        heroImage="/images/heroes/culture-fashion.webp"
        heroImageAlt={tr("Indian fashion and culture Switzerland")}
        heroImagePosition="center 30%"
        breadcrumbs={[
          { label: tr("Culture & Arts"), href: tr.href("/culture") },
          { label: tr("Fashion & Boutiques") },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-6">
        <p style={{ color: "var(--text-2)", lineHeight: 1.7 }}>{tr("You can buy sarees, kurtas and Indian jewellery in Switzerland from a few specialist shops, or order from India. If you bring or ship clothes and jewellery from India, Swiss VAT applies above a value of CHF 150 per person.")}</p>
        <KeyFacts checked="2026-12-05" facts={[
            { text: "Since 1 January 2025, travellers can bring goods worth up to CHF 150 per person into Switzerland free of VAT, once per person per day.", source: "https://www.bazg.admin.ch/bazg/en/home/information-individuals/travel-and-purchases--allowances-and-duty-free-limit/importation-into-switzerland/tax-free-limit.html" },
            { text: "A single item worth more than CHF 150 is always subject to VAT, however many people are travelling.", source: "https://www.bazg.admin.ch/bazg/en/home/information-individuals/travel-and-purchases--allowances-and-duty-free-limit/importation-into-switzerland/tax-free-limit.html" }
        ]} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("Physical Boutiques & Stores")}</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {boutiques.map((b) => (
              <a key={b.name} href={b.url!} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-2xl p-5 block group">
                <div className="flex items-start justify-between mb-2">
                  <OrgLogo name={b.name} />
                  <h3 className="font-semibold group-hover:text-rose-400 transition-colors" style={{ color: "var(--text)" }}>{b.name}</h3>
                  <span className="text-xs bg-rose-500/20 text-rose-400 px-2 py-1 rounded-full ml-2 shrink-0">{tr(b.city)}</span>
                </div>
                <p className="text-xs mb-1" style={{ color: "var(--text-3)" }}>{tr(b.speciality)}</p>
                {b.address && <p className="text-xs mb-2" style={{ color: "var(--text-3)" }}>{b.address}{b.phone ? ` · ${b.phone}` : ""}</p>}
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(b.desc)}</p>
              </a>
            ))}
          </div>
          <p className="text-xs mt-4" style={{ color: "var(--text-3)" }}>{tr("Note: boutique availability and hours change. Verify on Google Maps or call ahead before visiting.")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("Online Shopping & Imports")}</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {online.map((o) => (
              <a key={o.name} href={o.url} target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-5 card-hover block group">
                <OrgLogo name={o.name} />
                <h3 className="font-semibold text-sm mb-2 group-hover:text-rose-400 transition-colors" style={{ color: "var(--text)" }}>{o.name}</h3>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(o.desc)}</p>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("Community Channels")}</h2>
          <div className="glass rounded-2xl p-6">
            <ul className="space-y-4">
              {community.map((c) => (
                <li key={tr(c.channel)} className="pb-4 last:pb-0" style={{ borderBottom: "1px solid var(--border)" }}>
                  <p className="font-medium text-sm mb-1" style={{ color: "var(--text)" }}>{tr(c.channel)}</p>
                  <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(c.desc)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("Gold & Jewellery")}</h2>
          <div className="space-y-3">
            {jewellery.map((j) => (
              <div key={j.name} className="glass rounded-2xl p-5">
                <OrgLogo name={j.name} />
                <h3 className="font-semibold text-sm mb-1" style={{ color: "var(--text)" }}>{j.name}</h3>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(j.note)}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <FaqSection faqs={ENRICH_FAQS} />
      <RelatedGuides paths={["/food/grocery", "/culture/festivals", "/living/first-30-days", "/events"]} />
    </div>
  );
}
