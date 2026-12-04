import type { Metadata } from "next";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import EmojiIcon from "@/components/ui/EmojiIcon";
import OrgLogo from "@/components/ui/OrgLogo";
import PageHeader from "@/components/ui/PageHeader";

import { rich } from "@/lib/i18n/rich";
const networks = [
  { name: "Swiss Indian Chamber of Commerce (SICC)", url: "https://sicc.ch", desc: "Business network connecting Indian and Swiss businesses. Events, trade missions, member directory.", tag: "Chamber" },
  { name: "TiE Zurich – The Indus Entrepreneurs", url: "https://tie.org/chapter/tie-zurich/", desc: "The Indus Entrepreneurs — mentorship, funding connections, startup events. Strong chapter in Zurich.", tag: "Startups" },
  { name: "Swissnex India", url: "https://swissnex.org/india/", desc: "Swiss government innovation hub bridging Switzerland and India — startup programs, research, and talent exchange.", tag: "Innovation" },
  { name: "NASSCOM Switzerland", url: "https://nasscom.in", desc: "IT industry body with Switzerland chapter for tech professionals", tag: "Tech" },
  { name: "SICC Events & Forums", url: "https://sicc.ch/events", desc: "Annual Swiss-India Business Forums connecting Swiss and Indian business leaders across sectors", tag: "Networking" },
];

const jobPortals = [
  { name: "jobs.ch", url: "https://www.jobs.ch/en/", desc: "Switzerland's leading job portal — search by city, sector, language" },
  { name: "LinkedIn Jobs Switzerland", url: "https://www.linkedin.com/jobs/", desc: "Best for tech, finance, pharma — activate Open to Work" },
  { name: "Indeed Switzerland", url: "https://ch.indeed.com", desc: "Wide range from entry-level to senior roles" },
  { name: "EURES – European Job Mobility", url: "https://eures.ec.europa.eu", desc: "EU-wide job portal, includes Switzerland" },
  { name: "RAV – Regional Employment Centres", url: "https://www.arbeit.swiss", desc: "Official Swiss unemployment and job search service" },
  { name: "Glassdoor Switzerland", url: "https://glassdoor.ch", desc: "Salary insights and company reviews" },
];

const sectors = [
  { name: "Financial Services", companies: ["UBS", "Zurich Insurance", "Swiss Re", "Julius Baer", "Pictet"], hub: "Zurich" },
  { name: "Pharma & Life Sciences", companies: ["Novartis", "Roche", "Lonza", "Alcon", "Vifor Pharma"], hub: "Basel" },
  { name: "Technology & IT", companies: ["Google Zurich", "Microsoft", "Infosys", "IBM", "ABB"], hub: "Zurich" },
  { name: "International Organisations", companies: ["UN Geneva", "WHO", "WEF", "Red Cross", "WTO"], hub: "Geneva" },
  { name: "Trading & Commodities", companies: ["Glencore", "Vitol", "Trafigura", "Gunvor", "Mercuria"], hub: "Zug / Geneva" },
  { name: "Engineering & MedTech", companies: ["ABB", "Sulzer", "Georg Fischer", "Straumann", "Sonova"], hub: "Nationwide" },
];

const workPermitTypes = [
  { permit: "B Permit (Residence)", eligibility: "Job offer from Swiss employer, usually 1–5 year contracts. Annual quota for non-EU nationals: ~4,500 B permits (2026). TEPA (India–EFTA trade agreement in force since 1 Oct 2025) facilitates easier professional mobility.", link: "https://www.sem.admin.ch/sem/en/home/themen/arbeit.html" },
  { permit: "L Permit (Short-term)", eligibility: "Short-term contracts up to 12 months. Quota: ~4,000 L permits per year (2026). Processing typically 2–6 months.", link: "https://www.sem.admin.ch/sem/en/home/themen/arbeit.html" },
  { permit: "C Permit (Settlement)", eligibility: "After 10 years of legal residence for Indian nationals. Requires language proficiency and integration. Unrestricted work rights.", link: "https://www.sem.admin.ch/sem/en/home/themen/aufenthalt/nicht_eu_efta/ausweis_c__niederlassungsbewilligung.html" },
  { permit: "G Permit (Cross-border)", eligibility: "Live in EU border country (France, Germany, Italy, Austria) and work in Switzerland", link: "https://www.sem.admin.ch/sem/en/home/themen/arbeit/nicht-eu_efta-angehoerige/grenzgaengerbewilligung.html" },
];

