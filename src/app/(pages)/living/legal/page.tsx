/*
 * Sources (checked 28 November 2026):
 * - SEM ordinary naturalisation: https://www.sem.admin.ch/en/ordinary-naturalisation
 * - SEM becoming a Swiss citizen: https://www.sem.admin.ch/en/becoming-a-swiss-citizen
 * - ch.ch regular naturalisation: https://www.ch.ch/en/regular-naturalisation
 * - Language levels (fide/SEM): https://fide-info.ch/doc/707/fideEN_LanguageSkills.pdf
 * - Embassy of India Bern, OCI instructions: https://www.indembassybern.gov.in/content/General-Instructions-for-New-OCI-Registration.pdf
 * - VFS Switzerland surrender/renunciation checklist:
 *   https://www.vfsglobal.com/one-pager/india/switzerland/consular-services/pdf/Print-Surrender-of-Indian-Passport-Renunciation-of-Indian-Nationality-Checklist-July-2025.pdf
 * - Swiss Civil Procedure Code (SR 272) Art. 113: https://www.fedlex.admin.ch/eli/cc/2010/262/en
 * - ch.ch labour disputes: https://www.ch.ch/en/labour-disputes
 * - ch.ch rental agreements: https://www.ch.ch/en/housing/rent/rental-and-leasing-agreements/
 */
import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";

export const metadata: Metadata = {
  title: "Swiss Citizenship, OCI and Legal Help for Indians in Switzerland",
  description: "Swiss naturalisation for Indians (10 years, C permit, B1/A2), surrendering your Indian passport, OCI from Bern, and free conciliation for tenancy and job disputes.",
  keywords: ["Swiss naturalisation Indian", "Swiss citizenship 10 years C permit", "surrender Indian passport Switzerland", "OCI Switzerland Bern VFS", "free legal advice Switzerland", "Schlichtungsbehörde tenancy dispute", "labour dispute Switzerland"],
  alternates: { canonical: "https://indiaspora.ch/living/legal" },
};

const A = "text-slate-300 underline hover:text-white";

const RESOURCES: { group: string; items: [string, string, string][] }[] = [
  { group: "Swiss citizenship", items: [
    ["SEM: ordinary naturalisation", "Federal requirements and which permits count", "https://www.sem.admin.ch/en/ordinary-naturalisation"],
    ["SEM: becoming a Swiss citizen", "Overview of ordinary and simplified naturalisation", "https://www.sem.admin.ch/en/becoming-a-swiss-citizen"],
    ["ch.ch: regular naturalisation", "Plain-language steps and where to apply", "https://www.ch.ch/en/regular-naturalisation"],
    ["Swiss Citizenship Act (SR 141.0)", "The federal law", "https://www.fedlex.admin.ch/eli/cc/2016/404/en"],
    ["fide language levels", "B1 oral / A2 written and recognised tests", "https://fide-info.ch/doc/707/fideEN_LanguageSkills.pdf"],
  ]},
  { group: "Indian documents", items: [
    ["Embassy of India, Bern", "Consular services, notices and forms", "https://www.indembassybern.gov.in"],
    ["OCI instructions (Embassy Bern)", "Document list for new OCI after naturalisation", "https://www.indembassybern.gov.in/content/General-Instructions-for-New-OCI-Registration.pdf"],
    ["OCI online portal", "Fill in the OCI application", "https://ociservices.gov.in"],
    ["VFS Global Switzerland (India)", "Submission centre for OCI, passport and consular services", "https://www.vfsglobal.com/one-pager/india/switzerland/"],
    ["Surrender / renunciation checklist", "VFS checklist for surrendering an Indian passport", "https://www.vfsglobal.com/one-pager/india/switzerland/consular-services/pdf/Print-Surrender-of-Indian-Passport-Renunciation-of-Indian-Nationality-Checklist-July-2025.pdf"],
    ["Passport Seva", "Indian passport services", "https://www.passportindia.gov.in"],
  ]},
  { group: "Disputes & legal help", items: [
    ["ch.ch: labour disputes", "Steps and contacts if you have a problem at work", "https://www.ch.ch/en/labour-disputes"],
    ["ch.ch: rental agreements", "Tenants' rights and the conciliation authority", "https://www.ch.ch/en/housing/rent/rental-and-leasing-agreements/"],
    ["Civil Procedure Code (SR 272)", "Art. 113: no court costs in tenancy and many job disputes at conciliation", "https://www.fedlex.admin.ch/eli/cc/2010/262/en"],
    ["Swiss Tenants' Association", "Advice for members on rent and leases", "https://www.mieterverband.ch"],
    ["Stiftung für Konsumentenschutz", "Consumer protection advice", "https://www.konsumentenschutz.ch"],
    ["Zürcher Anwaltsverband", "Zurich Bar Association, incl. legal information services", "https://www.zav.ch"],
    ["Zurich courts", "Courts and conciliation offices in canton Zurich", "https://www.gerichte-zh.ch"],
  ]},
  { group: "Swiss records", items: [
    ["Swiss criminal record extract", "Order your Strafregisterauszug online", "https://www.e-service.admin.ch/crex/cms/content/strafregister/strafregister_de"],
  ]},
];

