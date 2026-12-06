import OrgLogo from "@/components/ui/OrgLogo";
import type { Metadata } from "next";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import PageHeader from "@/components/ui/PageHeader";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    alternates: await seoAlternates("/food/cooking"),
  title: tr("Indian Cooking Classes in Switzerland"),
  description: tr("Learn regional Indian cooking — classes, workshops, community events, and YouTube resources."),
  openGraph: { images: ["/opengraph-image.jpg"],
    title: tr("Indian Cooking Classes in Switzerland"),
    description: tr("Learn regional Indian cooking — classes, workshops, community events, and YouTube resources."),
  },
};
}

const classProviders = [
  {
    name: "Urban Rasoi Zurich",
    location: "Meilen / Zurich",
    format: "Group & private in-home classes",
    note: "Run by Reena, a trained Indian chef. Offers group street food workshops, private one-on-one sessions, and bespoke cooking events for friends or corporate groups. Home visits within 5 km of Zurich city or 15 km of Meilen.",
    url: "https://www.urbanrasoizurich.com",
  },
  {
    name: "Smriti Chhabra — Creative Switzerland",
    location: "Zurich",
    format: "Workshop / pop-up class",
    note: "Indian chef teaching authentic Indian cooking using locally sourced Swiss organic ingredients combined with Indian spices. Bookable through the Creative Switzerland platform.",
    url: "https://creativeswitzerland.com/creative-shop/cooking-class-where-indian-food-meets-switzerland-by-smriti-chhabra/",
  },
  {
    name: "Spiceitupp — Personal Indian Chef",
    location: "Basel / Zurich / Bern area",
    format: "In-home personal chef & classes",
    note: "Certified personal chef who comes to your home and cooks authentic Indian food. Also offers hands-on Indian cooking classes. From CHF 65/hour for up to 4 adults. Covers Basel, Bern, Zurich, and Zug.",
    url: "https://spiceitupp.com",
  },
  {
    name: "IAGZ Community Workshops",
    location: "Zurich (various venues)",
    format: "Community events",
    note: "The Indian Association of the Canton of Zurich (IAGZ) and other diaspora groups organise cooking workshops tied to festivals and cultural events throughout the year.",
    url: "https://www.iagz.ch",
  },
];

const cuisines = [
  { name: "Punjabi", dishes: "Butter chicken, Dal makhani, Sarson da saag, Chole bhature" },
  { name: "South Indian", dishes: "Sambar, Rasam, Chutneys, Avial, Kootu, Pongal" },
  { name: "Gujarati", dishes: "Thepla, Dhokla, Undhiyu, Gujarati dal, Fafda" },
  { name: "Bengali", dishes: "Macher jhol, Kosha mangsho, Mishti doi, Shorshe ilish" },
  { name: "Rajasthani", dishes: "Dal baati churma, Ker sangri, Ghewar, Laal maas" },
  { name: "Maharashtrian", dishes: "Puran poli, Misal pav, Varan bhaat, Ukdiche modak" },
  { name: "Keralite", dishes: "Kerala fish curry, Appam with stew, Avial, Puttu kadala" },
  { name: "Hyderabadi", dishes: "Dum biryani, Mirchi ka salan, Haleem, Double ka meetha" },
];

const swissTips = [
  { heading: "Induction hobs", body: "Most Swiss kitchens have glass ceramic or induction hobs. Flat-bottomed kadais and tawas work fine on induction. Traditional rounded-bottom woks and karahis do not — choose flat-base versions or use an induction adapter ring." },
  { heading: "Sourcing spices in Switzerland", body: "Migros and Coop now stock basics — turmeric, garam masala, cumin, coriander. For MDH, Everest, or Aashirvaad brands, go to an Indian grocery (indiasupermarkt.ch, salpers.ch, Aggarwal branches). Fresh curry leaves are available at Indian stores in Zurich, Geneva, and Basel." },
  { heading: "Pressure cookers", body: "Hawkins and Prestige pressure cookers are not sold in Swiss supermarkets. Order via indiasupermarkt.ch or bring from India. Alternatively, the Instant Pot (available at Galaxus.ch and Manor) works well for dal and rice." },
  { heading: "Atta & flour substitutes", body: "Chapati flour (atta) is not the same as Swiss wheat flour. Most Indian grocery stores stock Aashirvaad or Pillsbury atta. In a pinch, mix Swiss whole wheat (Vollkornmehl) with plain flour (Weissmehl) at 2:1 ratio." },
  { heading: "Dairy substitutes", body: "Full-fat Swiss milk (3.5%) and cream work excellently in Indian cooking. Ghee is available at Indian stores; Migros Bio also sells a version. Yoghurt (Naturjogurt, 3.5%) is a direct substitute for dahi in marinades and raitas." },
  { heading: "Cookware sourcing", body: "Indian cookware (tawa, pressure cooker, idli stand, dosa griddle) can be ordered from indiasupermarkt.ch or salpers.ch. Cast iron tawas also available at Galaxus.ch and Manor. Bring specialised items like stone grinders from India in checked luggage." },
];

