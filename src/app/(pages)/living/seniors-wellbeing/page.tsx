/*
 * Sources (checked 5 December 2026):
 * - Swiss Embassy India, Schengen visa (up to 90 days in any 180-day period; visiting family = category C): https://www.schweiz-indien.eda.admin.ch/en/schengen-visa
 * - Swiss Embassy India, tourist checklist (travel medical insurance minimum EUR 30,000, whole stay): https://www.schweiz-indien.eda.admin.ch/dam/en/eda-cms/Ge-fqqWRnxrs/Checklist_Tourist-EN.pdf
 * - AHV/AVS leaflet 3.01 (reference age 65; women stepping up to 65 by 2028; apply 3–4 months before reference age): https://www.ahv-iv.ch/p/3.01.e
 * - ZAS, reimbursement of contributions (India listed "under certain conditions"; at least one year of contributions; left Switzerland permanently):
 *   https://www.zas.admin.ch/en/reimbursement-of-contributions
 * - BAG, psychological psychotherapy since 1 July 2022 (on doctor's order, max 15 sessions per order, covered by basic insurance):
 *   https://www.bag.admin.ch/de/neuregelung-der-psychologischen-psychotherapie-ab-1-juli-2022
 * - 143.ch (Die Dargebotene Hand: 143 day and night in German/French/Italian; English line 0800 143 000 daily 18:00–23:00; anonymous):
 *   https://www.143.ch/en/a-conversation-often-helps/  and  https://www.143.ch/en/terms-of-use/
 * - Pro Senectute (free advice on later life at 100+ locations; home help; info line 058 591 15 15; cantonal organisations): https://www.prosenectute.ch/
 * Indian-language counselling: no verified directory found in this session, so none is listed.
 */
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import { rich } from "@/lib/i18n/rich";

const S = {
  visa: "https://www.schweiz-indien.eda.admin.ch/en/schengen-visa",
  visaCheck: "https://www.schweiz-indien.eda.admin.ch/dam/en/eda-cms/Ge-fqqWRnxrs/Checklist_Tourist-EN.pdf",
  ahv: "https://www.ahv-iv.ch/p/3.01.e",
  zas: "https://www.zas.admin.ch/en/reimbursement-of-contributions",
  psy: "https://www.bag.admin.ch/de/neuregelung-der-psychologischen-psychotherapie-ab-1-juli-2022",
  h143: "https://www.143.ch/en/a-conversation-often-helps/",
  h143en: "https://www.143.ch/en/terms-of-use/",
  ps: "https://www.prosenectute.ch/",
};

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Seniors & Wellbeing: Indians in Switzerland"),
    description: tr("Elderly parents visiting or living in Switzerland, AHV basics for seniors, mental health care, helplines like 143, and fighting loneliness through community."),
    alternates: await seoAlternates("/living/seniors-wellbeing"),
  };
}

const A = "text-emerald-400 hover:underline";

const PAGE_FAQS: Faq[] = [
  { q: "How long can my parents stay in Switzerland on a visit visa?", a: "A Schengen visa allows up to 90 days in any 180-day period. Longer stays need a different permit decided by the canton." },
  { q: "What travel insurance do visiting parents need?", a: "The Swiss Embassy in India asks for travel medical insurance of at least EUR 30,000 per person, valid for the whole stay in the Schengen area." },
  { q: "When can I get the Swiss AHV old-age pension?", a: "The reference age is 65 for men. For women it is rising step by step and reaches 65 for all from 2028. Apply about three to four months before you reach it." },
  { q: "Can I get my AHV contributions back if I retire to India?", a: "India is one of the countries whose nationals may get AHV contributions refunded under certain conditions, after at least one year of contributions and once they have left Switzerland permanently. Ask the Central Compensation Office (ZAS) about your case." },
  { q: "Does Swiss health insurance pay for therapy?", a: "Yes. Since July 2022, psychotherapy by a recognised psychologist is covered by basic insurance when a doctor orders it, up to 15 sessions per order. Talk to your family doctor first." },
  { q: "Who can I call if I feel low or lonely?", a: "Call 143 (Die Dargebotene Hand) day or night in German, French or Italian; it is anonymous and free. The English line 0800 143 000 is open daily from 6 pm to 11 pm. In an emergency call 144 or 112." },
  { q: "Is there counselling in Hindi, Tamil or other Indian languages?", a: "We have not yet found a verified directory of counsellors working in Indian languages in Switzerland. Ask your doctor, insurer or a community association, and tell us if you know an official source." },
  { q: "Where can older people get practical help?", a: "Pro Senectute offers free advice on finances, health and housing in later life at over 100 locations, plus home help and courses. Its info line is 058 591 15 15." },
];

