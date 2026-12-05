import Link from "next/link";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import FaqSection from "@/components/ui/FaqSection";
import { getTr } from "@/lib/i18n/server";

/**
 * Shared "essentials" block for every city page: official statistics, registration office,
 * community/food/school links, FAQs and sources. All facts checked 2026-12-05.
 *
 * Statistics: BFS STATPOP, permanent resident population by canton and citizenship (India),
 * end of 2025 — https://www.pxweb.bfs.admin.ch/pxweb/de/px-x-0103010000_101/-/px-x-0103010000_101.px
 * Switzerland total 19,583; ZH 6,416; GE 2,715; VD 1,766; BS 1,732; BL 1,106; BE 1,212.
 */
const BFS = "https://www.pxweb.bfs.admin.ch/pxweb/de/px-x-0103010000_101/-/px-x-0103010000_101.px";

export type CityKey = "zurich" | "geneva" | "basel" | "bern" | "lausanne";

type CityData = {
  city: string;
  canton: string;
  count: string;
  office: string;
  officeUrl: string;
  officeNote: string; // whole English sentence, tr key
  universities: { name: string; url: string }[];
};

type Tr = Awaited<ReturnType<typeof getTr>>;
const cities = (tr: Tr): Record<CityKey, CityData> => ({
  zurich: {
    city: "Zurich", canton: tr("Zurich"), count: "6,416",
    office: "Personenmeldeamt / Kreisbüro Stadt Zürich",
    officeUrl: "https://www.stadt-zuerich.ch/zuzug",
    // https://www.stadt-zuerich.ch/de/lebenslagen/einwohner-services/umziehen-melden/zuzug.html
    officeNote: tr("If you move to the city of Zurich from abroad, book an appointment and register in person within 14 days of moving in. Online moving reports (eUmzugCH) are only for EU/EFTA citizens."),
    universities: [{ name: "ETH Zurich", url: "https://ethz.ch" }, { name: "University of Zurich", url: "https://www.uzh.ch" }],
  },
  geneva: {
    city: "Geneva", canton: tr("Geneva"), count: "2,715",
    office: "Office cantonal de la population et des migrations (OCPM)",
    officeUrl: "https://www.ge.ch/en/announcing-my-arrival-ocpm",
    officeNote: tr("In Geneva you announce your arrival to the cantonal office OCPM within 14 days. Non-EU citizens arriving from abroad file a first residence permit application online."),
    universities: [{ name: "University of Geneva", url: "https://www.unige.ch" }, { name: "Geneva Graduate Institute", url: "https://www.graduateinstitute.ch" }],
  },
  basel: {
    city: "Basel", canton: tr("Basel-Stadt"), count: "1,732",
    office: "Einwohneramt Basel-Stadt",
    officeUrl: "https://www.bs.ch/themen/persoenliches-und-wohnen/zuzug-und-aufenthalt/zuzug-den-kanton-basel-stadt",
    officeNote: tr("In Basel-Stadt you register with the Einwohneramt within 14 days. People moving from abroad come in person by appointment so biometric data can be taken; the fee is CHF 25 per person. Check the website for the current counter location."),
    universities: [{ name: "University of Basel", url: "https://www.unibas.ch" }],
  },
  bern: {
    city: "Bern", canton: tr("Bern"), count: "1,212",
    office: "Einwohnerdienste, Migration und Fremdenpolizei, Predigergasse 5, 3011 Bern",
    officeUrl: "https://www.bern.ch/en/topics/personal-family-matters/moving-house-change-of-address-identity",
    officeNote: tr("In the city of Bern, send the arrival form for people from abroad to the Einwohnerdienste within 14 days. They then invite you to complete the registration in person."),
    universities: [{ name: "University of Bern", url: "https://www.unibe.ch" }, { name: "Bern University of Applied Sciences", url: "https://www.bfh.ch" }],
  },
  lausanne: {
    city: "Lausanne", canton: tr("Vaud"), count: "1,766",
    office: "Contrôle des habitants de Lausanne",
    officeUrl: "https://www.lausanne.ch/en/prestations/controle-des-habitants/arrivee-inscription-autre-nationalite-letr.html",
    officeNote: tr("In Lausanne, non-EU citizens arriving from abroad register in person at the Contrôle des habitants by appointment within 14 days, bringing the arrival form and an original ID."),
    universities: [{ name: "EPFL", url: "https://www.epfl.ch" }, { name: "University of Lausanne", url: "https://www.unil.ch" }],
  },
});