const PAGE_FAQS: Faq[] = [
  { q: "How do I network with Indian professionals in Switzerland?", a: "Our Networking & Chambers page lists chambers of commerce, professional networks and business associations connecting India and Switzerland, with links to their official sites.", links: [{ label: "Networking & chambers", href: "/business/networking" }] },
  { q: "Where can Indians find jobs in Switzerland?", a: "The Jobs page covers job portals, sectors that hire internationally, Swiss CV conventions and work-permit basics for Indian nationals.", links: [{ label: "Jobs & careers", href: "/business/jobs" }, { label: "Permits guide", href: "/living/permits" }] },
  { q: "How can I promote my business to the Indian community?", a: "See Advertise for banners, newsletter features and sponsored listings, or get your business listed for free.", links: [{ label: "Advertise", href: "/advertise" }, { label: "Get listed", href: "/get-verified" }] },
];

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
  title: tr("Indian Business Network in Switzerland: Jobs, Chambers, Startups"),
  description: tr("Business resources for Indians in Switzerland: India–Swiss chambers of commerce and networks, jobs and work permits, Indian-founded startups and professional services."),
  alternates: await seoAlternates("/business"),
};
}

export default async function BusinessPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader
        title={tr("Business & Career in Switzerland")}
        subtitle={tr("Advance your career in one of the world's most competitive economies. Connect with Indian professionals, explore top employers, and navigate work permits.")}
        badge={tr("Networks & job portals")}
        gradient="from-teal-500 to-cyan-600"
        heroImage="/images/heroes/business-networking.webp"
        heroImageAlt={tr("Indian business community Switzerland")}
        heroImagePosition="center 35%"
        breadcrumbs={[{ label: tr("Business & Career") }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* Trade Context Banner */}
        <div className="glass rounded-2xl p-5 mb-16 border border-teal-500/20">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <div className="text-teal-400 font-semibold text-xs uppercase tracking-wider mb-1">{tr("India-EFTA TEPA")}</div>
              <p className="text-xs" style={{ color: "var(--text-2)" }}>{rich(tr("The India-EFTA Trade and Economic Partnership Agreement entered into force in <b>October 2025</b> — opening major new opportunities for Swiss-Indian business."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</p>
            </div>
            <div>
              <div className="text-teal-400 font-semibold text-xs uppercase tracking-wider mb-1">{tr("Bilateral Trade (2024)")}</div>
              <p className="text-xs" style={{ color: "var(--text-2)" }}>{rich(tr("India-Switzerland total trade reached <b>CHF 22.4 billion</b> in 2024, spanning pharma, machinery, watches, chemicals, and IT services."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</p>
            </div>
            <div>
              <div className="text-teal-400 font-semibold text-xs uppercase tracking-wider mb-1">{tr("Startup Ecosystem")}</div>
              <p className="text-xs" style={{ color: "var(--text-2)" }}>{rich(tr("Switzerland ranks <b>#8 globally</b> in startup ecosystems. CHF 1.47bn raised in H1 2025. Infosys expanding at The Circle, Zurich Airport."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</p>
            </div>
          </div>
        </div>

        {/* Networks */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Professional Networks & Chambers")}</h2>
          <p className="mb-8" style={{ color: "var(--text-2)" }}>{tr("Connect with established Indian business associations in Switzerland")}</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {networks.map((n) => (
              <a key={n.name} href={n.url} target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-5 card-hover block group">
                <div className="flex items-start justify-between mb-3">
                  <OrgLogo name={n.name} />
                  <h3 className="font-semibold text-sm leading-tight flex-1 mr-2 group-hover:text-teal-400 transition-colors" style={{ color: "var(--text)" }}>{n.name}</h3>
                  <span className="text-xs bg-teal-500/20 text-teal-400 px-2 py-1 rounded-full shrink-0">{tr(n.tag)}</span>
                </div>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(n.desc)}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Job Portals */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Job Search Portals")}</h2>
          <p className="mb-8" style={{ color: "var(--text-2)" }}>{tr("Top platforms for finding jobs in Switzerland")}</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {jobPortals.map((j) => (
              <a key={j.name} href={j.url} target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-5 card-hover group block">
                <OrgLogo name={j.name} />
                <h3 className="font-semibold mb-2 group-hover:text-teal-400 transition-colors" style={{ color: "var(--text)" }}>{j.name}</h3>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(j.desc)}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Key Sectors */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Top Sectors for Indian Professionals")}</h2>
          <p className="mb-8" style={{ color: "var(--text-2)" }}>{tr("Switzerland's strongest industries and their key employers")}</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {sectors.map((s) => (
              <div key={s.name} className="glass rounded-2xl p-5">
                <div className="flex justify-between items-start mb-3">
                  <OrgLogo name={s.name} />
                  <h3 className="font-semibold" style={{ color: "var(--text)" }}>{tr(s.name)}</h3>
                  <span className="text-xs" style={{ color: "var(--text-2)" }}>{tr(s.hub)}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {s.companies.map((c) => (
                    <span key={c} className="text-xs px-2 py-1 rounded-full" style={{ background: "var(--surface)", color: "var(--text-2)" }}>{c}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Work Permits */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Work Permits for Non-EU Nationals")}</h2>
          <p className="mb-6" style={{ color: "var(--text-2)" }}>{tr("As an Indian national, you need a work permit to work in Switzerland. Annual quotas apply for non-EU/EFTA nationals.")}</p>
          <div className="grid md:grid-cols-2 gap-5">
            {workPermitTypes.map((w) => (
              <a key={w.permit} href={w.link} target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-5 block group card-hover">
                <h3 className="font-semibold text-teal-400 mb-2 group-hover:text-teal-300 transition-colors">{tr(w.permit)}</h3>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(w.eligibility)}</p>
              </a>
            ))}
          </div>
          <div className="mt-4 p-4 rounded-xl bg-teal-500/10 border border-teal-500/20">
            <p className="text-sm text-teal-300">{rich(tr("<span/><b>India-EFTA TEPA (Oct 2025):</b> The new trade agreement creates favourable conditions for Indian professionals. Your employer sponsors the permit. Check current quota status at <link/>"), { span: () => <span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 7 }}><EmojiIcon e="💡" size={17} /></span>, b: (chunk) => <strong>{chunk}</strong>, link: () => <a href="https://www.sem.admin.ch" target="_blank" rel="noopener noreferrer" className="underline">sem.admin.ch</a> })}</p>
          </div>
        </section>

        {/* Startups */}
        <section className="mb-16">
          <div className="glass rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 7 }}><EmojiIcon e="🚀" size={17} /></span>{tr("Indian-Founded Startups & Ecosystem")}</h2>
            <p className="mb-6" style={{ color: "var(--text-2)" }}>{tr("Switzerland ranks #8 globally in startup ecosystems with CHF 1.47bn raised in H1 2025 — Indians are building here")}</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-teal-400 mb-3">{tr("Startup Hubs")}</h3>
                <ul className="space-y-2 text-sm" style={{ color: "var(--text-2)" }}>
                  <li>{rich(tr("• <link/> — Swiss Innovation Agency, funding for R&D"), { link: () => <a href="https://www.innosuisse.ch" target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:text-teal-300 underline">Innosuisse</a> })}</li>
                  <li>{rich(tr("• ETH Zurich's <link/>"), { link: () => <a href="https://entrepreneurclub.ethz.ch" target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:text-teal-300 underline">Entrepreneur Club</a> })}</li>
                  <li>{tr("• EPFL Innovation Park — deep-tech startup campus, Lausanne")}</li>
                  <li>{tr("• Zug Crypto Valley — blockchain & Web3 startups")}</li>
                  <li>{rich(tr("• <link/> — startup education and acceleration"), { link: () => <a href="https://venturelab.swiss" target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:text-teal-300 underline">Venturelab</a> })}</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-teal-400 mb-3">{tr("Resources for Indian Entrepreneurs")}</h3>
                <ul className="space-y-2 text-sm" style={{ color: "var(--text-2)" }}>
                  <li>{rich(tr("• TiE Zurich — angel network, mentorship (<link/>)"), { link: () => <a href="https://tie.org/chapter/tie-zurich/" target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:text-teal-300 underline">tie.org</a> })}</li>
                  <li>{tr("• SICC — India-Switzerland trade connections")}</li>
                  <li>{rich(tr("• <link/> — Swiss-India innovation bridge"), { link: () => <a href="https://swissnex.org/india/" target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:text-teal-300 underline">Swissnex India</a> })}</li>
                  <li>{rich(tr("• <link/> — bilateral programme"), { link: () => <a href="https://startupindia.gov.in/content/sih/en/international/india-swiss_startup_bridge.html" target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:text-teal-300 underline">India-Swiss Startup Bridge</a> })}</li>
                  <li>{rich(tr("• <link/> — Swiss company UID register"), { link: () => <a href="https://www.uid.admin.ch" target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:text-teal-300 underline">uid.admin.ch</a> })}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />
    </div>
  );
}
