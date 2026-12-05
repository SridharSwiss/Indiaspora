import OrgLogo from "@/components/ui/OrgLogo";
import type { Metadata } from "next";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import PageHeader from "@/components/ui/PageHeader";

import { rich } from "@/lib/i18n/rich";
export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    alternates: await seoAlternates("/business/jobs"),
  title: tr("IT & Pharma Jobs in Switzerland for Indians"),
  description: tr("Jobs in Switzerland for Indians — IT jobs Zurich English speakers, pharma jobs Basel, salary benchmarks, work permit guide, and top job portals."),
  keywords: ["IT jobs Zurich Indians", "IT jobs Zurich English speakers", "pharma jobs Basel", "Indian professionals Switzerland", "jobs Switzerland Indian nationals", "work permit Switzerland India"],
  openGraph: { images: ["/opengraph-image.jpg"],
    title: tr("IT & Pharma Jobs in Switzerland for Indians"),
    description: tr("Jobs in Switzerland for Indians — IT jobs Zurich English speakers, pharma jobs Basel, salary benchmarks, work permit guide, and top job portals."),
  },
};
}

const portals = [
  { name: "jobs.ch", url: "https://www.jobs.ch/en/", desc: "Switzerland's largest job board. Filter by city, industry, salary, and language requirement. Strong across all sectors.", badge: "Most listings" },
  { name: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/search/?location=Switzerland", desc: "Best for tech, banking, and pharma roles. Activate \"Open to Work\" for recruiter visibility. Many Swiss companies recruit exclusively here.", badge: "Networking" },
  { name: "Indeed Switzerland", url: "https://ch.indeed.com", desc: "Wide range from entry-level to senior management. Upload your CV for direct recruiter applications.", badge: "" },
  { name: "jobup.ch", url: "https://www.jobup.ch/en/", desc: "Strong in French-speaking Switzerland (Romandy) — Geneva, Lausanne, Neuchâtel. Essential for UN/IO roles.", badge: "French CH" },
  { name: "EURES", url: "https://eures.ec.europa.eu", desc: "EU-wide mobility portal covering Switzerland. Good for cross-border professional moves from within Europe.", badge: "" },
  { name: "arbeit.swiss", url: "https://www.arbeit.swiss", desc: "Official Swiss government employment service (RAV). Register for job-seeking support and access the national vacancy database.", badge: "Official" },
];

const sectors = [
  { name: "Financial Services", hub: "Zurich", salaryRange: "CHF 100K–200K", roles: ["Quantitative Analyst", "Investment Banker", "Risk Manager", "Private Banker", "Compliance Officer"], employers: ["UBS", "Zurich Insurance", "Swiss Re", "Julius Baer", "Pictet"] },
  { name: "Pharma & Life Sciences", hub: "Basel", salaryRange: "CHF 90K–180K", roles: ["Clinical Researcher", "Regulatory Affairs", "Medicinal Chemist", "Data Scientist", "Project Manager"], employers: ["Novartis", "Roche", "Lonza", "Alcon", "Straumann"] },
  { name: "Technology & Engineering", hub: "Zurich", salaryRange: "CHF 110K–200K+", roles: ["Software Engineer", "Machine Learning Engineer", "Product Manager", "Data Engineer", "Cloud Architect"], employers: ["Google", "Microsoft", "IBM", "ABB", "Siemens"] },
  { name: "International Organisations", hub: "Geneva", salaryRange: "Tax-exempt + benefits", roles: ["Programme Officer", "Policy Analyst", "Communications Specialist", "Legal Advisor"], employers: ["UN", "WHO", "WTO", "WEF", "ICRC"] },
  { name: "Trading & Commodities", hub: "Zug / Geneva", salaryRange: "CHF 120K–300K+", roles: ["Commodity Trader", "Quantitative Researcher", "Structured Finance", "Operations"], employers: ["Glencore", "Vitol", "Trafigura", "Gunvor"] },
];

const cvTips = [
  "Swiss CVs are typically 1–2 pages max. Be concise and result-focused.",
  "Include a professional photo — this is standard in Switzerland (unlike UK/US norms).",
  "List your current permit type — employers want to know your right-to-work status upfront.",
  "German/French language level is critical — state it clearly (A1–C2) on your CV.",
  "Include a brief Anschreiben (cover letter) even when not required — it signals engagement.",
  "Reference letters from previous Swiss employers are highly valued — request them proactively.",
  "Approximately 22,000 Indians live in Switzerland; networking through SICC or SIPN often unlocks unadvertised roles.",
];

