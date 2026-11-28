import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { Plane, Home, Heart, GraduationCap, Building2, Train, Scale, Languages } from "lucide-react";

export const metadata: Metadata = {
  title: "Living in Switzerland — Complete Guide for Indians & Expats",
  description: "The complete guide to living in Switzerland for Indian expats — B permit to C permit, work permits, apartment hunting in Zurich, health insurance, banking with Indian passport, Pillar 3a, OCI renewal, and more.",
  keywords: ["moving to Switzerland from India", "Indian expat guide Switzerland", "B permit to C permit India", "work permit Switzerland IT", "Swiss permit guide Indians", "apartment Zurich Indian expat", "health insurance Switzerland expat", "bank account Switzerland Indian passport"],
  openGraph: {
    title: "Living in Switzerland — Indian Expat Guide",
    description: "Permits, housing, healthcare, banking, schools, and daily life guides for Indians moving to Switzerland.",
  },
};

const guides = [
  { icon: Plane, label: "Welcome Guide", href: "/living/welcome", desc: "First steps — registration, permits, SIM card, bank account in your first 2 weeks", color: "from-orange-500 to-amber-500" },
  { icon: Home, label: "Housing & Real Estate", href: "/living/housing", desc: "Finding an apartment, required documents, rights as a tenant and useful portals", color: "from-blue-500 to-indigo-600" },
  { icon: Heart, label: "Healthcare", href: "/living/healthcare", desc: "Mandatory health insurance, choosing your insurer, doctors and emergencies", color: "from-rose-500 to-pink-600" },
  { icon: GraduationCap, label: "Education & Schools", href: "/living/education", desc: "Swiss school system, international schools, universities and Indian weekend schools", color: "from-purple-500 to-violet-600" },
  { icon: Building2, label: "Banking & Finance", href: "/living/banking", desc: "Opening a bank account, digital banks, sending money to India and taxes", color: "from-teal-500 to-cyan-600" },
  { icon: Train, label: "Transport", href: "/living/transport", desc: "SBB trains, local networks, Half-Fare card, GA Travelcard and travel apps", color: "from-green-500 to-emerald-600" },
  { icon: Scale, label: "Legal & Immigration", href: "/living/legal", desc: "Residence permits, OCI cards, naturalization, family reunification and work permits", color: "from-amber-500 to-orange-600" },
  { icon: Languages, label: "Language Learning", href: "/living/language", desc: "German, French or Italian — courses, apps, integration classes and community practice", color: "from-cyan-500 to-blue-600" },
];

const PAGE_FAQS: Faq[] = [
  { q: "What should I do in my first 30 days in Switzerland?", a: "Our First 30 Days checklist covers registration with your commune, health insurance, bank account, phone, transport and permits in the order you need them.", links: [{ label: "First 30 days", href: "/living/first-30-days" }, { label: "Welcome guide", href: "/living/welcome" }] },
  { q: "How do I renew my Indian passport in Switzerland?", a: "Apply online on the Global Passport Seva portal, then submit documents to VFS Global in Bern or the Consulate General of India in Geneva. Our guide lists documents, CHF fees and processing times.", links: [{ label: "Passport renewal guide", href: "/living/indian-passport-renewal-switzerland" }] },
  { q: "How does health insurance work in Switzerland?", a: "Basic health insurance is compulsory for residents. Our health insurance guide explains premiums, deductibles (franchise) and how to choose a provider.", links: [{ label: "Health insurance", href: "/living/krankenkasse" }, { label: "Healthcare", href: "/living/healthcare" }] },
  { q: "What permits do Indians need to live and work in Switzerland?", a: "Non-EU nationals usually start on an L or B permit tied to employment and can later apply for a C permit. Our permits guide explains each step.", links: [{ label: "Permits L → B → C", href: "/living/permits" }] },
  { q: "Can my parents visit me in Switzerland?", a: "Yes, with a Schengen visa. Our Parents Visiting guide covers invitation letters, insurance and practical tips.", links: [{ label: "Parents visiting", href: "/living/parents-visiting" }] },
];

export default function LivingPage() {
  return (
    <div>
      <PageHeader
        title="Living in Switzerland"
        subtitle="Your complete guide to every aspect of life in Switzerland — from arriving with a suitcase to raising a family and planning your future."
        badge="🇨🇭 The Complete Guide"
        gradient="from-blue-500 to-indigo-600"
        heroImage="/hero-community.webp"
        heroImageAlt="Living in Switzerland guide for Indians"
        heroImagePosition="center 45%"
        breadcrumbs={[{ label: "Living in Switzerland" }]}
      />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {guides.map((g) => (
            <Link key={g.label} href={g.href} className="glass rounded-2xl p-6 card-hover group block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/topics/${g.href.split("/").pop()}.webp`} alt="" loading="lazy" className="w-full object-cover rounded-xl mb-4" style={{ height: 130 }} />
              <h2 className="font-bold text-base mb-2 group-hover:text-orange-400 transition-colors leading-snug" style={{ color: "var(--text)" }}>{g.label}</h2>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-2)" }}>{g.desc}</p>
            </Link>
          ))}
        </div>

        {/* Quick facts */}
        <div className="glass rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold mb-5" style={{ color: "var(--text)" }}>Key Facts for Indian Residents</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            {[
              ["🗺 Register at Gemeinde", "Within 14 days of moving to a new address — mandatory for all residents"],
              ["🏥 Health Insurance", "Mandatory within 3 months. Fine: CHF 50-300/month for late enrolment"],
              ["💳 Bank Account", "PostFinance and Neon easiest to open for new arrivals without Swiss salary history"],
              ["🚄 Half-Fare Card", "CHF 185/year. Halves the price of all SBB, tram, bus and lake boat tickets"],
              ["📋 Betreibungsauszug", "Debt register extract — needed for apartment rentals. Free from your Gemeindeverwaltung"],
              ["🌐 Official Info Portal", "ch.ch is the official Swiss government portal for residents — available in English"],
            ].map(([title, desc]) => (
              <div key={title as string} className="flex gap-3">
                <div>
                  <div className="font-medium text-sm" style={{ color: "var(--text)" }}>{(title as string).split(' ').slice(1).join(' ')}</div>
                  <div className="text-xs mt-0.5" style={{ color: "var(--text-2)" }}>{desc as string}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FaqSection faqs={PAGE_FAQS} />
    </div>
  );
}
