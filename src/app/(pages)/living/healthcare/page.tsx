import OrgLogo from "@/components/ui/OrgLogo";
import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";

export const metadata: Metadata = {
  title: "Best Health Insurance Switzerland Expat Family",
  description: "Best health insurance Switzerland expat family Zurich — compare Krankenkasse for Indians, franchise options, Helsana, CSS, Swica, Concordia family plans reviewed.",
  keywords: [
    "best health insurance Switzerland family",
    "health insurance comparison expat Zurich",
    "Krankenkasse India Switzerland",
    "Swiss health insurance Indian expat",
    "health insurance Switzerland family plan",
    "Grundversicherung expat Switzerland",
    "Swiss Krankenkasse best rates 2027",
    "health insurance premiums 2027 Switzerland",
    "health insurance franchise Switzerland expat",
  ] as string[],
  openGraph: {
    title: "Best Health Insurance Switzerland for Indian Expat Families",
    description: "Compare the best Krankenkasse (health insurance) options in Switzerland for Indian expat families in Zurich — franchise levels, insurer ratings, family plans, and how to switch.",
  },
};

const SEO_INTRO = "Choosing the best health insurance in Switzerland as an Indian expat family in Zurich means comparing Krankenkasse premiums across insurers like Helsana, CSS, Swica, and Concordia — premiums vary by up to 30% for identical coverage. All residents must enrol in Swiss Grundversicherung (LAMal/KVG) within 3 months of arrival, backdated to the arrival date, and families benefit from significantly lower children's premiums. Use the official FOPH calculator at priminfo.admin.ch to compare health insurance options across all approved Swiss insurers side by side."

const insurers = [
  { name: "CSS", url: "https://www.css.ch/en/private-customers.html", note: "One of the largest insurers; good English support and online tools." },
  { name: "Helsana", url: "https://www.helsana.ch/en/individuals.html", note: "Wide network; strong supplementary (Zusatzversicherung) plans." },
  { name: "Swica", url: "https://www.swica.ch/en", note: "Consistently highly rated for customer service and digital experience." },
  { name: "Sanitas", url: "https://www.sanitas.com/en/private-customers.html", note: "Good digital app; popular among younger expats." },
  { name: "Assura", url: "https://www.assura.ch", note: "Often the lowest premiums; more limited network. Good for healthy adults." },
  { name: "Concordia", url: "https://www.concordia.ch", note: "Cooperative model; good value for families with children." },
];

const models = [
  { name: "Standard", desc: "Free choice of any doctor or specialist in Switzerland. Highest premium but maximum flexibility." },
  { name: "HMO", desc: "Must use a specific group practice as your first point of contact (gatekeeper). Lower premium — savings of 15–25%." },
  { name: "Telmed", desc: "Call a medical advice hotline first before seeing a doctor. Moderate savings of 10–20%." },
  { name: "Family Doctor (Hausarzt)", desc: "Register with a GP who coordinates your care and refers you to specialists. Good savings and continuity of care." },
];

const PAGE_FAQS: Faq[] = [
  { q: "Is health insurance mandatory in Switzerland?", a: "Yes. Every resident must have basic insurance (KVG/LAMal), and insurers must accept everyone with no health check. Source: BAG (Federal Office of Public Health) FAQ.", links: [{ label: "BAG FAQ", href: "https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" }] },
  { q: "How much will health insurance cost in 2027?", a: "The average is CHF 412 a month (+5%). Adults average CHF 487.60 and children CHF 128.10; premiums vary by canton, insurer and model. Source: BAG press release, 29 Sep 2026.", links: [{ label: "BAG press release", href: "https://www.bag.admin.ch/de/newnsb/BfuGvedj0OOX" }] },
  { q: "What franchise (deductible) can I choose?", a: "Adults choose between CHF 300 and 2,500; children between CHF 0 and 600. After the franchise you pay 10% of costs, up to CHF 700 a year (CHF 350 for children). Source: BAG FAQ.", links: [{ label: "BAG FAQ", href: "https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" }] },
  { q: "What is the deadline to change health insurer?", a: "Your cancellation must reach your insurer by 30 November to switch on 1 January. Source: BAG FAQ.", links: [{ label: "BAG FAQ", href: "https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" }] },
  { q: "How do I compare premiums officially?", a: "Use the FOPH premium calculator at priminfo.admin.ch.", links: [{ label: "priminfo.admin.ch", href: "https://www.priminfo.admin.ch/en/praemien" }] },
  { q: "Who do I call for poisoning or a medical emergency?", a: "Call 145 for Tox Info Suisse (24/7) and 144 for an ambulance. Sources: toxinfo.ch and bs.ch.", links: [{ label: "Tox Info Suisse", href: "https://www.toxinfo.ch/" }] },
];

