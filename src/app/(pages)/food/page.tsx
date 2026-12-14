import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import EmojiIcon from "@/components/ui/EmojiIcon";
import OrgLogo from "@/components/ui/OrgLogo";
import PageHeader from "@/components/ui/PageHeader";
import Link from "next/link";
import type { Metadata } from "next";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import { CITIES, STORES, storesIn, type CityKey } from "@/lib/grocery";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
  title: tr("Indian Food and Indian Grocery in Switzerland"),
  description: tr("Indian restaurants, Indian grocery stores near you, caterers, home chefs and cooking classes in Zurich, Geneva, Basel, Bern and Lausanne."),
  alternates: await seoAlternates("/food"),
};
}

const GROCERY_CITIES: CityKey[] = ["zurich", "geneva", "basel", "bern", "lausanne"];
import { UtensilsCrossed, ShoppingCart, ChefHat, Flame } from "lucide-react";

import { rich } from "@/lib/i18n/rich";
const restaurants = [
  { name: "Bairavi Restaurant", city: "Zurich", cuisine: "South Indian", address: "Langstrasse 149, 8004 Zürich", note: "Authentic dosas and curries", url: "https://www.google.com/maps/search/?api=1&query=Bairavi+Restaurant+Zurich" },
  { name: "Rajasthan Restaurant", city: "Zurich", cuisine: "North Indian", address: "Stauffacherstr. 50, 8004 Zürich", note: "Popular for thalis and tandoor", url: "https://www.google.com/maps/search/?api=1&query=Rajasthan+Restaurant+Zurich" },
  { name: "Indigo Restaurant", city: "Geneva", cuisine: "Pan-Indian", address: "Rue de Rive 23, 1204 Genève", note: "Upscale Indian fine dining", url: "https://www.google.com/maps/search/?api=1&query=Indigo+Restaurant+Geneva+Indian" },
  { name: "Namaste India", city: "Basel", cuisine: "North Indian", address: "Güterstrasse 99, 4053 Basel", note: "Buffet lunch and dinner", url: "https://www.google.com/maps/search/?api=1&query=Namaste+India+Basel" },
  { name: "Bombay Dreams", city: "Zurich", cuisine: "Street Food", address: "Seefeldstrasse 60, 8008 Zürich", note: "Mumbai street food inspired", url: "https://www.google.com/maps/search/?api=1&query=Bombay+Dreams+Zurich+Indian" },
  { name: "Maharaja Palace", city: "Bern", cuisine: "North Indian", address: "Marktgasse 32, 3011 Bern", note: "Family-friendly, halal options", url: "https://www.google.com/maps/search/?api=1&query=Maharaja+Palace+Bern+Indian" },
  { name: "Chennai Diner", city: "Zurich", cuisine: "South Indian", address: "Langstrasse 200, 8004 Zürich", note: "Idli, vada, filter coffee", url: "https://www.google.com/maps/search/?api=1&query=Chennai+Diner+Zurich" },
  { name: "Spice Route", city: "Lausanne", cuisine: "Pan-Indian", address: "Rue du Midi 22, 1003 Lausanne", note: "Near EPFL community", url: "https://www.google.com/maps/search/?api=1&query=Spice+Route+Lausanne+Indian" },
];


const subCategories = [
  { label: "Restaurants", href: "/food/restaurants", icon: <UtensilsCrossed style={{ width: 28, height: 28, color: "var(--sf)" }} />, desc: "Indian restaurants in Zurich, Geneva, Basel, Bern and Lausanne" },
  { label: "Grocery & Spices", href: "/food/grocery", icon: <ShoppingCart style={{ width: 28, height: 28, color: "var(--sf)" }} />, desc: "Indian grocery stores and online delivery" },
  { label: "Catering & Home Chefs", href: "/food/catering", icon: <ChefHat style={{ width: 28, height: 28, color: "var(--sf)" }} />, desc: "Home chefs, tiffin services, and event catering" },
  { label: "Cooking Classes", href: "/food/cooking", icon: <Flame style={{ width: 28, height: 28, color: "var(--sf)" }} />, desc: "Learn to cook regional Indian cuisines" },
];

