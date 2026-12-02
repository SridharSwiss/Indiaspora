import type { Metadata } from "next";
import { getTr } from "@/lib/i18n/server";
import PageHeader from "@/components/ui/PageHeader";
import Link from "next/link";
import { CITIES, ONLINE, type CityKey } from "@/lib/grocery";
import { CityStores, UpdatedNote, GroceryJsonLd } from "@/components/food/GroceryDirectory";

import { rich } from "@/lib/i18n/rich";
export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
  title: tr("Indian Grocery Stores in Switzerland: Find an Indian Grocery Near You"),
  description: tr("Indian grocery stores near you in Zurich, Geneva, Basel, Bern, Lausanne and Winterthur: addresses, phone numbers, Google Maps links and what each shop sells, plus online Indian grocery delivery across Switzerland."),
  keywords: ["indian grocery near me", "indian grocery", "indian grocery switzerland", "indischer laden", "épicerie indienne", "indian grocery zurich", "indian grocery geneva", "indian grocery basel", "indian grocery bern", "indian grocery lausanne"],
  alternates: {
    canonical: "https://indiaspora.ch/food/grocery",
    languages: { en: "https://indiaspora.ch/food/grocery", "de-CH": "https://indiaspora.ch/de/indischer-laden", "fr-CH": "https://indiaspora.ch/fr/epicerie-indienne", "x-default": "https://indiaspora.ch/food/grocery" },
  },
  openGraph: {
    title: tr("Indian Grocery Stores in Switzerland | Indiaspora"),
    description: tr("Indian grocery shops by city with addresses, Maps links and online delivery options."),
  },
};
}

const CITY_ORDER: CityKey[] = ["zurich", "geneva", "basel", "bern", "lausanne"];

export default async function GroceryPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader
        title={tr("Indian Grocery Stores in Switzerland")}
        subtitle={tr("Find the ingredients you need — from fresh curry leaves to atta flour — at Indian grocery stores across Switzerland.")}
        badge={tr("Groceries")}
        gradient="from-green-500 to-emerald-500"
        heroImage="/images/heroes/food-grocery.webp"
        heroImageAlt={tr("Indian food and grocery in Switzerland")}
        heroImagePosition="center 40%"
        breadcrumbs={[
          { label: tr("Food & Dining"), href: tr.href("/food") },
          { label: tr("Grocery Stores") },
        ]}
      />

      <GroceryJsonLd cities={CITY_ORDER} url="https://indiaspora.ch/food/grocery" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-sm space-y-3" style={{ color: "var(--text-2)" }}>
        <p>
          {tr("Looking for an Indian grocery near you? Below are Indian grocery stores in Zurich, Geneva, Basel, Bern, Lausanne and Winterthur, with addresses, Google Maps links and what each shop sells, from fresh curry leaves and paneer to atta, dals and MDH or Everest masalas. Prefer delivery? Several Swiss shops ship Indian groceries nationwide.")}
        </p>
        <p className="flex flex-wrap gap-2 items-center">
          <span>{tr("Jump to your city:")}</span>
          {CITY_ORDER.map(c => <Link key={c} href={tr.href(`/food/${c}`)} className="px-3 py-1 rounded-full text-xs font-semibold" style={{ border: "1px solid var(--border-2)", color: "var(--text)" }}>{CITIES[c].en}</Link>)}
        </p>
        <p className="text-xs">
          Auf Deutsch: <Link href="/de/indischer-laden" style={{ color: "var(--in)" }}>Indischer Laden in der Schweiz</Link> · En français : <Link href="/fr/epicerie-indienne" style={{ color: "var(--in)" }}>Épicerie indienne en Suisse</Link>
        </p>
        <UpdatedNote />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {CITY_ORDER.map(c => <CityStores key={c} city={c} />)}

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("Order Indian groceries online in Switzerland")}</h2>
          <div className="space-y-3">
            {ONLINE.map(o => (
              <a key={o.name} href={o.url} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-2xl p-5 block" style={{ textDecoration: "none" }}>
                <h3 className="text-base font-semibold" style={{ color: "var(--text)" }}>{o.name}</h3>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(o.desc)}</p>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Run an Indian grocery store?")}</h2>
          <p className="text-sm" style={{ color: "var(--text-2)" }}>{rich(tr("Get your shop listed or corrected and receive a “Listed on Indiaspora” badge for your website. <link>Get your listing verified →</link>"), { link: (chunk) => <Link href={tr.href("/get-verified")} style={{ color: "var(--in)", fontWeight: 700 }}>{chunk}</Link> })}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("What's Available in Swiss Supermarkets")}</h2>
          <div className="glass rounded-2xl p-6">
            <p className="text-sm mb-4" style={{ color: "var(--text-2)" }}>{tr("You don't need to visit a specialist store for everything. Swiss supermarkets now stock more Indian staples than ever:")}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div>
                <p className="font-semibold mb-2 text-green-400">{tr("Migros & Coop — typically stock:")}</p>
                <ul className="space-y-1" style={{ color: "var(--text-2)" }}>
                  {["Basmati and jasmine rice (2 kg+ bags)", "Red and green lentils (Linsen)", "Chickpeas (canned and dried)", "Coconut milk and coconut cream", "Garam masala, turmeric, cumin, coriander", "Paneer (Migros Select and bio ranges)", "Naan bread (refrigerated section)", "Mango chutney and lime pickle", "Patak's curry pastes"].map(i => <li key={i}>• {tr(i)}</li>)}
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-2 text-green-400">{tr("Go to an Indian store for:")}</p>
                <ul className="space-y-1" style={{ color: "var(--text-2)" }}>
                  {["Fresh curry leaves, methi, drumsticks", "Atta (chapati flour) and besan", "Indian brands (Aashirvaad, MDH, Everest, Priya)", "Chana dal, toor dal, urad dal, moong dal", "Tamarind paste and raw tamarind", "Indian pickles (Priya, Mother's Recipe)", "Papad, chakli, mixture, and Indian snacks", "Pressure cookers, tawas, kadais"].map(i => <li key={i}>• {tr(i)}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
