/*
 * Sources (checked 28 November 2026):
 * - Foreign Nationals and Integration Act (FNIA/AIG, SR 142.20), consolidated text in force 1 Feb 2026:
 *   https://www.fedlex.admin.ch/eli/cc/2007/758/en  (Art. 12, 32, 33, 34, 35, 36, 37, 38, 43, 44, 47, 58a, 61)
 * - Language levels (fide, on behalf of SEM): https://fide-info.ch/doc/707/fideEN_LanguageSkills.pdf
 * - SEM ordinary naturalisation: https://www.sem.admin.ch/en/ordinary-naturalisation
 * - SEM labour-market admission: https://www.sem.admin.ch/en/basis-for-admission-to-the-swiss-employment-market
 * - ch.ch permits / family reunification / unemployment / divorce:
 *   https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/
 *   https://www.ch.ch/en/foreign-nationals-in-switzerland/living-in-switzerland/family-reunification/
 *   https://www.ch.ch/en/insurance/unemployment-insurance/
 *   https://www.ch.ch/en/right-to-reside-in-switzerland-after-death-or-divorce
 */
import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";

export const metadata: Metadata = {
  title: "Swiss Residence Permits for Indians: L, B, C, G Permits, C Permit After 5 or 10 Years",
  description: "Swiss permits for Indian nationals: L, B, C and G rules from the Foreign Nationals Act, C permit after 10 or 5 years, language levels, family reunification and permit lapse.",
  keywords: ["Swiss Permit B Indian", "C permit Switzerland Indian 10 years", "early C permit 5 years B1", "family reunification Switzerland B permit", "change canton B permit", "permit lapse 6 months abroad Switzerland", "SEM permit Switzerland Indians"],
  alternates: { canonical: "https://indiaspora.ch/living/permits" },
};

const A = "text-orange-400 hover:underline";
const FED = "https://www.fedlex.admin.ch/eli/cc/2007/758/en";

const PERMITS = [
  {
    code: "L", name: "Short-stay permit", color: "border-amber-500/30 bg-amber-500/5", accent: "text-amber-400",
    duration: "Up to one year; can be extended up to a total of two years (FNIA Art. 32).",
    rules: "Granted for a specific purpose. A change of job is only possible for good cause. It may only be granted again after an appropriate break from Switzerland.",
    pathway: "L years count towards the 10 years for a C permit (Art. 34), but not towards naturalisation (SEM).",
  },
  {
    code: "B", name: "Residence permit", color: "border-blue-500/30 bg-blue-500/5", accent: "text-blue-400",
    duration: "For stays of more than one year. Time-limited, can be extended (Art. 33). Your integration is considered when setting the validity.",
    rules: "Employees may work anywhere in Switzerland and need no extra authorisation to change jobs (Art. 38). Moving to another canton needs a permit from the new canton first (Art. 37).",
    pathway: "C permit after 10 years in total (last 5 years on B without interruption), or after 5 years with good language skills (Art. 34).",
  },
  {
    code: "C", name: "Settlement permit", color: "border-teal-500/30 bg-teal-500/5", accent: "text-teal-400",
    duration: "Unlimited duration, no conditions (Art. 34 para. 1). The card itself still has to be renewed.",
    rules: "You may move to another canton if there are no grounds for revocation (Art. 37). Expires after six months abroad without deregistering, unless you ask beforehand to keep it (Art. 61).",
    pathway: "Required before you can apply for Swiss naturalisation (SEM).",
  },
  {
    code: "G", name: "Cross-border commuter permit", color: "border-purple-500/30 bg-purple-500/5", accent: "text-purple-400",
    duration: "Time-limited, can be extended. After five years of uninterrupted employment you have a right to extension (Art. 35).",
    rules: "For employment in a border zone while living abroad. You must return to your home abroad at least once a week.",
    pathway: "A separate category: it is not a residence permit and does not lead to B or C.",
  },
];

const LANG = [
  ["Family reunification: issue/renew B permit", "A1", "—"],
  ["Family reunification: C permit", "A2", "A1"],
  ["C permit (ordinary, after 10 years)", "A2", "A1"],
  ["Early C permit (after 5 years)", "B1", "A1"],
  ["Swiss naturalisation (cantons may ask more)", "B1", "A2"],
];

const CANTON_CONTACTS = [
  { canton: "ZH", office: "Migrationsamt Kanton Zürich", url: "https://www.zh.ch/de/sicherheitsdirektion/migrationsamt.html" },
  { canton: "GE", office: "OCPM: Office cantonal de la population et des migrations", url: "https://www.ge.ch/organisation/office-cantonal-population-migrations" },
  { canton: "BS", office: "Migrationsamt Basel-Stadt", url: "https://www.bs.ch/jsd/bdm/migrationsamt" },
  { canton: "BE", office: "Amt für Bevölkerungsdienste / Migration Bern", url: "https://www.migration.sid.be.ch" },
  { canton: "VD", office: "SPOP: Service de la population Vaud", url: "https://www.vd.ch/spop" },
];