const permits = [
  {
    type: "L Permit (Short-term)",
    duration: "Up to 12 months, renewable",
    quota: "4,000 per year (2024 quota, shared across all non-EU/EFTA nationalities)",
    note: "For jobs lasting less than one year. Employer must sponsor and demonstrate no suitable Swiss or EU candidate was available.",
  },
  {
    type: "B Permit (Temporary Residence)",
    duration: "1–5 years, renewable",
    quota: "4,500 per year (2024 quota, shared across all non-EU/EFTA nationalities)",
    note: "Most Indians working in Switzerland hold a B permit. Tied to your employer for the first year; subsequently you can change jobs within Switzerland.",
  },
  {
    type: "C Permit (Settlement)",
    duration: "Permanent (5-year renewal of card)",
    quota: "No quota",
    note: "Available after 10 years of legal residence in Switzerland. Grants full employment rights including self-employment and family reunification.",
  },
  {
    type: "G Permit (Cross-Border Commuter)",
    duration: "Renewable",
    quota: "Separate quota",
    note: "For Indian nationals residing in a neighbouring country (Germany, France, Italy, Austria) and commuting to work in Switzerland each week.",
  },
];

export default async function JobsPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader
        title={tr("Jobs & Careers")}
        subtitle={tr("Switzerland is one of the world's highest-paying job markets. Here's everything you need to find and land your ideal role.")}
        badge={tr("Careers Guide")}
        gradient="from-teal-500 to-cyan-600"
        heroImage="/images/heroes/business-jobs.webp"
        heroImageAlt={tr("Indian professionals networking in Switzerland")}
        heroImagePosition="center 30%"
        breadcrumbs={[
          { label: tr("Business & Career"), href: tr.href("/business") },
          { label: tr("Jobs & Recruitment") },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <section>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Job Portals")}</h2>
          <p className=" mb-8" style={{ color: "var(--text-2)" }}>{tr("Start your search on these platforms")}</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {portals.map((p) => (
              <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-5 card-hover block group">
                <div className="flex items-center justify-between mb-2">
                  <OrgLogo name={p.name} />
                  <h3 className="font-semibold group-hover:text-teal-400 transition-colors" style={{ color: "var(--text)" }}>{p.name}</h3>
                  {p.badge && <span className="text-xs bg-teal-500/20 text-teal-400 px-2 py-1 rounded-full">{tr(p.badge)}</span>}
                </div>
                <p className="text-sm " style={{ color: "var(--text-2)" }}>{tr(p.desc)}</p>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Top Sectors & Salary Ranges")}</h2>
          <p className=" mb-8" style={{ color: "var(--text-2)" }}>{tr("Where Indian professionals excel in Switzerland")}</p>
          <div className="space-y-4">
            {sectors.map((s) => (
              <div key={s.name} className="glass rounded-2xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <OrgLogo name={s.name} />
                    <h3 className="font-semibold text-lg" style={{ color: "var(--text)" }}>{tr(s.name)}</h3>
                    <p className="text-sm text-teal-400">{s.hub} &middot; {tr(s.salaryRange)}</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs  uppercase tracking-wider mb-2" style={{ color: "var(--text-2)" }}>{tr("Common Roles")}</p>
                    <div className="flex flex-wrap gap-2">
                      {s.roles.map((r) => <span key={r} className="text-xs   px-2 py-1 rounded-full" style={{ color: "var(--text-2)" }}>{tr(r)}</span>)}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs  uppercase tracking-wider mb-2" style={{ color: "var(--text-2)" }}>{tr("Key Employers")}</p>
                    <div className="flex flex-wrap gap-2">
                      {s.employers.map((e) => <span key={e} className="text-xs bg-teal-500/10 text-teal-400 px-2 py-1 rounded-full border border-teal-500/20">{e}</span>)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Work Permits for Indian Nationals")}</h2>
          <p className=" mb-8" style={{ color: "var(--text-2)" }}>{tr("Switzerland applies annual quotas for non-EU/EFTA nationals. Your employer must sponsor your permit and demonstrate they could not fill the role locally. The 2024 quota totals 8,500 permits across all non-EU/EFTA nationalities.")}</p>
          <div className="space-y-4">
            {permits.map((p) => (
              <div key={p.type} className="glass rounded-2xl p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                  <h3 className="font-semibold text-teal-400">{tr(p.type)}</h3>
                  <span className="text-xs " style={{ color: "var(--text-2)" }}>{tr(p.duration)}</span>
                </div>
                <p className="text-xs  mb-2" style={{ color: "var(--text-2)" }}>{tr(p.quota)}</p>
                <p className="text-sm " style={{ color: "var(--text-2)" }}>{tr(p.note)}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 p-4 rounded-xl bg-teal-500/10 border border-teal-500/20">
            <p className="text-sm text-teal-300">{rich(tr("Official permit information and application portal: <link/>. For KPMG Legal's Swiss immigration outlook see <link2/>."), { link: () => <a href="https://www.sem.admin.ch/sem/en/home/themen/arbeit.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-teal-200">sem.admin.ch/arbeit</a>, link2: () => <a href="https://kpmg.com/ch/en/insights/law/swiss-immigration-outlook.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-teal-200">kpmg.com/ch</a> })}</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("Swiss CV Tips")}</h2>
          <div className="glass rounded-2xl p-6">
            <ul className="space-y-3">
              {cvTips.map((tip) => (
                <li key={tip} className="flex items-start gap-3 text-sm " style={{ color: "var(--text-2)" }}>
                  <span className="text-teal-400 mt-0.5 shrink-0">•</span>
                  {tr(tip)}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