const PAGE_FAQS: Faq[] = [
  { q: "When can I apply for Swiss citizenship?", a: "According to SEM, after you have lived in Switzerland for ten years and hold a C permit. Years between ages 8 and 18 count double, but you must have actually lived here for at least six years. Cantons also require two to five years of residence in the canton and commune." },
  { q: "Which permits count towards the ten years?", a: "SEM: time on a B or C permit, a legitimation card or a Ci permit counts fully; time on an F permit counts half; time in the asylum procedure (N) or on an L permit does not count." },
  { q: "What language level do I need?", a: "At least B1 oral and A2 written in a national language, according to the fide/SEM overview. Cantons may ask for more." },
  { q: "Do I have to give up my Indian passport?", a: "India does not allow dual citizenship. After you become Swiss, you must surrender your Indian passport and get a surrender certificate through the Embassy of India in Bern (via VFS). You need the cancelled passport and the surrender certificate to apply for OCI." },
  { q: "Can my Swiss-born children get OCI?", a: "OCI is for foreign citizens of Indian origin. Apply online at ociservices.gov.in and submit the documents to VFS Global in Bern. For minors, both parents must sign the application and give their consent (Embassy of India, Bern)." },
  { q: "Does going to conciliation cost money?", a: "Under Art. 113 of the Civil Procedure Code, no court costs are charged at conciliation for disputes about renting a home or business premises, or about an employment contract with a value up to CHF 30,000. No party costs are awarded at conciliation." },
  { q: "My landlord gave me notice. What can I do?", a: "According to ch.ch, you have 30 days to contest the termination at your commune's conciliation authority." },
];

function Box({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="glass rounded-2xl p-6">
      <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{title}</h2>
      <div className="text-sm space-y-2" style={{ color: "var(--text-2)" }}>{children}</div>
    </section>
  );
}