const RESOURCES: { group: string; items: [string, string, string][] }[] = [
  { group: "Official information", items: [
    ["Foreign Nationals and Integration Act (FNIA)", "The law itself: permit types, C permit, family reunification, expiry", FED],
    ["Ordinance VZAE / OASA", "Implementing ordinance with deadlines and details", "https://www.fedlex.admin.ch/eli/cc/2007/759/en"],
    ["ch.ch: permits for living in Switzerland", "Plain-language overview of applying for and renewing permits", "https://www.ch.ch/en/documents-and-register-extracts/permits-for-living-in-switzerland/"],
    ["SEM: admission to the labour market", "Why third-country (Indian) nationals need employer sponsorship", "https://www.sem.admin.ch/en/basis-for-admission-to-the-swiss-employment-market"],
    ["SEM: FAQ on working in Switzerland", "Official answers on work permits", "https://www.sem.admin.ch/en/faq-working"],
  ]},
  { group: "Language & integration", items: [
    ["fide: language levels table", "Which A1/A2/B1 level you need for each permit", "https://fide-info.ch/doc/707/fideEN_LanguageSkills.pdf"],
    ["fide portal", "Find recognised language tests and the fide passport", "https://www.fide-info.ch/en"],
  ]},
  { group: "Family & life events", items: [
    ["ch.ch: family reunification", "How to bring your spouse and children", "https://www.ch.ch/en/foreign-nationals-in-switzerland/living-in-switzerland/family-reunification/"],
    ["ch.ch: residence after divorce or death", "What happens to a family member's permit", "https://www.ch.ch/en/right-to-reside-in-switzerland-after-death-or-divorce"],
    ["ch.ch: unemployment insurance", "Registering with the RAV/ORP if you lose your job", "https://www.ch.ch/en/insurance/unemployment-insurance/"],
    ["ch.ch: working as a foreign national", "Work rules for permit holders", "https://www.ch.ch/en/foreign-nationals-in-switzerland/working-in-switzerland/"],
  ]},
  { group: "Next step: citizenship", items: [
    ["SEM: ordinary naturalisation", "10 years + C permit; which permits count", "https://www.sem.admin.ch/en/ordinary-naturalisation"],
    ["ch.ch: regular naturalisation", "Step-by-step application overview", "https://www.ch.ch/en/regular-naturalisation"],
  ]},
  { group: "Contacts by canton", items: CANTON_CONTACTS.map((c) => [`${c.canton}: ${c.office}`, "Applications, renewals, change of address and canton", c.url] as [string, string, string]) },
];

const PAGE_FAQS: Faq[] = [
  { q: "When can an Indian national get a C permit?", a: "Under Art. 34 FNIA, after at least ten years in Switzerland in total on an L or B permit, with the last five years on a B permit without interruption, provided you are integrated and there are no grounds for revocation. Language: A2 oral and A1 written in the local national language." },
  { q: "Can I get the C permit after five years?", a: "Yes, it is possible. Art. 34 para. 4 FNIA allows a C permit after five uninterrupted years on a B permit if you meet the integration criteria and can communicate well in the local national language. The level for this early C permit is B1 oral and A1 written. Apply to your cantonal migration office." },
  { q: "Do I need permission to change employer on a B permit?", a: "No. Art. 38 FNIA says B permit holders admitted for employment may work anywhere in Switzerland and need no additional authorisation to change jobs. L permit holders can only change jobs for good cause." },
  { q: "What if I move to another canton?", a: "With an L or B permit you must apply for a permit in the new canton before you move. B holders are entitled to move if they are not unemployed and there are no grounds for revocation; C holders if there are no grounds for revocation (Art. 37). You also register with the new commune (Art. 12)." },
  { q: "How long can I stay abroad without losing my permit?", a: "If you leave without deregistering, an L permit expires after three months and a B or C permit after six months. A C permit can be kept for up to four more years if you ask for this before you leave (Art. 61 FNIA)." },
  { q: "Can my spouse and children join me on a B permit?", a: "They may get a B permit if they live with you, you have suitable housing, you do not depend on social assistance, and the spouse can communicate in the local language (A1 oral) or has registered for a language course. Children under 18 have no language requirement. Apply within five years; children over 12 within twelve months (Art. 44, 47)." },
  { q: "What happens to my B permit if I lose my job?", a: "The law does not set a fixed grace period for non-EU nationals. Your permit stays valid until its expiry date, but its renewal depends on its purpose and on the grounds for revocation in Art. 62. Register with the RAV/ORP straight away and speak to your cantonal migration office about your situation." },
];

