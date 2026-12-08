import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import {
  Plane, Home, Heart, GraduationCap, Building2, Train, Scale, Languages, ClipboardCheck, ShieldCheck,
  Baby, Users, Receipt, PiggyBank, BookUser, Car, Recycle, Stethoscope, type LucideIcon,
} from "lucide-react";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
import { GUIDES, GUIDE_CATEGORIES } from "@/lib/guides";
export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Moving to Switzerland from India: Living Guide"),
    description: tr("Step-by-step guide for Indians moving to Switzerland: permits, the first 30 days, finding a flat, insurance, schools, banking, taxes and pensions."),
    keywords: ["moving to Switzerland from India", "living in Switzerland guide", "Indian expat Switzerland", "find apartment Switzerland", "health insurance Switzerland", "household insurance Switzerland", "schools in Switzerland for expats", "first steps Switzerland"],
    alternates: await seoAlternates("/living"),
    openGraph: { images: ["/opengraph-image.jpg"],
      title: tr("Moving to Switzerland from India: Living Guide"),
      description: tr("Permits, housing, insurance, family and schools, banking, taxes: every step of moving to Switzerland."),
    },
  };
}

type Guide = { icon: LucideIcon; label: string; href: string; desc: string; isNew?: boolean };

// Card photos (royalty-free images already used on the guide pages)
const IMG: Record<string, string> = {
  "/living/permits": "/images/cities/gallery/bern-6.webp",
  "/living/legal": "/images/thumbs/living-legal.webp",
  "/living/welcome": "/images/thumbs/living-welcome.webp",
  "/living/first-30-days": "/images/thumbs/living-first-30-days.webp",
  "/living/housing": "/images/thumbs/living-housing.webp",
  "/living/krankenkasse": "/images/thumbs/living-krankenkasse.webp",
  "/living/insurance": "/images/thumbs/living-insurance.webp",
  "/living/banking": "/images/thumbs/living-banking.webp",
  "/living/transport": "/images/thumbs/living-transport.webp",
  "/living/language": "/images/thumbs/living-language.webp",
  "/living/healthcare": "/images/thumbs/living-healthcare.webp",
  "/living/driving-license": "/images/thumbs/living-driving-license.webp",
  "/living/recycling": "/images/thumbs/living-recycling.webp",
  "/living/family": "/images/thumbs/living-family.webp",
  "/living/education": "/images/thumbs/living-education-zurich.webp",
  "/living/parents-visiting": "/images/thumbs/living-parents-visiting.webp",
  "/living/taxes": "/images/thumbs/living-taxes.webp",
  "/living/pension": "/images/thumbs/living-pension.webp",
  "/living/indian-passport-renewal-switzerland": "/images/cities/gallery/bern-2.webp",
};
type Stage = { step: string; title: string; when: string; guides: Guide[] };

