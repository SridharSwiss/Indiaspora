// The four guide sections shown as top-level menu items, each with an open hub page at /guides/<slug>.
// Guide titles/blurbs come from src/lib/guides.ts; images are each guide's own hero image.
import type { Faq } from "@/components/ui/FaqSection";

export type TopicGuide = { path: string; label: string; img: string };
export type Topic = {
  slug: string; menu: string; title: string; metaTitle: string; metaDescription: string;
  subtitle: string; intro: string; hero: string; heroAlt: string; gradient: string;
  start: { title: string; text: string; path: string }[];
  guides: TopicGuide[]; faqs: Faq[];
};

const H = "/images/heroes/";
export const TOPICS: Topic[] = [
  {
    slug: "settling-in", menu: "Settle In", title: "Moving & Settling in Switzerland",
    metaTitle: "Moving to Switzerland from India",
    metaDescription: "Guides for Indians moving to Switzerland: first 30 days, permits, finding a flat, transport, driving licence, language courses and recycling rules.",
    subtitle: "Everything for your first months: from the D visa and permit to your flat, transport pass and language course.",
    intro: "Start with the moving checklist before you leave India, then follow the first 30 days guide after you land. The other guides cover the questions that come up in your first year.",
    hero: H + "living-first-30-days.webp", heroAlt: "Swiss town by a lake on a sunny day", gradient: "from-orange-500 to-amber-500",
    start: [
      { title: "Before you leave India", text: "D visa, apostilled documents and what to ship.", path: "/living/moving-from-india" },
      { title: "Your first 30 days", text: "Register, insure, open a bank account, get a phone and transport pass.", path: "/living/first-30-days" },
      { title: "Understand your permit", text: "L, B, C and G permits, renewals and the path to a C permit.", path: "/living/permits" },
    ],
    guides: [
      { path: "/living/moving-from-india", label: "Moving from India", img: H + "living-moving-from-india.webp" },
      { path: "/living/first-30-days", label: "First 30 Days Checklist", img: H + "living-first-30-days.webp" },
      { path: "/living/permits", label: "Permits: L, B, C, G", img: "/images/cities/gallery/bern-6.webp" },
      { path: "/living/housing", label: "Finding a Flat", img: H + "living-housing.webp" },
      { path: "/living/transport", label: "Transport", img: H + "living-transport.webp" },
      { path: "/living/driving-license", label: "Driving Licence", img: H + "living-driving-license.webp" },
      { path: "/living/language", label: "Language Learning", img: H + "living-language.webp" },
      { path: "/living/recycling", label: "Waste & Recycling", img: H + "living-recycling.webp" },
      { path: "/living/welcome", label: "Welcome to Switzerland", img: H + "living-welcome.webp" },
    ],
    faqs: [
      { q: "What should I do first after arriving in Switzerland?", a: "Register at your commune within the deadline, then arrange health insurance, a bank account, a phone and a transport pass. The first 30 days guide puts these in order.", links: [{ label: "First 30 days", href: "/living/first-30-days" }] },
      { q: "Which permit will I get as an Indian national?", a: "Most people start on an L or B permit linked to a job. The permits guide explains each type and how to reach a C permit.", links: [{ label: "Permits", href: "/living/permits" }] },
      { q: "How do I find a flat as a newcomer?", a: "Prepare a rental dossier and apply quickly. The housing guide covers portals, documents, deposits and notice periods.", links: [{ label: "Finding a flat", href: "/living/housing" }] },
    ],
  },
  {
    slug: "money-legal", menu: "Money & Legal", title: "Money, Insurance & Legal",
    metaTitle: "Swiss Money, Tax & Insurance for Indians",
    metaDescription: "Guides for Indians in Switzerland on health insurance, taxes and the India–Switzerland DTAA, pensions and pillar 3a, banking, sending money home and citizenship.",
    subtitle: "Health insurance, taxes, pensions, banking and sending money to India, explained with official figures.",
    intro: "Health insurance is compulsory from day one, and tax at source (Quellensteuer) is taken from most new arrivals' salaries. These guides explain the rules and the choices that save you money.",
    hero: H + "living-taxes.webp", heroAlt: "Bright Swiss city view", gradient: "from-emerald-500 to-teal-500",
    start: [
      { title: "Choose health insurance", text: "Basic cover, franchise and how to compare insurers.", path: "/living/krankenkasse" },
      { title: "Understand your taxes", text: "Tax at source, the tax return and the India–Switzerland treaty.", path: "/living/taxes" },
      { title: "Plan your pension", text: "AHV, pension fund (Pensionskasse) and pillar 3a.", path: "/living/pension" },
    ],
    guides: [
      { path: "/living/krankenkasse", label: "Health Insurance", img: H + "living-krankenkasse.webp" },
      { path: "/living/insurance", label: "Insurance Overview", img: H + "living-insurance.webp" },
      { path: "/living/taxes", label: "Taxes & DTAA", img: H + "living-taxes.webp" },
      { path: "/living/pension", label: "Pensions & Pillar 3a", img: H + "living-pension.webp" },
      { path: "/living/banking", label: "Banking", img: H + "living-banking.webp" },
      { path: "/living/sending-money-to-india", label: "Sending Money to India", img: H + "living-sending-money.webp" },
      { path: "/living/legal", label: "Legal Help", img: H + "living-legal.webp" },
      { path: "/living/swiss-citizenship", label: "Swiss Citizenship", img: H + "living-swiss-citizenship.webp" },
    ],
    faqs: [
      { q: "Is health insurance compulsory in Switzerland?", a: "Yes. Everyone living in Switzerland must take basic health insurance within three months of arriving. The health insurance guide explains how to choose.", links: [{ label: "Health insurance", href: "/living/krankenkasse" }] },
      { q: "Do I pay tax in both India and Switzerland?", a: "The India–Switzerland double taxation agreement decides where income is taxed. The taxes guide explains tax at source and when you file a return.", links: [{ label: "Taxes", href: "/living/taxes" }] },
      { q: "What is the cheapest way to send money to India?", a: "Compare the total cost including the exchange-rate margin, not just the fee. The sending money guide shows how.", links: [{ label: "Sending money to India", href: "/living/sending-money-to-india" }] },
    ],
  },
  {
    slug: "family-life", menu: "Family", title: "Family Life in Switzerland",
    metaTitle: "Family Life in Switzerland for Indians",
    metaDescription: "Guides for Indian families in Switzerland: having a baby, schools, healthcare, parents visiting, marriage and spouse visas, seniors and difficult moments.",
    subtitle: "Children, schools, healthcare, parents visiting from India and the big moments in family life.",
    intro: "From a new baby to school enrolment and parents' visits from India, these guides explain the Swiss steps and the Indian paperwork side by side.",
    hero: H + "living-family.webp", heroAlt: "Family enjoying a sunny day in Switzerland", gradient: "from-pink-500 to-rose-500",
    start: [
      { title: "Bring your family", text: "Spouse visas, marriage and family reunification.", path: "/living/marriage-spouse-visa" },
      { title: "Schools and childcare", text: "How Swiss schools work and how to enrol.", path: "/living/education" },
      { title: "Parents visiting", text: "Schengen visa, invitation letter and travel insurance.", path: "/living/parents-visiting" },
    ],
    guides: [
      { path: "/living/family", label: "Family Life", img: H + "living-family.webp" },
      { path: "/living/having-a-baby", label: "Having a Baby", img: H + "living-having-a-baby.webp" },
      { path: "/living/education", label: "Schools & Education", img: H + "living-education-zurich.webp" },
      { path: "/living/healthcare", label: "Healthcare", img: H + "living-healthcare.webp" },
      { path: "/living/parents-visiting", label: "Parents Visiting", img: H + "living-parents-visiting.webp" },
      { path: "/living/seniors-wellbeing", label: "Seniors & Wellbeing", img: H + "living-seniors.webp" },
      { path: "/living/marriage-spouse-visa", label: "Marriage & Spouse Visa", img: H + "living-marriage-visa.webp" },
      { path: "/living/death-repatriation", label: "Death & Repatriation", img: H + "living-death-repatriation.webp" },
    ],
    faqs: [
      { q: "How do my parents get a visa to visit me?", a: "They apply for a Schengen visa in India, usually with your invitation letter and travel insurance. The parents visiting guide lists the documents.", links: [{ label: "Parents visiting", href: "/living/parents-visiting" }] },
      { q: "How do I register my baby's birth with India?", a: "After the Swiss birth registration, you apply to the Embassy or Consulate for the birth registration and the baby's Indian passport. The having a baby guide explains both.", links: [{ label: "Having a baby", href: "/living/having-a-baby" }] },
      { q: "When do children start school in Switzerland?", a: "Kindergarten usually starts around age four, depending on the canton. The education guide explains the school system.", links: [{ label: "Schools & education", href: "/living/education" }] },
    ],
  },
  {
    slug: "india-services", menu: "India Services", title: "Indian Passport, OCI & Embassy Services",
    metaTitle: "Indian Embassy Services in Switzerland",
    metaDescription: "Indian passport renewal, OCI, NRI bank accounts and tax, Embassy of India Bern and Consulate Geneva services, and emergency numbers in Switzerland.",
    subtitle: "Passport renewal, OCI, NRI banking and tax, Embassy and Consulate services, and emergency help.",
    intro: "The Embassy of India in Bern and the Consulate General in Geneva serve different cantons. Check which office covers you first, then follow the guide for your service.",
    hero: H + "living-embassy-services.webp", heroAlt: "Bright view of Bern, the Swiss capital", gradient: "from-orange-500 to-green-600",
    start: [
      { title: "Find your office", text: "Embassy in Bern or Consulate in Geneva, and how VFS works.", path: "/living/embassy-consulate-services" },
      { title: "Renew your passport", text: "Documents, fees and timelines for renewal from Switzerland.", path: "/living/indian-passport-renewal-switzerland" },
      { title: "Keep India matters in order", text: "NRE/NRO accounts, Indian tax return and OCI.", path: "/living/nri-india-matters" },
    ],
    guides: [
      { path: "/living/embassy-consulate-services", label: "Embassy & Consulate", img: H + "living-embassy-services.webp" },
      { path: "/living/indian-passport-renewal-switzerland", label: "Passport Renewal", img: "/images/cities/gallery/bern-2.webp" },
      { path: "/living/nri-india-matters", label: "OCI, NRI Bank & Tax", img: H + "living-nri-india-matters.webp" },
      { path: "/living/emergencies-helplines", label: "Emergencies & Helplines", img: H + "living-emergencies.webp" },
    ],
    faqs: [
      { q: "Should I contact the Embassy in Bern or the Consulate in Geneva?", a: "Residents of Geneva, Vaud, Valais and Neuchâtel go to the Consulate General in Geneva; everyone else goes to the Embassy in Bern.", links: [{ label: "Embassy & Consulate", href: "/living/embassy-consulate-services" }] },
      { q: "How do I renew my Indian passport in Switzerland?", a: "You apply online and submit your documents through the office that covers your canton. The passport guide lists the steps and fees.", links: [{ label: "Passport renewal", href: "/living/indian-passport-renewal-switzerland" }] },
      { q: "Which number do I call in an emergency in Switzerland?", a: "Call 112 for general emergencies, 117 for police, 118 for fire and 144 for an ambulance.", links: [{ label: "Emergencies & helplines", href: "/living/emergencies-helplines" }] },
    ],
  },
];

export const getTopic = (slug: string) => TOPICS.find((t) => t.slug === slug);
