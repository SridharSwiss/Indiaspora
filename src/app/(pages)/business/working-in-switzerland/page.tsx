/*
 * Sources (checked 5 December 2026):
 * - SEM, admission to the Swiss labour market (third-country nationals: priority for Swiss/EU/EFTA, managers/specialists/qualified workers,
 *   customary salary and working conditions, contract signed conditional on permit, annual quotas, suitable accommodation):
 *   https://www.sem.admin.ch/en/basis-for-admission-to-the-swiss-employment-market
 * - SEM press release 19 Nov 2025, 2026 quotas (4,500 B + 4,000 L = 8,500): https://www.sem.admin.ch/en/newnsb/7HwBjdg5HpBA
 * - FSO via admin.ch, Swiss Earnings Structure Survey 2024 (median CHF 7,024 gross per month, full-time; published 25 Nov 2025):
 *   https://www.admin.ch/en/newnsb/CzozNgBTCJOrNyvwsItyp
 * - FSO Salarium calculator: https://www.salarium.bfs.admin.ch/
 * - Canton of Geneva minimum wage CHF 24.59/hour gross from 1 Jan 2026: https://www.ge.ch/c/calculette-salaire-minimum
 * - ch.ch, termination (notice 1 month in 1st year, 2 months years 2-9, 3 months from year 10, end of month, unless contract says otherwise):
 *   https://www.ch.ch/en/work/termination-or-dismissal/
 * - ch.ch, probation period (7 days' notice; first month by default): https://www.ch.ch/en/work/contract--reference--probation-period/probation-period/
 * - ch.ch, holidays (at least 4 weeks; 5 weeks up to age 20): https://www.ch.ch/en/work/working-hours/vacation--public-holidays-and-absences-from-work/
 * - SECO, maximum working hours (45 h industrial, office, technical, large retail; 50 h others; 25% supplement for statutory overtime):
 *   https://www.seco.admin.ch/en/posting-regulation-of-working-hours
 * - KMU portal, unemployment insurance (2.2% split 1.1%/1.1% up to CHF 148,200): https://www.kmu.admin.ch/en/unemployment-insurance-alv
 * - ch.ch, unemployment insurance (12 months' contributions in last 2 years; B or C permit to claim; L permit up to 6 months job search;
 *   register with RAV as soon as possible): https://www.ch.ch/en/insurance/unemployment-insurance/
 * - arbeit.swiss, financial (70% or 80% of insured earnings; 80% if children under 25, insured salary up to CHF 3,797, or disability):
 *   https://www.arbeit.swiss/secoalv/en/home/menue/stellensuchende/arbeitslos-was-tun-/finanzielles.html
 * - arbeit.swiss, first steps (start search on notice, at latest last 3 months; keep proof; Job-Room):
 *   https://www.arbeit.swiss/secoalv/en/home/menue/stellensuchende/arbeitslos-was-tun-/erste-schritte.html
 */
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import KeyFacts from "@/components/guide/KeyFacts";
import HowToSchema from "@/components/guide/HowToSchema";
import RelatedGuides from "@/components/guide/RelatedGuides";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import { rich } from "@/lib/i18n/rich";

const S = {
  sem: "https://www.sem.admin.ch/en/basis-for-admission-to-the-swiss-employment-market",
  quota: "https://www.sem.admin.ch/en/newnsb/7HwBjdg5HpBA",
  wage: "https://www.admin.ch/en/newnsb/CzozNgBTCJOrNyvwsItyp",
  salarium: "https://www.salarium.bfs.admin.ch/",
  geMin: "https://www.ge.ch/c/calculette-salaire-minimum",
  notice: "https://www.ch.ch/en/work/termination-or-dismissal/",
  probation: "https://www.ch.ch/en/work/contract--reference--probation-period/probation-period/",
  holidays: "https://www.ch.ch/en/work/working-hours/vacation--public-holidays-and-absences-from-work/",
  hours: "https://www.seco.admin.ch/en/posting-regulation-of-working-hours",
  alv: "https://www.kmu.admin.ch/en/unemployment-insurance-alv",
  ui: "https://www.ch.ch/en/insurance/unemployment-insurance/",
  benefit: "https://www.arbeit.swiss/secoalv/en/home/menue/stellensuchende/arbeitslos-was-tun-/finanzielles.html",
  first: "https://www.arbeit.swiss/secoalv/en/home/menue/stellensuchende/arbeitslos-was-tun-/erste-schritte.html",
};

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Working in Switzerland as an Indian"),
    description: tr("Work permits and quotas for Indian nationals, contracts, notice periods, holidays, salaries from official statistics and unemployment insurance (RAV)."),
    alternates: await seoAlternates("/business/working-in-switzerland"),
  };
}

