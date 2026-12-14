import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import MarketBrowser from "@/components/market/MarketBrowser";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import type { MarketListing } from "@/lib/market";

export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Apna Market: Indian Home Food & Local Services"),
    description: tr("Free directory of small businesses from the Indian community in Switzerland: home food and tiffin, handyman, drivers, tutors, beauty, tailoring and more."),
    alternates: await seoAlternates("/community/market"),
  };
}

const FAQS: Faq[] = [
  { q: "Is it free to list my business?", a: "Yes. Apna Market is free for small businesses and individuals from the community. Fill in the form or send us your details, and our assistant writes the listing; we check it before it goes live." },
  { q: "How long does a listing stay online?", a: "Six months. After that it expires automatically, and you can ask us to renew it if you are still active." },
  { q: "Does Indiaspora check these businesses?", a: "We check that each listing is genuine and complete, but we do not inspect premises, qualifications or permits. Please agree prices and details directly with the business." },
  { q: "Do I need a permit to sell home-cooked food or offer rides?", a: "Often yes. Selling food from home usually has to be registered with your canton's food safety authority, and carrying passengers for payment needs a licence. Check with your canton before you start; by listing, you confirm you have what you need." },
  { q: "How do I change or remove my listing?", a: "Write to hello@indiaspora.ch from the email or number on your listing, and we will update or remove it." },
];

export default async function MarketPage() {
  const tr = await getTr();
  const sb = await createClient();
  const { data } = await sb
    .from("market_listings")
    .select("id,created_at,status,name,category,tagline,description,services,city,areas,languages,price_note,whatsapp,phone,email,website,image_url,approved_at,expires_at")
    .eq("status", "live")
    .order("approved_at", { ascending: false })
    .limit(500);
  const listings = (data ?? []) as MarketListing[];

  return (
    <div>
      <PageHeader width="6xl"
        title={tr("Apna Market")}
        subtitle={tr("Home food, handymen, drivers, tutors, mehndi artists and more: small businesses from our community, all in one place. Free to list, free to browse.")}
        badge={tr("Support local · 100% free")}
        gradient="from-orange-500 to-pink-500"
        heroImage="/images/topics/street-food.webp"
        heroImageAlt={tr("Indian snacks and chai")}
        heroImagePosition="center 50%"
        breadcrumbs={[{ label: tr("Community"), href: tr.href("/community") }, { label: tr("Apna Market") }]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div className="rounded-3xl p-6 sm:p-8 grid gap-4 md:grid-cols-[1fr_auto] items-center"
          style={{ background: "linear-gradient(120deg, rgba(249,115,22,0.12), rgba(236,72,153,0.10) 55%, rgba(16,185,129,0.10))", border: "1px solid var(--border-2)" }}>
          <div>
            <h2 className="text-2xl font-bold" style={{ color: "var(--text)" }}>{tr("Run a small business or side hustle?")}</h2>
            <p className="mt-1" style={{ color: "var(--text-2)" }}>{tr("Tell us in your own words what you offer. Our assistant writes a neat listing, we check it, and the community can reach you on WhatsApp in one tap.")}</p>
          </div>
          <Link href={tr.href("/community/market/submit")} className="inline-flex items-center justify-center gap-2 px-6 rounded-full font-bold text-white whitespace-nowrap"
            style={{ minHeight: 50, background: "linear-gradient(135deg,#f97316,#db2777)", boxShadow: "0 8px 24px rgba(219,39,119,0.25)" }}>
            {tr("List my business for free")} →
          </Link>
        </div>

        <MarketBrowser listings={listings} />

        <p className="text-sm" style={{ color: "var(--text-3)" }}>
          {tr("Listings are written by the businesses themselves and checked by Indiaspora before publishing. We do not inspect premises, qualifications or permits; please agree prices and details directly with the business.")}
        </p>
      </div>

      <FaqSection faqs={FAQS.map((f) => ({ ...f, q: tr(f.q), a: tr(f.a) }))} />
    </div>
  );
}