const STAGES: Stage[] = [
  {
    step: "1", title: "Before you move", when: "1–3 months before",
    guides: [
      { icon: Scale, label: "Permits L → B → C", href: "/living/permits", desc: "Which permit you get, what it allows, and how to move up to a C permit." },
      { icon: BookUser, label: "Legal & immigration", href: "/living/legal", desc: "Family reunification, OCI, naturalisation and where to get legal help." },
      { icon: Plane, label: "Welcome to Switzerland", href: "/living/welcome", desc: "What to expect and what to bring: documents, money, culture." },
    ],
  },
  {
    step: "2", title: "Your first 30 days", when: "On arrival",
    guides: [
      { icon: ClipboardCheck, label: "First 30 days checklist", href: "/living/first-30-days", desc: "Register with your commune, insurance, bank, phone: in the right order." },
      { icon: Home, label: "Finding an apartment", href: "/living/housing", desc: "Where to look, the application dossier, deposits and tenant rights." },
      { icon: Heart, label: "Health insurance", href: "/living/krankenkasse", desc: "Compulsory basic cover: premiums, deductibles and how to choose." },
      { icon: ShieldCheck, label: "Other insurance", href: "/living/insurance", desc: "Household contents, liability, legal protection: what's compulsory.", isNew: true },
      { icon: Building2, label: "Banking", href: "/living/banking", desc: "Opening an account, cards, and sending money to India." },
    ],
  },
  {
    step: "3", title: "Settling in", when: "First months",
    guides: [
      { icon: Train, label: "Transport", href: "/living/transport", desc: "SBB trains, local networks, Half Fare Card and travel passes." },
      { icon: Languages, label: "Learning the language", href: "/living/language", desc: "German, French or Italian: courses, integration classes, apps." },
      { icon: Stethoscope, label: "Healthcare", href: "/living/healthcare", desc: "Doctors, pharmacies, emergencies and how the system works." },
      { icon: Car, label: "Driving licence", href: "/living/driving-license", desc: "Converting your Indian licence and the deadlines that apply." },
      { icon: Recycle, label: "Waste & recycling", href: "/living/recycling", desc: "Bin bags, collection days and what goes where." },
    ],
  },
  {
    step: "4", title: "Family life", when: "Kids, schools, parents",
    guides: [
      { icon: Baby, label: "Moving with kids", href: "/living/family", desc: "Childcare, family allowances, parental leave and kids' health.", isNew: true },
      { icon: GraduationCap, label: "Schools & education", href: "/living/education", desc: "Kindergarten to university: how Swiss schooling works for newcomers." },
      { icon: Users, label: "Parents visiting", href: "/living/parents-visiting", desc: "Schengen visa, invitation letter, travel insurance for parents." },
    ],
  },
  {
    step: "5", title: "Money & the long term", when: "Year one and beyond",
    guides: [
      { icon: Receipt, label: "Taxes & India–Swiss treaty", href: "/living/taxes", desc: "Withholding tax, tax returns and avoiding double taxation." },
      { icon: PiggyBank, label: "Swiss pension system", href: "/living/pension", desc: "AHV, pension fund and pillar 3a explained." },
      { icon: BookUser, label: "Indian passport renewal", href: "/living/indian-passport-renewal-switzerland", desc: "Steps, documents, CHF fees and processing times." },
    ],
  },
];

const PAGE_FAQS: Faq[] = [
  { q: "What should I do in my first 30 days in Switzerland?", a: "Register with your commune, take out compulsory health insurance, open a bank account and get a Swiss phone number. Our First 30 Days checklist puts every step in order.", links: [{ label: "First 30 days", href: "/living/first-30-days" }] },
  { q: "How do I find an apartment in Switzerland?", a: "Search the listing portals and housing cooperatives, prepare a complete application dossier (including a debt-collection extract) and apply quickly. Our housing guide covers where to look, deposits and tenant rights.", links: [{ label: "Finding an apartment", href: "/living/housing" }] },
  { q: "Which insurances are compulsory in Switzerland?", a: "Basic health insurance is compulsory for every resident, and employees are insured against accidents through their employer. Household contents, liability and legal protection insurance are usually optional but common; our insurance guide explains which ones you need.", links: [{ label: "Insurance guide", href: "/living/insurance" }, { label: "Health insurance", href: "/living/krankenkasse" }] },
  { q: "How does school work for children who move to Switzerland?", a: "Public schools are free and children attend the school assigned to their address, taught in the local language. Our education and family guides explain the system, language support and childcare.", links: [{ label: "Schools", href: "/living/education" }, { label: "Moving with kids", href: "/living/family" }] },
  { q: "How do I renew my Indian passport in Switzerland?", a: "Apply online on the Global Passport Seva portal, then submit documents to VFS Global in Bern or the Consulate General of India in Geneva. Our guide lists documents, CHF fees and processing times.", links: [{ label: "Passport renewal guide", href: "/living/indian-passport-renewal-switzerland" }] },
  { q: "What permits do Indians need to live and work in Switzerland?", a: "Non-EU nationals usually start on an L or B permit tied to employment and can later apply for a C permit. Our permits guide explains each step.", links: [{ label: "Permits L → B → C", href: "/living/permits" }] },
  { q: "Can my parents visit me in Switzerland?", a: "Yes, with a Schengen visa. Our Parents Visiting guide covers invitation letters, insurance and practical tips.", links: [{ label: "Parents visiting", href: "/living/parents-visiting" }] },
];