export default async function CityEssentials({ city }: { city: CityKey }) {
  const tr = await getTr();
  const d = cities(tr)[city];
  const link = { color: "var(--in)", textDecoration: "underline" } as const;
  const p = { color: "var(--text-2)", lineHeight: 1.7 } as const;

  const facts = [
    { text: tr("At the end of 2025, {n} Indian citizens lived permanently in the canton of {canton}.", { n: d.count, canton: d.canton }), source: BFS, sourceLabel: "BFS" },
    { text: tr("Across Switzerland, 19,583 Indian citizens were part of the permanent resident population at the end of 2025."), source: BFS, sourceLabel: "BFS" },
    { text: tr("These figures count Indian citizens only; people of Indian origin with Swiss or other citizenship and short-term L permit holders are not included."), source: BFS, sourceLabel: "BFS" },
    { text: d.officeNote, source: d.officeUrl },
  ];

  const links: { label: string; path: string }[] = [
    { label: tr("Indian associations"), path: "/community/associations" },
    { label: tr("Temples and spiritual centres"), path: "/community/spiritual" },
    { label: tr("Indian restaurants"), path: "/food/restaurants" },
    { label: tr("Indian grocery stores"), path: "/food/grocery" },
    { label: tr("Upcoming events"), path: "/events" },
    { label: tr("Swiss school system"), path: "/living/education" },
  ];

  const faqs = [
    { q: tr("How many Indians live in {city}?", { city: d.city }), a: tr("According to the Federal Statistical Office, {n} Indian citizens lived permanently in the canton of {canton} at the end of 2025. People of Indian origin with other citizenships are not counted.", { n: d.count, canton: d.canton }) },
    { q: tr("Where do I register after moving to {city}?", { city: d.city }), a: d.officeNote },
    { q: tr("How soon do I need health insurance?"), a: tr("You must take out Swiss basic health insurance within three months of registering. Cover applies retroactively from your arrival date.") },
    { q: tr("Where can I find Indian groceries and restaurants in {city}?", { city: d.city }), a: tr("Our grocery and restaurant guides list shops and restaurants by city, each with an official website or Google Maps link.") },
    { q: tr("Are there Indian temples near {city}?", { city: d.city }), a: tr("See our temples and spiritual centres guide for addresses, websites and festival programmes across Switzerland.") },
    { q: tr("Which universities are in {city}?", { city: d.city }), a: tr("{list}. Most have Indian student associations; see our students guide.", { list: d.universities.map((u) => u.name).join(", ") }) },
  ];

  return (
    <>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8" aria-labelledby="city-essentials-h">
        <h2 id="city-essentials-h" className="text-2xl font-bold" style={{ color: "var(--text)" }}>{tr("{city} essentials for Indians", { city: d.city })}</h2>
        <KeyFacts checked="2026-12-05" facts={facts} />

        <div className="grid gap-6 md:grid-cols-2">
          <div className="glass rounded-2xl p-5">
            <h3 className="font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Registering your address")}</h3>
            <p className="text-sm mb-2" style={p}>{d.office}</p>
            <p className="text-sm mb-3" style={p}>{d.officeNote}</p>
            <a href={d.officeUrl} target="_blank" rel="noopener noreferrer" className="text-sm" style={link}>{new URL(d.officeUrl).hostname.replace(/^www\./, "")}</a>
          </div>
          <div className="glass rounded-2xl p-5">
            <h3 className="font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Universities")}</h3>
            <ul className="text-sm space-y-1" style={p}>
              {d.universities.map((u) => <li key={u.url}><a href={u.url} target="_blank" rel="noopener noreferrer" style={link}>{u.name}</a></li>)}
            </ul>
            <p className="text-sm mt-3"><Link href={tr.href("/community/students")} style={link}>{tr("Indian student associations")}</Link></p>
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Community, food and events")}</h3>
          <div className="flex flex-wrap gap-2">
            {links.map((l) => (
              <Link key={l.path} href={tr.href(l.path)} className="glass rounded-full px-4 py-2 text-sm" style={{ color: "var(--in)", textDecoration: "none", fontWeight: 600 }}>{l.label} →</Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} />
      <RelatedGuides paths={["/living/first-30-days", "/living/permits", "/living/housing", "/community/associations", "/food/grocery", "/travel/trips-to-india"]} />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <h2 className="text-lg font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Sources")}</h2>
        <ul className="text-sm space-y-1" style={p}>
          {[BFS, d.officeUrl, ...d.universities.map((u) => u.url)].map((u) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" style={link}>{u}</a></li>)}
        </ul>
      </section>
    </>
  );
}