export default async function SeniorsWellbeingPage() {
  const tr = await getTr();
  const b = (c: React.ReactNode) => <strong style={{ color: "var(--text)" }}>{c}</strong>;
  const ext = (u: string) => (c: React.ReactNode) => <a href={u} target="_blank" rel="noopener noreferrer" className={A}>{c}</a>;
  const int = (p: string) => (c: React.ReactNode) => <Link href={tr.href(p)} className={A}>{c}</Link>;
  return (
    <div>
      <PageHeader
        title={tr("Seniors and Wellbeing")}
        subtitle={tr("Caring for elderly parents, retirement basics, mental health and staying connected in Switzerland.")}
        badge={tr("Family Guide")}
        gradient="from-emerald-500 to-teal-600"
        heroImage="/images/heroes/living-parents-visiting.webp"
        heroImageAlt={tr("Indian parents visiting Switzerland")}
        breadcrumbs={[{ label: tr("Living in Switzerland"), href: tr.href("/living") }, { label: tr("Seniors and wellbeing") }]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)" }}>
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("Parents from India can usually visit for up to 90 days in any 180 days on a Schengen visa with travel medical insurance. If you are retiring here, the AHV pension starts at the reference age of 65. Swiss basic insurance covers psychotherapy ordered by a doctor, and the 143 helpline listens day and night, free and anonymously.")}</p>

        <KeyFacts checked="2026-12-05" facts={[
          { text: "A Schengen visa allows visits of up to <b>90 days in any 180-day period</b>.", source: S.visa },
          { text: "Visiting parents need travel medical insurance of at least <b>EUR 30,000</b> for the whole stay.", source: S.visaCheck },
          { text: "The AHV reference age is <b>65</b>; for women it reaches 65 for everyone from 2028. Apply 3 to 4 months before.", source: S.ahv },
          { text: "Indian nationals may get AHV contributions refunded under certain conditions after leaving Switzerland permanently.", source: S.zas },
          { text: "Psychotherapy by a psychologist is covered by basic insurance on a doctor's order, up to <b>15 sessions</b> per order.", source: S.psy },
          { text: "Helpline <b>143</b> listens day and night in German, French and Italian; the English line 0800 143 000 runs daily 6–11 pm.", source: S.h143en },
        ]} />

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Elderly parents visiting or living here")}</h2>
          <div className="glass rounded-2xl p-6 space-y-3">
            <p>{rich(tr("For visits, parents apply for a <b>Schengen visa (type C)</b> through VFS in India. It allows up to 90 days in any 180 days. Travel medical insurance of at least EUR 30,000 per person must cover the whole stay, and family members travelling together should apply together. Sources: <link>Swiss Embassy India</link>, <link2>tourist checklist</link2>."), { b, link: ext(S.visa), link2: ext(S.visaCheck) })}</p>
            <p>{rich(tr("Visiting parents are not covered by Swiss basic health insurance, so the travel policy matters. Invitation letters and tips for the trip are in our <link>parents visiting guide</link>."), { link: int("/living/parents-visiting") })}</p>
            <p>{tr("A long-term stay for retired parents is decided by the cantonal migration office and has strict conditions. Ask your canton before making plans.")}</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("AHV basics for seniors")}</h2>
          <table className="w-full text-sm">
            <thead><tr style={{ borderBottom: "2px solid var(--border)" }}><th className="text-left py-2 pr-3" style={{ color: "var(--text)" }}>{tr("Topic")}</th><th className="text-left py-2" style={{ color: "var(--text)" }}>{tr("What to know")}</th></tr></thead>
            <tbody>
              {[
                ["Reference age", "65 for men; for women rising from 64 in three-month steps to 65 by 2028"],
                ["When to apply", "About 3 to 4 months before the reference age, at your compensation office"],
                ["Early or late pension", "Early drawing from age 63 (62 for some women born 1961–1969); deferral by 1 to 5 years"],
                ["Retiring to India", "Indian nationals may ask for a refund of contributions under certain conditions after leaving permanently"],
              ].map(([t, w]) => (
                <tr key={t} style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3">{tr(t)}</td><td className="py-2">{tr(w)}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3">{rich(tr("Sources: <link>AHV leaflet 3.01</link>, <link2>ZAS refunds</link2>. More in our <link3>pension guide</link3>."), { link: ext(S.ahv), link2: ext(S.zas), link3: int("/living/pension") })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Mental health support")}</h2>
          <div className="glass rounded-2xl p-6 space-y-3">
            <p>{rich(tr("Start with your family doctor (Hausarzt). Since July 2022, a doctor can order <b>psychotherapy with a recognised psychologist</b>, paid by basic health insurance like other treatment (your franchise and co-payment apply). One order covers up to 15 sessions and can be renewed. Source: <link>BAG</link>."), { b, link: ext(S.psy) })}</p>
            <p>{tr("Many Indians find it hard to talk about stress, isolation or grief, especially in a new language. Asking for help is normal here and confidential.")}</p>
            <p>{tr("Indian-language counselling: we have not yet found a verified, official directory of counsellors working in Hindi, Tamil, Telugu or other Indian languages in Switzerland. Ask your doctor or insurer for English-speaking therapists.")}</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Helplines")}</h2>
          <table className="w-full text-sm">
            <thead><tr style={{ borderBottom: "2px solid var(--border)" }}><th className="text-left py-2 pr-3" style={{ color: "var(--text)" }}>{tr("Number")}</th><th className="text-left py-2" style={{ color: "var(--text)" }}>{tr("For")}</th></tr></thead>
            <tbody>
              {[
                ["143", "Die Dargebotene Hand / La Main Tendue: someone to talk to, day and night, anonymous (German, French, Italian)"],
                ["0800 143 000", "English listening line of 143, daily 6 pm to 11 pm"],
                ["144", "Ambulance and medical emergency"],
                ["112", "General emergency number"],
                ["058 591 15 15", "Pro Senectute info line for older people and relatives"],
              ].map(([n, f]) => (
                <tr key={n} style={{ borderBottom: "1px solid var(--border)" }}><td className="py-2 pr-3 font-semibold" style={{ color: "var(--text)" }}>{n}</td><td className="py-2">{tr(f)}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3">{rich(tr("Sources: <link>143.ch</link>, <link2>143.ch English line</link2>, <link3>Pro Senectute</link3>."), { link: ext(S.h143), link2: ext(S.h143en), link3: ext(S.ps) })}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Loneliness and community")}</h2>
          <div className="glass rounded-2xl p-6 space-y-3">
            <p>{rich(tr("<b>Pro Senectute</b> has an organisation in every canton, with free advice on finances, health and housing, courses, home help, meals and transport services for older people."), { b })}</p>
            <p>{rich(tr("Indian associations, temples and gurdwaras are often the easiest way for parents and seniors to meet people who share their language and food. See <link>Indian associations</link>, <link2>temples and spiritual centres</link2> and <link3>upcoming events</link3>."), { link: int("/community/associations"), link2: int("/community/spiritual"), link3: int("/events") })}</p>
          </div>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS.map((f) => ({ ...f, q: tr(f.q), a: tr(f.a) }))} />
      <RelatedGuides paths={["/living/parents-visiting", "/living/pension", "/living/healthcare", "/community/associations", "/community/spiritual"]} />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 text-sm">
        <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Sources")}</h2>
        <ul className="space-y-1 list-disc list-inside" style={{ color: "var(--text-2)" }}>
          {Object.values(S).map((u) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className={A}>{u.replace(/^https:\/\/(www\.)?/, "").slice(0, 70)}</a></li>)}
        </ul>
      </section>
    </div>
  );
}
