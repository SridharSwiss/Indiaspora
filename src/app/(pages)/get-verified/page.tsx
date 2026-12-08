import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Get Your Business Listed and Verified"),
    description: tr("Indian grocery stores, restaurants, caterers and associations in Switzerland: get your Indiaspora listing added or corrected and add our free badge."),
    alternates: await seoAlternates("/get-verified"),
  };
}

const BADGE = `<a href="https://www.indiaspora.ch/food/grocery" title="Indian grocery stores in Switzerland on Indiaspora">
  <img src="https://www.indiaspora.ch/badge-listed-on-indiaspora.svg" alt="Listed on Indiaspora.ch" width="220" height="64">
</a>`;

export default async function GetVerifiedPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader width="3xl"
        title={tr("Get your listing verified")}
        subtitle={tr("Free for Indian shops, restaurants, caterers and associations in Switzerland.")}
        badge={tr("For businesses")}
        breadcrumbs={[{ label: tr("Get verified") }]}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.75 }}>
        <section>
          <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("How verification works")}</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>{rich(tr("Send us your business name, address, website, phone, opening hours and what you sell, through the <link>contact form</link> (choose “Add or correct a listing” or mention it in your message)."), { link: (chunk) => <Link href={tr.href("/contact")} style={{ color: "var(--in)", fontWeight: 700 }}>{chunk}</Link> })}</li>
            <li>{tr("We check the details against your own website or Google Maps listing. We only publish what we can confirm.")}</li>
            <li>{tr("Your listing goes live, marked with the date it was last checked. We re-check listings every quarter.")}</li>
            <li>{tr("Add the free badge below to your website so customers can find you, and other Indian shops near them, on Indiaspora.")}</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("The “Listed on Indiaspora” badge")}</h2>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/badge-listed-on-indiaspora.svg" alt={tr("Listed on Indiaspora.ch")} width={220} height={64} />
          <p className="mt-4">{tr("Copy this code into your website (for example in the footer):")}</p>
          <pre tabIndex={0} aria-label={tr("Badge HTML code")} className="mt-2 p-4 rounded-xl text-xs" style={{ background: "var(--surface-2)", border: "1px solid var(--border-2)", color: "var(--text)", overflowX: "auto", whiteSpace: "pre" }}>{BADGE}</pre>
          <p className="mt-3 text-xs" style={{ color: "var(--text-3)" }}>{tr("Restaurants can link to /food/restaurants and associations to /community/associations instead.")}</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Correction or removal")}</h2>
          <p>{rich(tr("Spotted something out of date about your business? Tell us through the <link>contact form</link> and we'll fix it, usually within a few days."), { link: (chunk) => <Link href={tr.href("/contact")} style={{ color: "var(--in)", fontWeight: 700 }}>{chunk}</Link> })}</p>
        </section>
      </div>
    </div>
  );
}
