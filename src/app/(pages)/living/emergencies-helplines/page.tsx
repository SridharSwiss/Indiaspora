/*
 * Sources (checked 5 December 2026):
 * - ch.ch, emergencies and danger (112 most important number, works with foreign SIM / prepaid without credit; 117 police, 118 fire,
 *   144 ambulance, 145 poison control, 143 Helping Hand CHF 0.20-0.70 per call, 147 Pro Juventute, 0800 117 117 SBB Transport Police,
 *   FDFA helpline 0800 247 365 / +41 58 465 33 33): https://www.ch.ch/en/safety-and-justice/emergencies-and-danger/
 * - Rega (1414 within Switzerland, +41 333 333 333 from abroad): https://www.rega.ch/en/
 * - Tox Info Suisse (145, 24/7; from abroad +41 44 251 51 51): https://www.toxinfo.ch/
 * - Die Dargebotene Hand (143; anonymous, confidential; chat and e-mail; English support 0800 143 000, 18:00-23:00): https://www.143.ch/
 * - Pro Juventute 147 (free, 24/7 by phone; WhatsApp 07:30-22:00; e-mail beratung@147.ch): https://www.147.ch/
 * - Victim support helpline 142 (since 1 May 2026, free, confidential, 24/7; not an emergency number):
 *   https://www.sg.ch/news/sgch_allgemein/2026/04/einfuehrung-der-nationalen-opferhilfe-nummer-142.html
 *   https://www.opferhilfe-schweiz.ch/en/  (SODK; free, confidential and anonymous support)
 * - Canton of Zurich, AERZTEFON 0800 33 66 55 (free, 24/7, non-life-threatening emergencies): https://www.zh.ch/de/gesundheit/notfall-rettung.html
 * - Embassy of India Berne, contact (after-hours emergency +41 76 699 6224): https://www.indembassybern.gov.in/page/contact-us/
 * - Embassy lost passport notice: https://www.indembassybern.gov.in/page/notice-for-indian-national-who-have-lost-their-passport/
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
  chch: "https://www.ch.ch/en/safety-and-justice/emergencies-and-danger/",
  rega: "https://www.rega.ch/en/",
  tox: "https://www.toxinfo.ch/",
  h143: "https://www.143.ch/",
  h147: "https://www.147.ch/",
  h142: "https://www.sg.ch/news/sgch_allgemein/2026/04/einfuehrung-der-nationalen-opferhilfe-nummer-142.html",
  opfer: "https://www.opferhilfe-schweiz.ch/en/",
  zh: "https://www.zh.ch/de/gesundheit/notfall-rettung.html",
  emb: "https://www.indembassybern.gov.in/page/contact-us/",
  lost: "https://www.indembassybern.gov.in/page/notice-for-indian-national-who-have-lost-their-passport/",
};

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Emergency Numbers & Helplines in Switzerland"),
    description: tr("Swiss emergency numbers 112, 117, 118, 144, 1414 and 145, helplines 143, 147 and 142 for victims of violence, plus the Indian Embassy's emergency line."),
    alternates: await seoAlternates("/living/emergencies-helplines"),
  };
}

const A = "hover:underline";

const NUMBERS: { n: string; what: string; src: string }[] = [
  { n: "112", what: "General emergency number. Works with a foreign SIM card or a prepaid card with no credit.", src: S.chch },
  { n: "117", what: "Police", src: S.chch },
  { n: "118", what: "Fire service", src: S.chch },
  { n: "144", what: "Ambulance and medical emergencies", src: S.chch },
  { n: "1414", what: "Rega air rescue (from abroad: +41 333 333 333)", src: S.rega },
  { n: "145", what: "Tox Info Suisse, poisoning, 24/7 (from abroad: +41 44 251 51 51)", src: S.tox },
  { n: "143", what: "Die Dargebotene Hand / La Main Tendue: someone to talk to, anonymous", src: S.h143 },
  { n: "147", what: "Pro Juventute: help for children and young people, free, 24/7", src: S.h147 },
  { n: "142", what: "Victim support for people affected by violence, free and confidential, 24/7", src: S.h142 },
  { n: "0800 117 117", what: "SBB Transport Police (trains and stations)", src: S.chch },
];

const STEPS = [
  { name: "Stay safe and call", text: "Call 144 for a medical emergency, 117 for the police, 118 for a fire, or 112 if unsure." },
  { name: "Say where you are", text: "Give the exact address or location first: town, street, house number, floor." },
  { name: "Say what happened", text: "Describe what happened and how many people are hurt." },
  { name: "Answer questions and do not hang up", text: "Stay on the line until the operator ends the call; they may guide you through first aid." },
];

const FAQS: Faq[] = [
  { q: "Which number should I call in an emergency in Switzerland?", a: "144 for an ambulance, 117 for the police and 118 for the fire service. 112 is the general European emergency number and also works with a foreign SIM card or a prepaid card without credit." },
  { q: "What if I do not speak German, French or Italian?", a: "Say the address slowly and clearly first and spell the street name, then explain in simple words. If someone nearby speaks the local language, ask them to help with the call." },
  { q: "What do I do if a child swallows medicine or a cleaning product?", a: "Call 145 (Tox Info Suisse), which answers 24 hours a day. If the child is unconscious or has trouble breathing, call 144 straight away." },
  { q: "Who can I call when I just need to talk?", a: "Die Dargebotene Hand on 143 listens anonymously and confidentially. Support in English is available on 0800 143 000 from 6 to 11 pm. Young people can call 147, free and around the clock." },
  { q: "Where can victims of domestic violence get help?", a: "Since 1 May 2026, the free victim support helpline 142 is available 24/7 across Switzerland and connects you to specialists in your canton. In acute danger, call the police on 117." },
  { q: "I need a doctor at night but it is not life-threatening. What do I do?", a: "Call your family doctor first; their recording often gives the on-call service. In the canton of Zurich, the AERZTEFON 0800 33 66 55 is free and answers 24/7." },
  { q: "How do I reach the Indian Embassy in an emergency?", a: "Outside office hours, call the Embassy of India's emergency number +41 76 699 6224. During office hours the main line is +41 31 350 11 30." },
  { q: "I lost my Indian passport. What should I do first?", a: "Report the loss to the Swiss police and get a written report. Then apply to the Embassy for a new passport, or for an Emergency Certificate if you only need to travel to India." },
];

export default async function EmergenciesPage() {
  const tr = await getTr();
  const b = (c: React.ReactNode) => <strong style={{ color: "var(--text)" }}>{c}</strong>;
  const ext = (u: string) => (c: React.ReactNode) => <a href={u} target="_blank" rel="noopener noreferrer" className={A} style={{ color: "var(--in)" }}>{c}</a>;
  const th = "text-left py-2 pr-3 font-bold";
  return (
    <div>
      <HowToSchema name="How to make an emergency call in Switzerland" steps={STEPS.map((s) => ({ ...s, url: S.chch }))} />
      <PageHeader
        title={tr("Emergency Numbers & Helplines")}
        subtitle={tr("Save these numbers now: ambulance, police, fire, poisoning, mental health support, help for victims of violence and the Embassy of India.")}
        badge={tr("Keep this handy")}
        gradient="from-red-600 to-rose-600"
        heroImage="/images/heroes/living-emergencies.webp"
        heroImageAlt={tr("Healthcare and emergency help in Switzerland")}
        breadcrumbs={[{ label: tr("Living in Switzerland"), href: tr.href("/living") }, { label: tr("Emergencies and helplines") }]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("In a life-threatening emergency in Switzerland, call 144 for an ambulance, 117 for the police or 118 for the fire service; 112 also works from any phone. For poisoning call 145. Free, confidential helplines are there if you need to talk (143), for young people (147) and for victims of violence (142).")}</p>

        <KeyFacts checked="2026-12-05" facts={[
          { text: "<b>112</b> is the most important emergency number and works even with a foreign SIM card or a prepaid card with no credit.", source: S.chch },
          { text: "<b>144</b> ambulance, <b>117</b> police, <b>118</b> fire service.", source: S.chch },
          { text: "<b>145</b> Tox Info Suisse answers poisoning questions 24/7.", source: S.tox },
          { text: "<b>1414</b> calls Rega air rescue; from abroad dial +41 333 333 333.", source: S.rega },
          { text: "Since 1 May 2026, <b>142</b> is a free, confidential 24/7 helpline for victims of violence. It is not an emergency number.", source: S.h142 },
          { text: "Embassy of India emergency number outside office hours: <b>+41 76 699 6224</b>.", source: S.emb },
        ]} />

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("All the numbers")}</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="w-full text-sm" style={{ borderCollapse: "collapse" }}>
              <thead><tr style={{ borderBottom: "2px solid var(--border)", color: "var(--text)" }}><th className={th}>{tr("Number")}</th><th className={th}>{tr("For")}</th><th className={th}>{tr("Source")}</th></tr></thead>
              <tbody>
                {NUMBERS.map((r) => (
                  <tr key={r.n} style={{ borderBottom: "1px solid var(--border)" }}>
                    <td className="py-2 pr-3 font-bold whitespace-nowrap" style={{ color: "var(--text)" }}><a href={`tel:${r.n.replace(/\s/g, "")}`}>{r.n}</a></td>
                    <td className="py-2 pr-3">{tr(r.what)}</td>
                    <td className="py-2 pr-3 text-xs"><a href={r.src} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>{new URL(r.src).hostname.replace(/^www\./, "")}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("How to make an emergency call")}</h2>
          <ol className="glass rounded-2xl p-6 space-y-2 list-decimal list-inside">
            {STEPS.map((s) => <li key={s.name}><strong style={{ color: "var(--text)" }}>{tr(s.name)}:</strong> {tr(s.text)}</li>)}
          </ol>
          <p className="mt-2 text-xs">{tr("Tip: save your full home address, including floor and the name on the doorbell, in your phone so you or a visiting parent can read it out quickly.")}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Doctor needed, but not life-threatening")}</h2>
          <div className="glass rounded-2xl p-6 space-y-2">
            <p>{tr("Call your family doctor (Hausarzt / médecin de famille) first. Outside opening hours, their phone message usually gives the regional on-call service.")}</p>
            <p>{rich(tr("<b>Zurich:</b> the cantonal AERZTEFON on 0800 33 66 55 is free and answers 24 hours a day, every day, and refers you to on-call doctors, dentists and pharmacies. See <link>zh.ch</link>."), { b, link: ext(S.zh) })}</p>
            <p>{rich(tr("<b>Geneva, Basel, Bern and Vaud:</b> ask your doctor or your health insurer for the regional on-call number, and keep it saved. When in doubt, call 144."), { b })}</p>
            <p>{rich(tr("More on doctors and hospitals in our <link>healthcare guide</link>."), { link: (c) => <Link href={tr.href("/living/healthcare")} style={{ color: "var(--in)" }}>{c}</Link> })}</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Someone to talk to")}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="glass rounded-xl p-4">
              <p className="font-semibold" style={{ color: "var(--text)" }}>143 · Die Dargebotene Hand / La Main Tendue</p>
              <p className="mt-1">{rich(tr("Anonymous and confidential support by phone, chat or e-mail. In English: 0800 143 000, 6 to 11 pm. <link>143.ch</link>"), { link: ext(S.h143) })}</p>
            </div>
            <div className="glass rounded-xl p-4">
              <p className="font-semibold" style={{ color: "var(--text)" }}>147 · Pro Juventute</p>
              <p className="mt-1">{rich(tr("For children and young people: free, 24/7 by phone, plus WhatsApp and e-mail. The call does not appear on the phone bill. <link>147.ch</link>"), { link: ext(S.h147) })}</p>
            </div>
          </div>
          <p className="mt-3 text-xs">{tr("Moving countries, long winters and being far from family can be hard. Calling a helpline is normal and nobody will judge you.")}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Violence at home or elsewhere")}</h2>
          <div className="glass rounded-2xl p-6 space-y-2">
            <p>{rich(tr("In acute danger, call the police on <b>117</b>."), { b })}</p>
            <p>{rich(tr("The victim support helpline <b>142</b> is free, confidential and open 24/7 across Switzerland. It connects you to trained specialists in your canton and is also for relatives and friends of victims."), { b })}</p>
            <p>{rich(tr("Cantonal victim support centres (Opferhilfe / aide aux victimes / aiuto alle vittime) give free, confidential and anonymous advice. Find yours on <link>opferhilfe-schweiz.ch</link>."), { link: ext(S.opfer) })}</p>
          </div>
        </section>

        <section className="glass rounded-2xl p-6 border border-orange-500/30">
          <h2 className="text-lg font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Embassy of India: emergencies")}</h2>
          <ul className="space-y-1 list-disc list-inside">
            <li>{rich(tr("Outside office hours: <b>+41 76 699 6224</b>. Office hours: +41 31 350 11 30."), { b })}</li>
            <li>{rich(tr("Lost or stolen passport: report it to the police first, then follow the <link>Embassy's lost passport steps</link>."), { link: ext(S.lost) })}</li>
            <li>{rich(tr("Death of a family member: see our <link>death and repatriation guide</link>."), { link: (c) => <Link href={tr.href("/living/death-repatriation")} style={{ color: "var(--in)" }}>{c}</Link> })}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Checklist: save these in your phone")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-1 list-disc list-inside">
            {["112, 117, 118, 144 and 145",
              "Your family doctor and your regional on-call number",
              "Your health insurer's medical advice line, if it offers one",
              "Embassy of India emergency number +41 76 699 6224",
              "Your full home address, including floor and doorbell name",
              "A colour copy of your passport and residence permit"].map((d) => <li key={d}>{tr(d)}</li>)}
          </ul>
        </section>
      </div>

      <FaqSection faqs={FAQS.map((f) => ({ ...f, q: tr(f.q), a: tr(f.a) }))} />
      <RelatedGuides paths={["/living/healthcare", "/living/embassy-consulate-services", "/living/krankenkasse", "/living/first-30-days", "/living/death-repatriation", "/community/women"]} />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 text-sm">
        <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Sources")}</h2>
        <ul className="space-y-1 list-disc list-inside" style={{ color: "var(--text-2)" }}>
          {Object.values(S).map((u) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className={A}>{u.replace(/^https:\/\/(www\.)?/, "").slice(0, 80)}</a></li>)}
        </ul>
      </section>
    </div>
  );
}
