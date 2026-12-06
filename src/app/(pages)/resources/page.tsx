import type { Metadata } from "next";
import EmojiIcon from "@/components/ui/EmojiIcon";
import OrgLogo from "@/components/ui/OrgLogo";
import PageHeader from "@/components/ui/PageHeader";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Resources for Indians in Switzerland"),
    description: tr("Official Swiss government services, Indian embassy and consulate resources, and community organisations for Indians living in Switzerland."),
    alternates: await seoAlternates("/resources"),
  };
}

const resources = [
  {
    category: "Official Swiss Government",
    color: "from-blue-500 to-indigo-600",
    items: [
      { name: "ch.ch – Official Swiss Portal", url: "https://www.ch.ch/en/", desc: "One-stop for all government information: registration, permits, taxes, benefits" },
      { name: "SEM – State Secretariat for Migration", url: "https://www.sem.admin.ch/en", desc: "Residence permits, work authorisations, naturalization, asylum" },
      { name: "Swiss Confederation Portal", url: "https://www.admin.ch/gov/en/start.html", desc: "Federal departments, laws, official announcements" },
      { name: "SECO – State Secretariat for Economic Affairs", url: "https://www.seco.admin.ch/en", desc: "Employment, labour law, job market statistics" },
      { name: "SBF – Scholarships Switzerland", url: "https://www.sbfi.admin.ch/en", desc: "Swiss Government Excellence Scholarships for Indian students" },
    ],
  },
  {
    category: "Indian Government & Embassy",
    color: "from-orange-500 to-amber-500",
    items: [
      { name: "Indian passport renewal in Switzerland (Indiaspora guide)", url: "/living/indian-passport-renewal-switzerland", desc: "Steps, documents, CHF fees and processing times for renewing an Indian passport in Bern or Geneva" },
      { name: "Embassy of India, Berne", url: "https://www.indembassybern.gov.in", desc: "Passport, OCI, visa, attestation, diaspora services. Kirchenfeldstrasse 28, 3005 Berne. Tel: +41 31 350 1130" },
      { name: "Consulate General of India, Geneva", url: "https://pmindiaun.gov.in", desc: "Consular services for residents of Geneva, Vaud, Valais and Neuchâtel. 9 Rue du Valais, 1202 Geneva. Tel: +41 22 906 86 86" },
      { name: "OCI Card Services", url: "https://ociservices.gov.in", desc: "Apply and track Overseas Citizen of India card online" },
      { name: "Passport Seva (Renewal)", url: "https://www.passportindia.gov.in", desc: "Renew Indian passport from Switzerland" },
    ],
  },
  {
    category: "Healthcare",
    color: "from-green-500 to-teal-500",
    items: [
      { name: "Priminfo – Health Insurance Comparison", url: "https://www.priminfo.admin.ch/en", desc: "Official government tool to compare KVG/LAMal health insurance premiums" },
      { name: "BAG – Federal Office of Public Health", url: "https://www.bag.admin.ch/en", desc: "Health regulations, insurance basics, vaccination info" },
      { name: "Comparis – Insurance Comparison", url: "https://en.comparis.ch", desc: "Compare health insurance, car insurance, mortgages" },
      { name: "Swiss Medic", url: "https://www.swissmedic.ch/en", desc: "Drug approval, medical device safety in Switzerland" },
    ],
  },
  {
    category: "Transport & Mobility",
    color: "from-cyan-500 to-blue-500",
    items: [
      { name: "SBB – Swiss Federal Railways", url: "https://www.sbb.ch/en", desc: "Train timetables, tickets, GA and Half-Fare passes" },
      { name: "ZVV – Zurich Public Transport", url: "https://www.zvv.ch/en/home.html", desc: "Zurich network trams, buses, S-Bahn passes" },
      { name: "TPG – Geneva Public Transport", url: "https://www.tpg.ch", desc: "Geneva buses and trams, tourist passes" },
      { name: "Mobility Car-Sharing", url: "https://www.mobility.ch/en", desc: "Switzerland's largest car-sharing network — no car ownership needed" },
    ],
  },
  {
    category: "Community & Culture",
    color: "from-purple-500 to-rose-500",
    items: [
      { name: "IAGZ – Indian Association Zurich", url: "https://iagz.ch", desc: "Events, Hindi school, Diwali Mela, networking — largest Indian body in Switzerland" },
      { name: "SICC – Swiss Indian Chamber of Commerce", url: "https://sicc.ch", desc: "Business networking, trade facilitation, events" },
      { name: "India Supermarkt (Online)", url: "https://indiasupermarkt.ch", desc: "Indian groceries delivered across Switzerland" },
      { name: "Schweizer Radio SRF", url: "https://www.srf.ch", desc: "Swiss national broadcaster — news in German, French, Italian, Romansh" },
    ],
  },
  {
    category: "Finance & Banking",
    color: "from-teal-500 to-green-600",
    items: [
      { name: "PostFinance", url: "https://www.postfinance.ch/en", desc: "Easiest Swiss bank to open as a newcomer — no salary requirement" },
      { name: "ESTV – Federal Tax Administration", url: "https://www.estv.admin.ch/en", desc: "Swiss tax returns, withholding tax, DTAA with India" },
      { name: "Wise (Money Transfer)", url: "https://wise.com", desc: "Best rates for CHF to INR transfers to India" },
      { name: "Comparis – Finance", url: "https://en.comparis.ch/finanzen", desc: "Compare mortgages, accounts, loans in Switzerland" },
    ],
  },
];

export default async function ResourcesPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader
        title={tr("Resources for Indians in Switzerland")}
        subtitle={tr("Curated links to Swiss government services, Indian embassy resources, community organisations, and everything else you need for life in Switzerland.")}
        badge={tr("50+ Resources")}
        gradient="from-slate-600 to-slate-800"
        heroImage="/images/cities/gallery/bern-5.webp"
        heroImageAlt={tr("Resources for Indians in Switzerland")}
        heroImagePosition="center 45%"
        breadcrumbs={[{ label: tr("Resources") }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-12">
          {resources.map((section) => (
            <section key={section.category}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-1 h-6 rounded-full bg-gradient-to-b ${section.color}`} />
                <h2 className="text-xl font-bold" style={{ color: "var(--text)" }}>{tr(section.category)}</h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {section.items.map((item) => (
                  <a
                    key={item.name}
                    href={item.url.startsWith("/") ? tr.href(item.url) : item.url}
                    target={item.url.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="glass rounded-2xl p-5 card-hover group block"
                  >
                    <OrgLogo name={item.name} />
                    <h3 className="font-semibold text-sm mb-2 group-hover:text-blue-400 transition-colors" style={{ color: "var(--text)" }}>{item.name}</h3>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--text-2)" }}>{tr(item.desc)}</p>
                    <p className="text-xs text-blue-400 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">{tr("Open →")}</p>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Tip */}
        <div className="mt-12 glass rounded-2xl p-6 border border-blue-500/20">
          <p className="text-sm" style={{ color: "var(--text-2)" }}>
            {rich(tr("<span><span2/>Bookmark tip:</span> Save <link/> and <link2/> — they answer 90% of government questions for Indians in Switzerland."), { span: (chunk) => <span className="text-blue-400 font-semibold">{chunk}</span>, span2: () => <span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 7 }}><EmojiIcon e="💡" size={17} /></span>, link: () => <a href="https://www.ch.ch/en/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">ch.ch</a>, link2: () => <a href="https://www.sem.admin.ch/en" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">sem.admin.ch</a> })}
          </p>
        </div>
      </div>
    </div>
  );
}