const PAGE_FAQS: Faq[] = [
  { q: "Where is the nearest Indian grocery store?", a: "Our grocery directory lists Indian grocery shops by city with addresses, phone numbers and Google Maps links, plus online shops that deliver across Switzerland.", links: [{ label: "Indian grocery stores", href: "/food/grocery" }, { label: "Zurich", href: "/food/zurich" }, { label: "Geneva", href: "/food/geneva" }] },
  { q: "Can I order Indian groceries online in Switzerland?", a: "Yes. Several Swiss shops deliver Indian groceries nationwide; they are listed in the online section of our grocery page.", links: [{ label: "Online delivery", href: "/food/grocery" }] },
  { q: "Where can I find Indian catering or tiffin services?", a: "See Catering & Home Chefs for caterers, home chefs and tiffin services for events and daily meals.", links: [{ label: "Catering & home chefs", href: "/food/catering" }] },
  { q: "Which Swiss supermarket products work for Indian cooking?", a: "The Supermarket Decoder explains which Migros, Coop and other supermarket products replace Indian staples, and what to buy at an Indian store instead.", links: [{ label: "Supermarket decoder", href: "/food/supermarket" }] },
];

export default async function FoodPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader
        title={tr("Indian Food & Dining in Switzerland")}
        subtitle={tr("From authentic South Indian dosas to Punjabi dhabas — find the best Indian food, grocery stores, home chefs, and tiffin services across Switzerland.")}
        badge={tr("{n} grocery shops listed", { n: STORES.length })}
        gradient="from-amber-500 to-orange-500"
        heroImage="/images/ai/food.webp"
        heroImageAlt={tr("Indian food scene in Switzerland")}
        heroImagePosition="center 45%"
        breadcrumbs={[{ label: tr("Food & Dining") }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Sub-categories */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {subCategories.map((cat) => (
            <Link key={cat.label} href={tr.href(cat.href)} className="glass rounded-2xl p-5 card-hover group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/topics/${cat.href.split("/").pop()}.webp`} alt="" loading="lazy" className="w-full object-cover rounded-xl mb-3" style={{ height: 110 }} />
              <h2 className="text-base font-semibold mb-1 group-hover:text-orange-400 transition-colors" style={{ color: "var(--text)" }}>{tr(cat.label)}</h2>
              <p className="text-xs" style={{ color: "var(--text-2)" }}>{tr(cat.desc)}</p>
            </Link>
          ))}
        </div>

        {/* Restaurants */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Featured Restaurants")}</h2>
          <p className="mb-8" style={{ color: "var(--text-2)" }}>{tr("Handpicked Indian restaurants across Switzerland — from casual dhabas to fine dining")}</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {restaurants.map((r) => (
              <a key={r.name} href={r.url} target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-5 card-hover block group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/topics/${r.name === "Indigo Restaurant" ? "fine-dining" : r.cuisine.toLowerCase().replace(/\s+/g, "-")}.webp`} alt={tr("{cuisine} cuisine", { cuisine: tr(r.cuisine) })} loading="lazy" className="w-full object-cover rounded-xl mb-4" style={{ height: 130 }} />
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <OrgLogo name={r.name} />
                    <h3 className="font-semibold group-hover:text-orange-400 transition-colors" style={{ color: "var(--text)" }}>{r.name}</h3>
                    <span className="text-xs text-orange-400">{tr(r.cuisine)}</span>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full" style={{ background: "var(--surface)", color: "var(--text-2)" }}>{r.city}</span>
                </div>
                <p className="text-sm mb-2" style={{ color: "var(--text-2)" }}>{r.address}</p>
                <p className="text-xs" style={{ color: "var(--text-3)" }}>{tr(r.note)}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Grocery */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Indian Grocery Stores Near You")}</h2>
          <p className="mb-8" style={{ color: "var(--text-2)" }}>{rich(tr("Indian spices, dals, flours, fresh vegetables, frozen foods and pooja items, city by city. <link>See all Indian grocery stores in Switzerland →</link>"), { link: (chunk) => <Link href={tr.href("/food/grocery")} style={{ color: "var(--in)", fontWeight: 700 }}>{chunk}</Link> })}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {GROCERY_CITIES.map(c => (
              <Link key={c} href={tr.href(`/food/${c}`)} className="glass rounded-2xl p-5 card-hover block" style={{ textDecoration: "none" }}>
                <h3 className="font-semibold" style={{ color: "var(--text)" }}>{tr("Indian grocery {city}", { city: CITIES[c].en })}</h3>
                <p className="text-xs mt-1" style={{ color: "var(--text-3)" }}>{storesIn(c).length > 1 ? tr("{n} stores", { n: storesIn(c).length }) : tr("{n} store", { n: storesIn(c).length })} · {storesIn(c).map(x => x.name).slice(0, 2).join(", ")}</p>
              </Link>
            ))}
          </div>
          <p className="text-xs mt-4" style={{ color: "var(--text-3)" }}>Auf Deutsch: <Link href="/de/indischer-laden" style={{ color: "var(--in)" }}>Indischer Laden</Link> · En français : <Link href="/fr/epicerie-indienne" style={{ color: "var(--in)" }}>Épicerie indienne</Link></p>
        </section>

        {/* Tiffin */}
        <section className="mb-16">
          <div className="glass rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 7 }}><EmojiIcon e="🍱" size={17} /></span>{tr("Tiffin & Home Chef Services")}</h2>
            <p className="mb-6" style={{ color: "var(--text-2)" }}>{tr("Enjoy home-cooked Indian meals delivered to your door — perfect for working professionals and students")}</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-orange-400 mb-3">{tr("Zurich Tiffin Services")}</h3>
                <ul className="space-y-2 text-sm" style={{ color: "var(--text-2)" }}>
                  <li>{tr("• Desi Tiffin Zurich — Monthly subscriptions, veg/non-veg")}</li>
                  <li>{tr("• Maa ki Rasoi — Home-style Punjabi meals, Whatsapp orders")}</li>
                  <li>{tr("• South Indian Kitchen Zurich — Thali delivery, vegan options")}</li>
                  <li>{tr("• Gujarat Dabba — Authentic Gujarati thali weekly")}</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-orange-400 mb-3">{tr("Geneva & Basel")}</h3>
                <ul className="space-y-2 text-sm" style={{ color: "var(--text-2)" }}>
                  <li>{tr("• Indian Home Kitchen Geneva — Event catering & daily tiffin")}</li>
                  <li>{tr("• Spice Affairs Basel — Corporate catering and tiffin")}</li>
                  <li>{tr("• Bern Tiffin Network — Community-run meal sharing group")}</li>
                  <li>{tr("• Lausanne Indian Meals — Student-focused affordable tiffin")}</li>
                </ul>
              </div>
            </div>
            <p className="text-xs mt-6" style={{ color: "var(--text-3)" }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 7 }}><EmojiIcon e="💡" size={17} /></span>{tr('Find tiffin services via Facebook groups: "Indians in Zurich", "Desi Moms Switzerland", "Indian Community Geneva"')}</p>
          </div>
        </section>

        {/* CTA */}
        <div className="glass rounded-2xl p-8 text-center">
          <h3 className="text-xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("List Your Restaurant or Food Business")}</h3>
          <p className="mb-6" style={{ color: "var(--text-2)" }}>{tr("Reach thousands of Indians in Switzerland — add your restaurant, grocery store, or tiffin service")}</p>
          <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 font-semibold hover:from-amber-600 hover:to-orange-600 transition-all" style={{ color: "var(--text)" }}>
            {tr("Submit Listing")}
          </button>
        </div>
      </div>
      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />
    </div>
  );
}