function Box({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="glass rounded-2xl p-6">
      <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{title}</h2>
      <div className="text-sm space-y-2" style={{ color: "var(--text-2)" }}>{children}</div>
    </section>
  );
}

export default function PermitsPage() {
  return (
    <div>
      <PageHeader
        title="Swiss Residence Permits for Indians"
        subtitle="L, B, C and G permits explained from the Foreign Nationals Act: the 10-year and 5-year routes to a C permit, language levels, family reunification, changing canton and staying abroad."
        badge="📄 Permits & Residency"
        gradient="from-blue-600 to-indigo-600"
        heroImage="/images/cities/gallery/bern-6.webp"
        heroImageAlt="Federal Palace in Bern"
        heroImagePosition="center 40%"
        breadcrumbs={[{ label: "Living in Switzerland", href: "/living" }, { label: "Permits" }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm">

        <Box title="In short">
          <ul className="list-disc pl-5 space-y-1">
            <li>Indians are third-country nationals: your employer must show no suitable Swiss/EU/EFTA candidate was found before you get a work permit (SEM).</li>
            <li><strong>L</strong> = up to 1 year; <strong>B</strong> = more than 1 year, renewable; <strong>C</strong> = settlement, unlimited.</li>
            <li>C permit: after <strong>10 years</strong> (A2 oral / A1 written), or after <strong>5 years</strong> on B with good language skills (B1 oral / A1 written).</li>
            <li>On a B permit you can change employer without extra authorisation. To change canton, you must get a permit from the new canton first.</li>
            <li>Leaving for more than <strong>6 months</strong> without deregistering ends a B or C permit.</li>
          </ul>
        </Box>

        <section>
          <h2 className="text-xl font-bold mb-6" style={{ color: "var(--text)" }}>The four permit types</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {PERMITS.map((p) => (
              <div key={p.code} className={`glass rounded-xl p-5 border ${p.color}`}>
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-2xl font-black ${p.accent}`}>{p.code}</span>
                  <span className="font-bold text-sm" style={{ color: "var(--text)" }}>{p.name}</span>
                </div>
                <div className="space-y-2 text-xs" style={{ color: "var(--text-2)" }}>
                  <div><span className="font-semibold" style={{ color: "var(--text)" }}>Duration:</span> {p.duration}</div>
                  <div><span className="font-semibold" style={{ color: "var(--text)" }}>Rules:</span> {p.rules}</div>
                  <div><span className={`font-semibold ${p.accent}`}>→ Pathway:</span> {p.pathway}</div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs" style={{ color: "var(--text-3)" }}>
            Ci permit holders: ask your cantonal migration office (in Geneva, the OCPM) about your rules. SEM counts time on a Ci permit fully towards naturalisation.
          </p>
        </section>

        <Box title="Step by step: from arrival to C permit">
          <ol className="list-decimal pl-5 space-y-1">
            <li>Your employer applies for the work permit. Once it is approved, you enter Switzerland and register with your commune before you start work (FNIA Art. 12).</li>
            <li>You get your permit card from the canton. Renew it before the expiry date shown on the card; the canton sends you a reminder or tells you how to apply.</li>
            <li>Bring your family: apply within five years, or within 12 months for children over 12 (Art. 47).</li>
            <li>Start learning the local language early. Get a recognised certificate (for example fide) for the level you will need.</li>
            <li>After 5 years on B (early C, B1 oral) or 10 years in total (A2 oral), apply for the C permit at your cantonal migration office.</li>
            <li>After 10 years with a C permit you can apply for naturalisation. See <a href="/living/legal" className={A}>Legal & citizenship</a>.</li>
          </ol>
        </Box>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>Language levels required</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-xs border-collapse" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid var(--border)" }}>
                  {["Purpose", "Oral", "Written"].map((h) => <th key={h} className="text-left py-2 pr-3 font-bold" style={{ color: "var(--text)" }}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {LANG.map(([p, o, w]) => (
                  <tr key={p} style={{ borderBottom: "1px solid var(--border)" }}>
                    <td className="py-2 pr-3" style={{ color: "var(--text)" }}>{p}</td>
                    <td className="py-2 pr-3 text-teal-400 font-semibold">{o}</td>
                    <td className="py-2" style={{ color: "var(--text-2)" }}>{w}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs" style={{ color: "var(--text-3)" }}>
            Source: <a href="https://fide-info.ch/doc/707/fideEN_LanguageSkills.pdf" target="_blank" rel="noopener noreferrer" className={A}>fide language skills overview</a>. The language is the national language spoken where you live. Integration criteria (Art. 58a FNIA): public safety and order, respect for the Constitution&apos;s values, language skills, and participation in working life or education.
          </p>
        </section>

        <Box title="Already living here? Key rules for long-term residents">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Long trips to India:</strong> if you leave without deregistering, a B or C permit expires after six months. If you plan a long stay abroad on a C permit, ask your canton <em>before</em> leaving to keep it for up to four more years (Art. 61).</li>
            <li><strong>Spouse on a C permit:</strong> after five uninterrupted, law-abiding years, a spouse of a C holder can get a C permit if the integration criteria are met (Art. 43 para. 5).</li>
            <li><strong>Moving canton:</strong> on a C permit you may move if there are no grounds for revocation. On a B permit you need to be employed or not unemployed. Apply to the new canton first (Art. 37).</li>
            <li><strong>Divorce or death of the main permit holder:</strong> a family member&apos;s permit does not end automatically. See <a href="https://www.ch.ch/en/right-to-reside-in-switzerland-after-death-or-divorce" target="_blank" rel="noopener noreferrer" className={A}>ch.ch</a>.</li>
            <li><strong>Job loss:</strong> register with the RAV/ORP at once (<a href="https://www.ch.ch/en/insurance/unemployment-insurance/" target="_blank" rel="noopener noreferrer" className={A}>ch.ch</a>) and tell your migration office if they ask you to.</li>
          </ul>
        </Box>

        <Box title="Tips for Indians">
          <ul className="list-disc pl-5 space-y-1">
            <li>Unlike EU citizens, Indians are not covered by free movement. Every permit depends on its purpose and your integration.</li>
            <li>Use the language of your canton (German, French or Italian). An English test does not count.</li>
            <li>Keep copies of your permit decisions and language certificates. You will need them for the C permit and for naturalisation.</li>
          </ul>
        </Box>

        <Box title="Common mistakes to avoid">
          <ul className="list-disc pl-5 space-y-1">
            <li>Moving to another canton before applying for the new canton&apos;s permit.</li>
            <li>Staying in India for more than six months without arranging this with the canton first.</li>
            <li>Waiting too long to bring children over 12 (12-month deadline).</li>
            <li>Assuming the early C permit is automatic. You must apply and prove B1 oral.</li>
          </ul>
        </Box>
      </div>

      <FaqSection faqs={PAGE_FAQS} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-10 text-sm">
        <section>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--text)" }}>Useful resources</h2>
          <div className="space-y-6">
            {RESOURCES.map((g) => (
              <div key={g.group}>
                <h3 className="font-bold mb-2" style={{ color: "var(--text)" }}>{g.group}</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {g.items.map(([n, d, u]) => (
                    <a key={u} href={u} target="_blank" rel="noopener noreferrer" className="glass rounded-xl p-4 block hover:border-orange-500/40 transition-colors">
                      <div className="text-sm font-semibold" style={{ color: "var(--text)" }}>{n} ↗</div>
                      <div className="text-xs mt-1" style={{ color: "var(--text-2)" }}>{d}</div>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="glass rounded-2xl p-6">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>Official sources</h2>
          <ul className="list-disc pl-5 space-y-1 text-xs" style={{ color: "var(--text-2)" }}>
            <li><a href={FED} target="_blank" rel="noopener noreferrer" className={A}>Foreign Nationals and Integration Act, SR 142.20 (Art. 12, 32–38, 43, 44, 47, 58a, 61)</a></li>
            <li><a href="https://fide-info.ch/doc/707/fideEN_LanguageSkills.pdf" target="_blank" rel="noopener noreferrer" className={A}>fide: Language skills in residence, settlement and citizenship law</a></li>
            <li><a href="https://www.sem.admin.ch/en/ordinary-naturalisation" target="_blank" rel="noopener noreferrer" className={A}>SEM: Ordinary naturalisation</a></li>
            <li><a href="https://www.sem.admin.ch/en/basis-for-admission-to-the-swiss-employment-market" target="_blank" rel="noopener noreferrer" className={A}>SEM: Basis for admission to the Swiss employment market</a></li>
            <li><a href="https://www.ch.ch/en/foreign-nationals-in-switzerland/living-in-switzerland/family-reunification/" target="_blank" rel="noopener noreferrer" className={A}>ch.ch: Family reunification</a></li>
          </ul>
          <p className="mt-3 text-xs" style={{ color: "var(--text-3)" }}>Information checked 28 November 2026. Cantonal practice can differ, so always confirm with your cantonal migration office.</p>
        </section>

        <section>
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>Related guides</h2>
          <div className="flex flex-wrap gap-2">
            {[["Legal & citizenship", "/living/legal"], ["Taxes", "/living/taxes"], ["Pension", "/living/pension"], ["Family", "/living/family"], ["First 30 days", "/living/first-30-days"], ["Housing", "/living/housing"]].map(([l, h]) => (
              <a key={h} href={h} className="glass rounded-lg px-3 py-1.5 text-xs font-semibold" style={{ color: "var(--in)" }}>{l}</a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
