import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import { CITIES, ONLINE, storesIn, type CityKey } from "@/lib/grocery";
import { CityStores, UpdatedNote, GroceryJsonLd } from "@/components/food/GroceryDirectory";

import { rich } from "@/lib/i18n/rich";
const KEYS = Object.keys(CITIES) as CityKey[];
export const dynamicParams = false;
export function generateStaticParams() { return KEYS.map(city => ({ city })); }

type Props = { params: Promise<{ city: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  if (!KEYS.includes(city as CityKey)) return {};
  const c = CITIES[city as CityKey];
  const n = storesIn(city as CityKey).length;
  const tr = await getTr();
  return {
    title: n > 1 ? tr("Indian Grocery in {city}: {n} Indian Grocery Stores Near You", { city: c.en, n }) : tr("Indian Grocery in {city}: {n} Indian Grocery Store Near You", { city: c.en, n }),
    description: tr("Indian grocery stores in {region}: addresses, phone numbers, Google Maps links and what each shop sells (spices, dals, atta, fresh vegetables, frozen food).", { region: c.region }) + ` Indischer Laden ${c.de} · Épicerie indienne ${c.fr}.`,
    alternates: await seoAlternates(`/food/${city}`),
    keywords: [`indian grocery ${c.en.toLowerCase()}`, `indian grocery near me ${c.en.toLowerCase()}`, `indischer laden ${c.de.toLowerCase()}`, `épicerie indienne ${c.fr.toLowerCase()}`, "indian grocery near me"],
  };
}

export default async function CityGroceryPage({ params }: Props) {
  const { city } = await params;
  if (!KEYS.includes(city as CityKey)) notFound();
  const key = city as CityKey;
  const c = CITIES[key];
  const others = KEYS.filter(k => k !== key);
  const tr = await getTr();
  return (
    <div>
      <PageHeader
        title={tr("Indian Grocery Stores in {city}", { city: c.en })}
        subtitle={tr("Indian grocery shops in {region}, with addresses, Maps links and what they sell.", { region: c.region })}
        badge={tr("Groceries")}
        breadcrumbs={[{ label: tr("Food & Dining"), href: tr.href("/food") }, { label: tr("Grocery Stores"), href: tr.href("/food/grocery") }, { label: c.en }]}
      />
      <GroceryJsonLd cities={[key]} url={`https://www.indiaspora.ch/food/${key}`} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-sm space-y-3" style={{ color: "var(--text-2)" }}>
        <p>
          {tr("Looking for an Indian grocery near you in {city}? These shops stock Indian spices and masalas, dals, rice, atta, snacks and, at most of them, fresh Indian vegetables. Tap Google Maps for directions and current opening hours.", { city: c.en })}
        </p>
        <UpdatedNote />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <CityStores city={key} />
        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Indian groceries delivered in {city}", { city: c.en })}</h2>
          <ul className="text-sm space-y-2" style={{ color: "var(--text-2)" }}>
            {ONLINE.map(o => <li key={o.name}><a href={o.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)", fontWeight: 700 }}>{o.name}</a>: {tr(o.desc)}</li>)}
          </ul>
        </section>
        <section className="text-sm" style={{ color: "var(--text-2)" }}>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Other cities")}</h2>
          <p className="flex flex-wrap gap-2">
            {others.map(o => <Link key={o} href={tr.href(`/food/${o}`)} className="px-3 py-1 rounded-full text-xs font-semibold" style={{ border: "1px solid var(--border-2)", color: "var(--text)" }}>{tr("Indian grocery {city}", { city: CITIES[o].en })}</Link>)}
            <Link href={tr.href("/food/grocery")} className="px-3 py-1 rounded-full text-xs font-semibold" style={{ border: "1px solid var(--border-2)", color: "var(--text)" }}>{tr("All of Switzerland")}</Link>
          </p>
          {key === "zurich" && <p className="mt-4">{rich(tr("New in Zurich? See our <link>guide for Indians in Zurich</link>."), { link: (chunk) => <Link href={tr.href("/cities/zurich")} style={{ color: "var(--in)", fontWeight: 700 }}>{chunk}</Link> })}</p>}
          <p className="mt-4">{rich(tr("Missing a shop or spotted an error? <link>Tell us</link>."), { link: (chunk) => <Link href={tr.href("/get-verified")} style={{ color: "var(--in)", fontWeight: 700 }}>{chunk}</Link> })}</p>
        </section>
      </div>
    </div>
  );
}