const A = "hover:underline";

const STEPS = [
  { name: "Find an employer willing to sponsor you", text: "As an Indian national you need a concrete job offer; the employer applies for your permit.", url: S.sem },
  { name: "Sign a conditional contract", text: "The employer submits a contract signed by both sides that applies only if the work permit is granted.", url: S.sem },
  { name: "Employer applies to the canton", text: "The employer proves its search for Swiss and EU/EFTA candidates, and sends the contract and your qualifications. The canton and SEM decide; quotas apply.", url: S.sem },
  { name: "Get your visa and register", text: "After approval, apply for the entry visa at the Swiss representation in India, then register with your commune when you arrive.", url: S.sem },
];

const FAQS: Faq[] = [
  { q: "Can I come to Switzerland to look for a job on an Indian passport?", a: "A work permit is only granted for a specific job: your employer applies for it. Indian nationals are admitted only as managers, specialists or qualified workers, and only if no suitable Swiss or EU/EFTA candidate was found." },
  { q: "How many work permits are there for non-EU nationals?", a: "For 2026 the Federal Council kept the quota at 8,500: 4,500 B permits and 4,000 L permits for workers from non-EU/EFTA countries." },
  { q: "Is there a national minimum wage?", a: "No. Some cantons set one; Geneva's is CHF 24.59 per hour gross in 2026. For permits, salaries must match what is customary for the place, occupation and sector." },
  { q: "What is a normal salary in Switzerland?", a: "The Federal Statistical Office reports a median gross wage of CHF 7,024 per month for a full-time job in 2024. Use its Salarium calculator to estimate the range for your occupation, region and age." },
  { q: "How much notice do I have to give?", a: "Unless your contract says otherwise: one month in the first year, two months from the second to the ninth year, and three months after that, always to the end of a month. During probation it is seven days." },
  { q: "How many holidays do I get?", a: "At least four weeks a year, and five weeks up to age 20. Many contracts give more." },
  { q: "Am I covered by unemployment insurance?", a: "Employees pay 1.1% of salary (employers another 1.1%) up to CHF 148,200 a year. To claim, you need at least 12 months of contributions in the last two years and a B or C permit." },
  { q: "What happens to my permit if I lose my job?", a: "Register with the RAV as soon as possible and keep proof of your job search. Your permit stays valid until it expires, but renewal is decided by the canton. See our permits guide for details." },
];

