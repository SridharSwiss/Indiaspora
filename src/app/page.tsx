import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import Categories from "@/components/sections/Categories";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import SponsorSlot from "@/components/sponsor/SponsorSlot";
import AboutIndiaspora from "@/components/sections/AboutIndiaspora";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: { absolute: tr("Indiaspora: Indian Community in Switzerland, 14 Languages") },
    description: tr("Indians in Switzerland, in 14 languages: Indian restaurants and shops in Zurich, Bern, Basel and Geneva, events, temples, and permit and passport guides."),
    alternates: await seoAlternates("/"),
  };
}


const ImageCards = dynamic(() => import("@/components/sections/ImageCards"));
const Events = dynamic(() => import("@/components/sections/Events"));
const Cities = dynamic(() => import("@/components/sections/Cities"));
const LivingGuide = dynamic(() => import("@/components/sections/LivingGuide"));
const TravelBanner = dynamic(() => import("@/components/sections/TravelBanner"));
// Testimonials hidden until we have real, named, consented quotes.
const JoinPrompt = dynamic(() => import("@/components/sections/JoinPrompt"));
const Resources = dynamic(() => import("@/components/sections/Resources"));

// Refresh the "Upcoming Events" cards at least every 30 minutes
export const revalidate = 1800;

const PAGE_FAQS: Faq[] = [
  { q: "What is Indiaspora?", a: "Indiaspora is an independent community hub for Indians living in Switzerland, with events, associations and temples, Indian restaurants and grocery stores, and practical guides for life in Switzerland.", links: [{ label: "About the community", href: "/community" }] },
  { q: "Where can I find Indian events in Switzerland?", a: "Our events page lists upcoming festivals, cultural evenings, spiritual and networking events, each linked to the organiser's official page.", links: [{ label: "Events", href: "/events" }] },
  { q: "Where is the nearest Indian grocery store?", a: "See our grocery directory with shops in Zurich, Geneva, Basel, Bern, Lausanne and Winterthur, plus online delivery.", links: [{ label: "Indian grocery", href: "/food/grocery" }] },
  { q: "How do I renew my Indian passport in Switzerland?", a: "Apply online on the Global Passport Seva portal and submit documents to VFS Global in Bern or the Consulate General of India in Geneva. Our guide lists documents, CHF fees and processing times.", links: [{ label: "Passport renewal", href: "/living/indian-passport-renewal-switzerland" }] },
  { q: "I just moved to Switzerland. Where do I start?", a: "Start with our First 30 Days checklist and Welcome guide, then the permits and health insurance guides.", links: [{ label: "First 30 days", href: "/living/first-30-days" }, { label: "Living guide", href: "/living" }] },
  { q: "Is Indiaspora free?", a: "Yes. Browsing is free and joining is free; members get every guide, the events calendar and the weekly digest.", links: [{ label: "Join free", href: "/join" }] },
];

export default async function Home() {
  const tr = await getTr();
  // Translated copies so the FAQPage structured data matches the page language.
  const faqs: Faq[] = PAGE_FAQS.map(f => ({ q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ label: tr(l.label), href: l.href })) }));
  return (
    <>
      <Hero />
      <ImageCards />
      <Categories />
      <SponsorSlot placement="home_banner" className="max-w-6xl mx-4 lg:mx-auto my-12" />
      <Events />
      <Cities />
      <LivingGuide />
      <TravelBanner />
      <JoinPrompt />
      <Resources />
      <AboutIndiaspora />
      <FaqSection faqs={faqs} />
    </>
  );
}
