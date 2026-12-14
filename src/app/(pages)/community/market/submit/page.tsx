import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import MarketSubmitForm from "@/components/market/MarketSubmitForm";
import { getTr, seoAlternates } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("List Your Small Business for Free | Apna Market"),
    description: tr("Home cook, handyman, driver, tutor or mehndi artist? Add your service to Indiaspora's Apna Market for free and reach the Indian community in Switzerland."),
    alternates: await seoAlternates("/community/market/submit"),
  };
}

export default async function MarketSubmitPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader width="3xl"
        title={tr("List your business for free")}
        subtitle={tr("Tell us what you do in your own words. Our assistant turns it into a neat listing, we check it, and it goes live on Apna Market.")}
        badge={tr("Free · takes 2 minutes")}
        gradient="from-orange-500 to-pink-500"
        heroImage="/images/market/submit.webp"
        heroImageAlt={tr("Indian community Switzerland")}
        breadcrumbs={[{ label: tr("Community"), href: tr.href("/community") }, { label: tr("Apna Market"), href: tr.href("/community/market") }, { label: tr("List your business") }]}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <MarketSubmitForm whatsappNumber={process.env.NEXT_PUBLIC_MARKET_WHATSAPP ?? ""} />
      </div>
    </div>
  );
}