export default function LegalPage() {
  return (
    <div>
      <PageHeader
        title="Legal, Citizenship & Indian Documents"
        subtitle="Swiss naturalisation, surrendering your Indian passport, OCI for you and your children, and where to get low-cost help with rent and job disputes."
        badge="Legal Guide"
        gradient="from-slate-500 to-gray-600"
        heroImage="/images/heroes/living-legal.webp"
        heroImageAlt="Legal services for Indians in Switzerland"
        heroImagePosition="center 35%"
        breadcrumbs={[{ label: "Living in Switzerland", href: "/living" }, { label: "Legal & Citizenship" }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm">
        <Box title="In short">
          <ul className="list-disc pl-5 space-y-1">
            <li>Swiss citizenship: <strong>10 years</strong> of residence and a <strong>C permit</strong>. Language <strong>B1 oral / A2 written</strong> (fide).</li>
            <li>Cantons and communes run the procedure. SEM issues the federal naturalisation permit.</li>
            <li>India has no dual citizenship: after naturalising, surrender your Indian passport through the Embassy in Bern / VFS, then apply for <strong>OCI</strong>.</li>
            <li>Tenancy and job disputes go first to a conciliation authority. It charges no court costs for housing disputes, or for job disputes up to CHF 30,000 (CPC Art. 113).</li>
            <li>For permits (L/B/C), see <a href="/living/permits" className={A}>our permits guide</a>.</li>
          </ul>
        </Box>

        <Box title="Step by step: becoming Swiss">
          <ol className="list-decimal pl-5 space-y-1">
            <li>Check that you have 10 years of counting residence (B, C or Ci fully; L does not count) and a C permit.</li>
            <li>Check the canton and commune residence period (two to five years, depending on the canton).</li>
            <li>Get a recognised language certificate (B1 oral, A2 written, or higher if your canton asks for it).</li>
            <li>Apply to your canton or commune. Expect an assessment of your integration and familiarity with Swiss life.</li>
            <li>After you receive Swiss citizenship: surrender your Indian passport and get the surrender certificate, then apply for OCI.</li>
          </ol>
        </Box>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>Which years count towards naturalisation</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-xs border-collapse" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead><tr style={{ borderBottom: "2px solid var(--border)" }}>
                {["Status", "Counts"].map((h) => <th key={h} className="text-left py-2 pr-3 font-bold" style={{ color: "var(--text)" }}>{h}</th>)}
              </tr></thead>
              <tbody>
                {[["B permit, C permit, Ci permit, legitimation card", "Fully"], ["F permit (temporary admission)", "Half"], ["L permit, N (asylum procedure)", "Not at all"], ["Years aged 8–18", "Double (min. 6 actual years)"]].map(([s, c]) => (
                  <tr key={s} style={{ borderBottom: "1px solid var(--border)" }}>
                    <td className="py-2 pr-3" style={{ color: "var(--text)" }}>{s}</td>
                    <td className="py-2 text-teal-400 font-semibold">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs" style={{ color: "var(--text-3)" }}>Source: <a href="https://www.sem.admin.ch/en/ordinary-naturalisation" target="_blank" rel="noopener noreferrer" className={A}>SEM, ordinary naturalisation</a>.</p>
        </section>

        <Box title="Indian passport surrender and OCI">
          <p>The Embassy of India in Bern says OCI applications for naturalised former Indians need: your Swiss or foreign passport, the <strong>cancelled/surrendered Indian passport</strong> with the <strong>surrender certificate</strong>, the renunciation certificate, and your naturalisation certificate (Einbürgerungsurkunde / Bürgerrechtsnachweis). You fill in the form at <a href="https://ociservices.gov.in" target="_blank" rel="noopener noreferrer" className={A}>ociservices.gov.in</a> and submit it to VFS Global, Weststrasse 2, 3005 Bern. OCI payments go only through the VFS bank account. If you hold an Indian Voter ID or ration card, you must surrender it and give an undertaking with the application.</p>
          <p>For <strong>minors</strong>, both parents must sign the application and give consent. Attach the parents&apos; passports, residence permits and marriage certificate.</p>
          <p className="text-xs" style={{ color: "var(--text-3)" }}>Fees and processing times change. Check the <a href="https://www.indembassybern.gov.in" target="_blank" rel="noopener noreferrer" className={A}>Embassy</a> and the <a href="https://www.vfsglobal.com/one-pager/india/switzerland/consular-services/pdf/Print-Surrender-of-Indian-Passport-Renunciation-of-Indian-Nationality-Checklist-July-2025.pdf" target="_blank" rel="noopener noreferrer" className={A}>VFS surrender checklist</a> before you apply.</p>
        </Box>

        <Box title="Low-cost help with disputes">
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Rent:</strong> contact your commune&apos;s conciliation authority (Schlichtungsbehörde / autorité de conciliation). To contest a termination, you have 30 days (<a href="https://www.ch.ch/en/housing/rent/rental-and-leasing-agreements/" target="_blank" rel="noopener noreferrer" className={A}>ch.ch</a>). The Swiss Tenants&apos; Association advises its members.</li>
            <li><strong>Work:</strong> raise the problem with your employer in writing first. If that fails, you normally go first to the conciliation authority (CPC Art. 197), then to the labour court (<a href="https://www.ch.ch/en/labour-disputes" target="_blank" rel="noopener noreferrer" className={A}>ch.ch</a>).</li>
            <li><strong>Costs:</strong> no court costs at conciliation for housing disputes, or for job disputes up to CHF 30,000. If you cannot afford a lawyer, ask about cantonal legal aid (CPC Art. 117 ff.).</li>
          </ul>
        </Box>

        <Box title="Already living here?">
          <ul className="list-disc pl-5 space-y-1">
            <li>Long-term residents: keep the dates of all your permits. You must show your residence history for naturalisation.</li>
            <li>If your children were born in Switzerland, their years aged 8–18 count double.</li>
            <li>After naturalising, the OCI document list asks you to surrender any Indian Voter ID or ration card.</li>
          </ul>
        </Box>

        <Box title="Common mistakes to avoid">
          <ul className="list-disc pl-5 space-y-1">
            <li>Counting L permit years towards citizenship (they do not count).</li>
            <li>Travelling on your Indian passport after becoming Swiss. Your Indian citizenship ends, so surrender the passport.</li>
            <li>Missing the 30-day deadline to contest a rental termination.</li>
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
                    <a key={u} href={u} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-xl p-4 block">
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
            <li><a href="https://www.sem.admin.ch/en/ordinary-naturalisation" target="_blank" rel="noopener noreferrer" className={A}>SEM: Ordinary naturalisation</a></li>
            <li><a href="https://fide-info.ch/doc/707/fideEN_LanguageSkills.pdf" target="_blank" rel="noopener noreferrer" className={A}>fide: Language skills in residence, settlement and citizenship law</a></li>
            <li><a href="https://www.indembassybern.gov.in/content/General-Instructions-for-New-OCI-Registration.pdf" target="_blank" rel="noopener noreferrer" className={A}>Embassy of India Bern: General instructions for new OCI registration</a></li>
            <li><a href="https://www.fedlex.admin.ch/eli/cc/2010/262/en" target="_blank" rel="noopener noreferrer" className={A}>Civil Procedure Code, SR 272, Art. 113</a></li>
            <li><a href="https://www.ch.ch/en/labour-disputes" target="_blank" rel="noopener noreferrer" className={A}>ch.ch: Labour disputes</a> · <a href="https://www.ch.ch/en/housing/rent/rental-and-leasing-agreements/" target="_blank" rel="noopener noreferrer" className={A}>ch.ch: Rental agreements</a></li>
          </ul>
          <p className="mt-3 text-xs" style={{ color: "var(--text-3)" }}>Information checked 28 November 2026. This page is general information, not legal advice.</p>
        </section>

        <section>
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>Related guides</h2>
          <div className="flex flex-wrap gap-2">
            {[["Permits", "/living/permits"], ["Indian passport renewal", "/living/indian-passport-renewal-switzerland"], ["Housing", "/living/housing"], ["Taxes", "/living/taxes"], ["Family", "/living/family"]].map(([l, h]) => (
              <a key={h} href={h} className="glass rounded-lg px-3 py-1.5 text-xs font-semibold" style={{ color: "var(--in)" }}>{l}</a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