export default async function LivingPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader width="6xl"
        title={tr("Moving to Switzerland: your step-by-step guide")}
        subtitle={tr("Everything an Indian moving to Switzerland needs, in the order you'll need it: from permits and your first apartment to schools, insurance, taxes and pensions.")}
        badge={tr("Living guide")}
        gradient="from-blue-500 to-indigo-600"
        heroImage="/images/cities/gallery/bern-4.webp"
        heroImageAlt={tr("Rooftops of Bern old town")}
        heroImagePosition="center 45%"
        breadcrumbs={[{ label: tr("Living in Switzerland") }]}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        {/* Jump bar */}
        <nav aria-label={tr("Moving journey")} className="flex flex-wrap gap-2 mb-10">
          {STAGES.map(s => (
            <a key={s.step} href={`#stage-${s.step}`} className="px-4 py-2 rounded-full text-xs font-bold"
              style={{ border: "1px solid var(--border-2)", color: "var(--text)", textDecoration: "none" }}>
              <span style={{ color: "var(--in)" }}>{s.step}</span> · {tr(s.title)}
            </a>
          ))}
        </nav>

        <ol className="space-y-14" style={{ listStyle: "none", padding: 0 }}>
          {STAGES.map(s => (
            <li key={s.step} id={`stage-${s.step}`} style={{ scrollMarginTop: 90 }}>
              <div className="flex items-baseline gap-4 mb-5">
                <span aria-hidden style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "2.6rem", lineHeight: 1, fontWeight: 800, color: "var(--in)" }}>{s.step}</span>
                <div>
                  <h2 className="text-2xl font-bold" style={{ color: "var(--text)", fontFamily: "'Playfair Display', Georgia, serif" }}>{tr(s.title)}</h2>
                  <p className="text-xs uppercase tracking-widest mt-1" style={{ color: "var(--text-3)" }}>{tr(s.when)}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {s.guides.map(g => (
                  <Link key={g.href} href={tr.href(g.href)} className="glass rounded-2xl p-5 card-hover group block" style={{ textDecoration: "none" }}>
                    {IMG[g.href] && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={IMG[g.href]} alt="" width={640} height={420} loading="lazy" decoding="async" className="w-full object-cover rounded-xl mb-4" style={{ height: 140 }} />
                    )}
                    <div className="flex items-center justify-between mb-3">
                      <g.icon size={22} style={{ color: "var(--in)" }} aria-hidden />
                      {g.isNew && <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full" style={{ background: "var(--in)", color: "var(--on-in)" }}>{tr("New")}</span>}
                    </div>
                    <h3 className="font-bold text-base mb-1 group-hover:text-orange-400 transition-colors" style={{ color: "var(--text)" }}>{tr(g.label)}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-2)" }}>{tr(g.desc)}</p>
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ol>

        <div className="glass rounded-2xl p-6 sm:p-8 mt-16">
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Stuck on something?")}</h2>
          <p className="text-sm" style={{ color: "var(--text-2)" }}>{rich(tr("Ask people who have already made the move. <link>Seek advice from the community →</link> The official Swiss portal <link2/> also answers most questions about authorities, in English."), { link: (chunk) => <Link href={tr.href("/advice")} style={{ color: "var(--in)", fontWeight: 700 }}>{chunk}</Link>, link2: () => <a href="https://www.ch.ch/en/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)", fontWeight: 700 }}>ch.ch</a> })}</p>
        </div>
      </section>
      {/* Every guide, grouped by topic (from the central guide registry) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" aria-labelledby="all-guides-h">
        <h2 id="all-guides-h" className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("All guides by topic")}</h2>
        <p className="text-sm mb-8" style={{ color: "var(--text-2)" }}>{tr("Every Indiaspora guide in one place, checked against official sources.")}</p>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {GUIDE_CATEGORIES.map(cat => {
            const items = GUIDES.filter(g => g.category === cat);
            if (!items.length) return null;
            return (
              <div key={cat}>
                <h3 className="text-xs font-bold uppercase mb-3" style={{ letterSpacing: "0.08em", color: "var(--in)" }}>{tr(cat)}</h3>
                <ul className="space-y-2">
                  {items.map(g => (
                    <li key={g.path}>
                      <Link href={tr.href(g.path)} className="font-semibold text-sm" style={{ color: "var(--text)" }}>{tr(g.title)}</Link>
                      <p className="text-xs" style={{ color: "var(--text-2)" }}>{tr(g.blurb)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />
    </div>
  );
}