export default function HealthcarePage() {
  return (
    <div>
      <PageHeader
        title="Healthcare in Switzerland"
        subtitle="Switzerland has one of the world's best healthcare systems. Here's how to navigate it as an Indian resident."
        badge="Health Guide"
        gradient="from-red-500 to-pink-500"
        heroImage="/images/heroes/living-healthcare.webp"
        heroImageAlt="Indian community healthcare Switzerland"
        heroImagePosition="center 45%"
        breadcrumbs={[
          { label: "Living in Switzerland", href: "/living" },
          { label: "Healthcare" },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>How Swiss Health Insurance Works</h2>
          <div className="glass rounded-2xl p-6 mb-6">
            <p className="text-[color:var(--text-2)] text-sm leading-relaxed">Health insurance (Grundversicherung / assurance de base / LAMal-KVG) is <strong style={{ color: "var(--text)" }}>mandatory</strong> for all residents. You must enrol within <strong style={{ color: "var(--text)" }}>3 months of arrival</strong> — it is backdated to your arrival date. The Federal government sets the minimum coverage; all approved insurers must cover the same basic benefits. You choose your insurer, model, and annual deductible (franchise). Insurers must accept every resident for basic insurance, with no health check. Compare all options at the official government tool: <a href="https://www.priminfo.admin.ch/en/praemien" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">priminfo.admin.ch</a> (Federal Office of Public Health). Commercial sites such as comparis.ch or moneyland.ch also offer side-by-side comparisons.</p>
          </div>
          <h3 className="text-lg font-semibold mb-4" style={{ color: "var(--text)" }}>2027 Premiums</h3>
          <div className="glass rounded-2xl p-6 mb-6">
            <p className="text-[color:var(--text-2)] text-sm leading-relaxed">For 2027, the average monthly basic-insurance premium rises 5.0% to <strong style={{ color: "var(--text)" }}>CHF 412</strong>. Adults pay on average <strong style={{ color: "var(--text)" }}>CHF 487.60</strong> (+4.9%), young adults CHF 338.80 (+4.8%), and children CHF 128.10 (+4.6%). Zug has the lowest average premiums; Jura sees the largest rise (+6.6%). Source: <a href="https://www.bag.admin.ch/de/newnsb/BfuGvedj0OOX" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">BAG press release, 29 Sep 2026</a>.</p>
            <p className="text-[color:var(--text-2)] text-sm leading-relaxed mt-3">People on modest incomes can get a premium reduction (Prämienverbilligung) from their canton. Some cantons apply it automatically; in others you must apply. Source: <a href="https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">BAG FAQ</a>.</p>
          </div>
          <h3 className="text-lg font-semibold mb-4" style={{ color: "var(--text)" }}>Switching Insurer</h3>
          <div className="glass rounded-2xl p-6 mb-6">
            <p className="text-[color:var(--text-2)] text-sm leading-relaxed">To switch basic insurer from 1 January, your cancellation must <strong style={{ color: "var(--text)" }}>reach</strong> your current insurer by <strong style={{ color: "var(--text)" }}>30 November</strong> (receipt date counts, not the postmark), so send it registered by mid-November. A mid-year switch (30 June) is only possible with the standard model and the ordinary CHF 300 franchise, with notice received by 31 March. Source: <a href="https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">BAG FAQ</a>.</p>
          </div>
          <h3 className="text-lg font-semibold mb-4" style={{ color: "var(--text)" }}>Choose Your Deductible (Franchise)</h3>
          <div className="glass rounded-2xl p-6">
            <p className="text-sm/70 mb-3" style={{ color: "var(--text)" }}>The franchise ranges from <strong style={{ color: "var(--text)" }}>CHF 300 to CHF 2,500/year</strong>. Higher franchise = lower monthly premium, but you pay more out-of-pocket when you need care. After your deductible is met, you also pay a 10% co-payment (Selbstbehalt) up to a maximum of CHF 700/year.</p>
            <ul className="text-sm/70 list-disc pl-5 space-y-1 mb-3" style={{ color: "var(--text)" }}>
              <li>Adult franchise: CHF 300 to 2,500. Child franchise: CHF 0 to 600.</li>
              <li>Co-pay (Selbstbehalt): 10%, capped at CHF 700 for adults and CHF 350 for children.</li>
              <li>Hospital contribution: CHF 15 per day (not for children, or young adults up to 25 in education).</li>
            </ul>
            <p className="text-xs/50" style={{ color: "var(--text)" }}>Source: <a href="https://www.bag.admin.ch/de/praemien-und-kosten-antworten-auf-haeufige-fragen" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">BAG FAQ</a></p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>Major Insurers</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {insurers.map((ins) => (
              <a key={ins.name} href={ins.url} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-2xl p-4 block group">
                <OrgLogo name={ins.name} />
                <h3 className="text-base font-semibold mb-1 group-hover:text-red-400 transition-colors" style={{ color: "var(--text)" }}>{ins.name}</h3>
                <p className="text-xs/50" style={{ color: "var(--text)" }}>{ins.note}</p>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>Insurance Models</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {models.map((m) => (
              <div key={m.name} className="glass card-hover rounded-2xl p-5">
                <OrgLogo name={m.name} />
                <h3 className="text-base font-semibold text-red-400 mb-2">{m.name}</h3>
                <p className="text-sm/60" style={{ color: "var(--text)" }}>{m.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>What's Not Covered — Dental & Supplements</h2>
          <div className="glass rounded-2xl p-6 space-y-3 text-sm" style={{ color: "var(--text)" }}>
            <p><strong style={{ color: "var(--text)" }}>Dental care</strong> is <strong style={{ color: "var(--text)" }}>not covered</strong> by basic insurance (Grundversicherung) for adults. Check-ups and cleaning are paid out of pocket; consider supplementary dental insurance (Zahnversicherung), offered by most insurers.</p>
            <p><strong style={{ color: "var(--text)" }}>Supplementary insurance (Zusatzversicherung / LCA)</strong> covers extras like private hospital rooms, alternative medicine (Komplementärmedizin), glasses, and dental. It is issued separately from the basic policy and requires underwriting — apply while healthy.</p>
            <p><strong style={{ color: "var(--text)" }}>Maternity care</strong> is covered by basic insurance, with special cost-sharing rules for pregnancy and childbirth. Check the details with your insurer.</p>
            <p><strong style={{ color: "var(--text)" }}>Finding an English-speaking GP:</strong> Search the <a href="https://www.healthinfo.ch" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">healthinfo.ch</a> directory or ask at your insurer's helpline.</p>
            <p><strong style={{ color: "var(--text)" }}>Pharmacies (Apotheke / Pharmacie):</strong> Opening hours vary by pharmacy. Each city has 24/7 duty pharmacies (Notfallapotheke) — find them at <a href="https://www.health.ch/notfall" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">health.ch</a> or via the SBB app.</p>
          </div>
        </section>

        <div className="glass rounded-2xl p-6 border border-red-500/20">
          <h3 className="text-base font-semibold text-red-400 mb-3">Emergency Numbers</h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-center">
            {[{n:"112",l:"General Emergency"},{n:"144",l:"Ambulance"},{n:"117",l:"Police"},{n:"118",l:"Fire"},{n:"145",l:"Poisoning (Tox)"}].map(e=>(
              <div key={e.n}><p className="text-2xl font-bold" style={{ color: "var(--text)" }}>{e.n}</p><p className="text-xs/50" style={{ color: "var(--text)" }}>{e.l}</p></div>
            ))}
          </div>
          <p className="text-xs/40 mt-4" style={{ color: "var(--text)" }}>After hours GP service: call your insurer's Telmed line (number on your insurance card) or dial 0800 33 66 55 (<a href="https://www.aerztefon.ch" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">AERZTEFON</a>, free, 24/7, Zurich region). Tox Info Suisse from abroad: +41 44 251 51 51. Sources: <a href="https://www.toxinfo.ch/" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">toxinfo.ch</a>, <a href="https://www.bs.ch/themen/sicherheit-und-demokratie/im-notfall/notruf-117-notruf-118-notruf-144" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300">bs.ch</a>.</p>
        </div>
      </div>
      <FaqSection faqs={PAGE_FAQS} />
    </div>
  );
}