export default async function WorkingInSwitzerlandPage() {
  const tr = await getTr();
  const b = (c: React.ReactNode) => <strong style={{ color: "var(--text)" }}>{c}</strong>;
  const ext = (u: string) => (c: React.ReactNode) => <a href={u} target="_blank" rel="noopener noreferrer" className={A} style={{ color: "var(--in)" }}>{c}</a>;
  const th = "text-left py-2 pr-3 font-bold";
  return (
    <div>
      <HowToSchema name="How Indian nationals get a Swiss work permit" steps={STEPS} />
      <PageHeader
        title={tr("Working in Switzerland")}
        subtitle={tr("Work permits for Indian nationals, your rights as an employee, salaries from official statistics, and what to do if you lose your job.")}
        badge={tr("Work & Business")}
        gradient="from-teal-600 to-cyan-600"
        heroImage="/images/heroes/business-working.webp"
        heroImageAlt={tr("Working in Switzerland")}
        breadcrumbs={[{ label: tr("Business"), href: tr.href("/business") }, { label: tr("Working in Switzerland") }]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("To work in Switzerland as an Indian national, you need a job offer from a Swiss employer, who applies for your permit and must show that no suitable Swiss or EU/EFTA candidate was available. Once you are here, Swiss labour law gives you at least four weeks' holiday, clear notice periods and unemployment insurance.")}</p>

        <KeyFacts checked="2026-12-05" facts={[
          { text: "Non-EU/EFTA quota for 2026: <b>8,500</b> permits (4,500 B and 4,000 L).", source: S.quota },
          { text: "Only managers, specialists and other qualified workers are admitted, usually with a degree and several years of experience.", source: S.sem },
          { text: "Median gross wage, full-time, 2024: <b>CHF 7,024</b> per month.", source: S.wage },
          { text: "Geneva minimum wage 2026: <b>CHF 24.59</b> per hour gross.", source: S.geMin },
          { text: "At least <b>four weeks</b> of paid holiday per year (five up to age 20).", source: S.holidays },
          { text: "Unemployment insurance: <b>1.1%</b> from you and 1.1% from your employer, on salary up to CHF 148,200.", source: S.alv },
        ]} />

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Getting a work permit: step by step")}</h2>
          <ol className="glass rounded-2xl p-6 space-y-2 list-decimal list-inside">
            {STEPS.map((s) => <li key={s.name}><strong style={{ color: "var(--text)" }}>{tr(s.name)}:</strong> {tr(s.text)}</li>)}
          </ol>
          <div className="glass rounded-2xl p-6 mt-4 space-y-2">
            <p className="font-semibold" style={{ color: "var(--text)" }}>{tr("What SEM checks for non-EU workers")}</p>
            <ul className="list-disc list-inside space-y-1">
              {["Priority: no suitable candidate from Switzerland or the EU/EFTA could be found.",
                "Qualifications: managers, specialists or other qualified workers; adaptability, language skills and age are also considered.",
                "Salary and conditions: customary for the place, occupation and sector, including any collective agreement.",
                "Quotas: first permits count against the yearly limits set by the Federal Council.",
                "Suitable accommodation must be available."].map((t) => <li key={t}>{tr(t)}</li>)}
            </ul>
            <p className="text-xs">{rich(tr("Source: <link>SEM, admission to the Swiss labour market</link>. Exceptions exist, for example for intra-company transfers and some graduates of Swiss universities."), { link: ext(S.sem) })}</p>
          </div>
          <p className="mt-3">{rich(tr("Which permit you get (L or B), renewals and the path to a C permit are explained in our <link>permits guide</link>."), { link: (c) => <Link href={tr.href("/living/permits")} style={{ color: "var(--in)" }}>{c}</Link> })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Your contract and rights")}</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-sm" style={{ borderCollapse: "collapse" }}>
              <thead><tr style={{ borderBottom: "2px solid var(--border)", color: "var(--text)" }}><th className={th}>{tr("Topic")}</th><th className={th}>{tr("The legal default")}</th><th className={th}>{tr("Source")}</th></tr></thead>
              <tbody>
                {[["Probation period", "The first month by default; either side can end the contract with seven days' notice.", S.probation],
                  ["Notice period", "1 month in the first year, 2 months in years 2 to 9, 3 months from year 10, to the end of a month, unless the contract says otherwise.", S.notice],
                  ["Holidays", "At least 4 weeks a year (5 weeks up to age 20); at least two weeks must be taken together.", S.holidays],
                  ["Maximum working week", "45 hours for industrial, office, technical and large-retail staff; 50 hours for others.", S.hours],
                  ["Statutory overtime", "Paid with at least a 25% supplement, or time off if you agree.", S.hours]].map(([t, d, u]) => (
                  <tr key={t} style={{ borderBottom: "1px solid var(--border)" }}>
                    <td className="py-2 pr-3" style={{ color: "var(--text)" }}>{tr(t)}</td><td className="py-2 pr-3">{tr(d)}</td>
                    <td className="py-2 pr-3 text-xs"><a href={u} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>{new URL(u).hostname.replace(/^www\./, "")}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs">{tr("Your contract or a collective employment agreement (GAV/CCT) can give you better terms. Read it before you sign, and keep a copy.")}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Salaries: use official figures")}</h2>
          <div className="glass rounded-2xl p-6 space-y-2">
            <p>{rich(tr("The Federal Statistical Office's earnings survey puts the <b>median gross wage at CHF 7,024 per month</b> for a full-time job in 2024: half of employees earn more, half less. See the <link>FSO release</link>."), { b, link: ext(S.wage) })}</p>
            <p>{rich(tr("To check an offer, use the FSO's free <link>Salarium calculator</link>: choose your sector, region, occupation, age and education to see a typical range. If you receive a 13th salary, count it in the yearly total."), { link: ext(S.salarium) })}</p>
            <p>{rich(tr("There is no national minimum wage, but some cantons have one. Geneva's is CHF 24.59 per hour gross from 1 January 2026 (<link>ge.ch</link>)."), { link: ext(S.geMin) })}</p>
            <p>{rich(tr("Tax at source, pension and other deductions are explained in our <link>taxes</link> and <link2>pension</link2> guides."), { link: (c) => <Link href={tr.href("/living/taxes")} style={{ color: "var(--in)" }}>{c}</Link>, link2: (c) => <Link href={tr.href("/living/pension")} style={{ color: "var(--in)" }}>{c}</Link> })}</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("If you lose your job: unemployment insurance and the RAV")}</h2>
          <ol className="glass rounded-2xl p-6 space-y-2 list-decimal list-inside">
            <li>{tr("Start looking as soon as you receive notice, and at the latest in the last three months of your contract. Keep proof of every application.")}</li>
            <li>{tr("Register with the regional employment centre (RAV / ORP) and an unemployment insurance fund as soon as possible, and no later than the first day you want benefits.")}</li>
            <li>{tr("Ask your employer for a reference (Arbeitszeugnis / certificat de travail).")}</li>
            <li>{tr("Tell your cantonal migration office if it asks, and check what your situation means for your permit renewal.")}</li>
          </ol>
          <div style={{ overflowX: "auto" }} className="mt-4">
            <table className="w-full text-sm" style={{ borderCollapse: "collapse" }}>
              <thead><tr style={{ borderBottom: "2px solid var(--border)", color: "var(--text)" }}><th className={th}>{tr("Question")}</th><th className={th}>{tr("Answer")}</th></tr></thead>
              <tbody>
                {[["Who can claim?", "Employees with at least 12 months of contributions in the last 2 years. Non-Swiss workers need a B or C permit."],
                  ["How much?", "70% of insured earnings, or 80% if you support children under 25, earn up to CHF 3,797, or have a disability."],
                  ["For how long?", "Depending on contributions and age; for example 400 daily allowances for ages 25 to 55 with 18 to 24 months of contributions."],
                  ["L permit holders?", "They may stay up to six months to look for work, with a special permit."]].map(([q, a]) => (
                  <tr key={q} style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3" style={{ color: "var(--text)" }}>{tr(q)}</td><td className="py-2 pr-3">{tr(a)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs">{rich(tr("Sources: <link>ch.ch, unemployment insurance</link>, <link2>arbeit.swiss, financial support</link2>, <link3>arbeit.swiss, first steps</link3>."), { link: ext(S.ui), link2: ext(S.benefit), link3: ext(S.first) })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Checklist before you start")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-1 list-disc list-inside">
            {["Signed contract stating salary, hours, holidays, notice period and probation",
              "Approved work permit and entry visa",
              "Degree certificates and work references, with translations if needed",
              "Registration with your commune within the deadline after arrival",
              "Health insurance (Krankenkasse) within three months",
              "Swiss bank account for your salary"].map((d) => <li key={d}>{tr(d)}</li>)}
          </ul>
          <p className="mt-3">{rich(tr("Looking for openings? See our <link>jobs and careers guide</link> and <link2>business networking</link2>."), { link: (c) => <Link href={tr.href("/business/jobs")} style={{ color: "var(--in)" }}>{c}</Link>, link2: (c) => <Link href={tr.href("/business/networking")} style={{ color: "var(--in)" }}>{c}</Link> })}</p>
        </section>
      </div>

      <FaqSection faqs={FAQS.map((f) => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.q.startsWith("What happens to my permit") ? [{ label: tr("Permits guide"), href: "/living/permits" }] : undefined }))} />
      <RelatedGuides paths={["/business/jobs", "/living/permits", "/living/taxes", "/living/pension", "/business/networking", "/living/first-30-days"]} />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 text-sm">
        <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Sources")}</h2>
        <ul className="space-y-1 list-disc list-inside" style={{ color: "var(--text-2)" }}>
          {Object.values(S).map((u) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className={A}>{u.replace(/^https:\/\/(www\.)?/, "").slice(0, 80)}</a></li>)}
        </ul>
      </section>
    </div>
  );
}