const learnTopics = [
  "Biryani masterclass — Hyderabadi dum, Lucknowi, and Kolkata styles",
  "Indian breads — roti, paratha, naan, puri, and bhatura",
  "Indian sweets and mithai — gulab jamun, barfi, halwa, kheer",
  "Pickles and preserves — mango achaar, lemon pickle, mixed vegetable",
  "Indian street food — pani puri, bhel puri, vada pav, pav bhaji",
];

const youtubeChannels = [
  { name: "Hebbars Kitchen", focus: "Quick South Indian & North Indian recipes — ideal for beginners", url: "https://www.youtube.com/@HebbarsKitchen" },
  { name: "Kunal Kapur", focus: "Professional chef techniques, regional recipes, and food science", url: "https://www.youtube.com/@KunalKapur" },
  { name: "Ranveer Brar", focus: "Restaurant-style cooking, food history, and regional Indian deep dives", url: "https://www.youtube.com/@RanveerBrar" },
  { name: "Nisha Madhulika", focus: "Hindi vegetarian recipes for home cooks — large archive", url: "https://www.youtube.com/@nishamadhulika" },
  { name: "Manjula's Kitchen", focus: "Pure vegetarian Indian cooking in English — great for diaspora cooks", url: "https://www.youtube.com/@ManjulasKitchen" },
  { name: "VahChef / Sanjay Thumma", focus: "Telugu and Hyderabadi recipes; strong biryani content", url: "https://www.youtube.com/@VahRehVah" },
];

export default async function CookingPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader
        title={tr("Indian Cooking Classes in Switzerland")}
        subtitle={tr("Learn to cook authentic regional Indian cuisines — from Kerala fish curry to Rajasthani dal baati — with expert instructors.")}
        badge={tr("Classes & Workshops")}
        gradient="from-amber-500 to-orange-500"
        heroImage="/images/heroes/food-cooking.webp"
        heroImageAlt={tr("Indian home cooking in Switzerland")}
        heroImagePosition="center 50%"
        breadcrumbs={[
          { label: tr("Food & Dining"), href: tr.href("/food") },
          { label: tr("Cooking Classes") },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("Classes & Instructors in Switzerland")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {classProviders.map((p) => (
              <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-2xl p-5 block group">
                <OrgLogo name={p.name} />
                <h3 className="text-base font-semibold mb-0.5 group-hover:text-amber-400 transition-colors" style={{ color: "var(--text)" }}>{p.name}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs/40" style={{ color: "var(--text)" }}>{tr(p.location)}</span>
                  <span className="text-[color:var(--text-3)]">·</span>
                  <span className="text-xs text-amber-400">{tr(p.format)}</span>
                </div>
                <p className="text-sm/60" style={{ color: "var(--text)" }}>{tr(p.note)}</p>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Regional Cuisines You Can Learn")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {cuisines.map((c) => (
              <div key={c.name} className="glass rounded-2xl p-5">
                <OrgLogo name={c.name} />
                <h3 className="text-base font-semibold text-amber-400 mb-1">{tr(c.name)}</h3>
                <p className="text-sm/60" style={{ color: "var(--text)" }}>{tr(c.dishes)}</p>
              </div>
            ))}
          </div>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Popular Workshop Topics")}</h2>
          <div className="glass rounded-2xl p-6">
            <ul className="space-y-2">
              {learnTopics.map((topic) => (
                <li key={topic} className="flex items-start gap-2/70 text-sm" style={{ color: "var(--text)" }}>
                  <span className="text-amber-400 mt-0.5">•</span>
                  {tr(topic)}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("Online Resources: YouTube Channels")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {youtubeChannels.map((ch) => (
              <a key={ch.name} href={ch.url} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-2xl p-5 block group">
                <OrgLogo name={ch.name} />
                <h3 className="text-base font-semibold mb-1 group-hover:text-amber-400 transition-colors" style={{ color: "var(--text)" }}>{ch.name}</h3>
                <p className="text-sm/60" style={{ color: "var(--text)" }}>{tr(ch.focus)}</p>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("Cooking Indian Food in Switzerland")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {swissTips.map((t) => (
              <div key={t.heading} className="glass rounded-2xl p-5">
                <h3 className="text-base font-semibold text-amber-400 mb-2">{tr(t.heading)}</h3>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(t.body)}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="glass rounded-2xl p-6 border border-amber-500/20">
          <p className="text-sm" style={{ color: "var(--text-2)" }}>
            <span className="font-semibold text-amber-400">{tr("Community events:")}</span> {tr("Many regional Indian associations in Switzerland organise cooking workshops tied to festivals — Diwali, Navratri, Onam, Pongal. Check IAGZ (iagz.ch), TASC (tasc.ch), and Bengali Association Zurich for upcoming events. These are excellent low-cost ways to learn authentic technique and meet community members.")}
          </p>
        </div>
      </div>
    </div>
  );
}
