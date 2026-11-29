/*
 * Sources (checked 28 November 2026):
 * https://www.stadt-zuerich.ch/de/umwelt-und-energie/entsorgung/zueri-sack.html
 * https://www.stadt-zuerich.ch/de/umwelt-und-energie/entsorgung.html
 * https://www.stadt-zuerich.ch/de/umwelt-und-energie/entsorgung/wo-und-wann-entsorgen/abfuhr-hauskehricht.html
 * https://www.bs.ch/en/topics/umwelt-und-bauen/abfall-und-sauberkeit/abfallabfuhr
 * https://www.bs.ch/en/node/30264
 * https://www.bern.ch/themen/umwelt-natur-und-energie/abfall
 * https://www.geneve.ch/themes/environnement-urbain-espaces-verts/recyclage-dechets-menagers/ordures-menageres
 * https://www.ge.ch/dossier/reduisons-nos-dechets/mieux-trier-nos-dechets/tri-obligatoire
 * https://www.lausanne.ch/vie-pratique/dechets-recyclage/foire-aux-questions/faq-usagers-prives.html
 * https://www.petrecycling.ch/en
 * https://www.bafu.admin.ch/bafu/en/home/topics/waste.html
 */
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";

export const metadata: Metadata = {
  title: "Waste & Recycling in Switzerland: Bag Fees, Sorting & Recycling Points",
  description: "How rubbish works in Zurich, Basel, Bern, Geneva and Lausanne: official fee bags (Züri-Sack, Bebbi-Sagg), what goes where, recycling points and waste apps.",
  keywords: ["Züri-Sack", "Bebbi-Sagg price", "recycling Switzerland", "taxe au sac Lausanne", "waste Geneva", "recycling Zurich Indians"],
  alternates: { canonical: "https://indiaspora.ch/living/recycling" },
  openGraph: {
    title: "Waste & Recycling in Switzerland",
    description: "Fee bags, sorting and recycling points in Zurich, Basel, Bern, Geneva and Lausanne.",
  },
};

const SRC = {
  zhSack: "https://www.stadt-zuerich.ch/de/umwelt-und-energie/entsorgung/zueri-sack.html",
  zh: "https://www.stadt-zuerich.ch/de/umwelt-und-energie/entsorgung.html",
  zhAbfuhr: "https://www.stadt-zuerich.ch/de/umwelt-und-energie/entsorgung/wo-und-wann-entsorgen/abfuhr-hauskehricht.html",
  bs: "https://www.bs.ch/en/topics/umwelt-und-bauen/abfall-und-sauberkeit/abfallabfuhr",
  bsRec: "https://www.bs.ch/en/node/30264",
  be: "https://www.bern.ch/themen/umwelt-natur-und-energie/abfall",
  geCity: "https://www.geneve.ch/themes/environnement-urbain-espaces-verts/recyclage-dechets-menagers/ordures-menageres",
  geCanton: "https://www.ge.ch/dossier/reduisons-nos-dechets/mieux-trier-nos-dechets/tri-obligatoire",
  ls: "https://www.lausanne.ch/vie-pratique/dechets-recyclage/foire-aux-questions/faq-usagers-prives.html",
  pet: "https://www.petrecycling.ch/en",
  bafu: "https://www.bafu.admin.ch/bafu/en/home/topics/waste.html",
};

const cities = [
  { city: "Zurich", bag: "Blue Züri-Sack (10, 17, 35, 60, 110 L). Fee set by the city council; shop price is higher.", other: "Bags go in containers or public underground containers.", url: SRC.zhSack },
  { city: "Basel-Stadt", bag: "Bebbi-Sagg. From 1 Jan 2026: 10 L CHF 0.75, 17 L CHF 1.30, 35 L CHF 2.70. Old bags stay valid.", other: "Paper/cardboard collected on set days; Dräggwägg app for dates; Recyclingparks.", url: SRC.bs },
  { city: "Bern", bag: "City collects household waste, paper/cardboard and green waste.", other: "Enter your address on bern.ch for pickup dates; Entsorgungshöfe and Sammelstellen.", url: SRC.be },
  { city: "Geneva (city)", bag: "Waste in closed OKS-standard bags, placed in the building's container.", other: "Bins out from 7 pm the evening before until 6 am. Dates in the “Déchets Genève” app. Sorting is compulsory in the canton.", url: SRC.geCity },
  { city: "Lausanne", bag: "Taxed bags (taxe au sac); only bags of communes in the regional scheme are accepted.", other: "Fixed déchèteries (4 from 1 July 2025) and écopoints.", url: SRC.ls },
];

const PAGE_FAQS: Faq[] = [
  { q: "Why can't I use any rubbish bag?", a: "Most Swiss cities charge for household waste through official fee bags: the price of the bag includes the disposal fee (e.g. Züri-Sack in Zurich, Bebbi-Sagg in Basel, taxed bags in Lausanne)." },
  { q: "How much does a bag cost?", a: "In Basel-Stadt from 1 January 2026: 10 L CHF 0.75, 17 L CHF 1.30, 35 L CHF 2.70. In Zurich the city sets the fee and shops set a higher selling price; ERZ publishes the price range." },
  { q: "Where do PET bottles go?", a: "Into the separate PET collection, not household waste. PET-Recycling Schweiz has a collection point finder on its website." },
  { q: "What can I take to a Basel Recyclingpark for free?", a: "Glass, PET bottles, metal, batteries, cardboard, paper, electronics, fridges, fluorescent tubes and corks. Household waste, bulky items and some materials are charged." },
  { q: "When do I put out my rubbish in Geneva?", a: "In the City of Geneva, from 7 pm the evening before until 6 am on collection day, in a closed OKS-standard bag inside the container. The “Déchets Genève” app shows the days." },
  { q: "Is there an app for collection dates?", a: "Yes: Dräggwägg in Basel-Stadt and Déchets Genève in Geneva. In Bern you enter your address on bern.ch." },
  { q: "I have moved to another city. Are my old bags valid?", a: "Fee bags are local. Lausanne, for example, only accepts taxed bags from communes in its regional scheme. Buy the bags of your new commune." },
];

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }} className="hover:underline">{children}</a>;
}

const resources: { group: string; items: { name: string; what: string; url: string }[] }[] = [
  { group: "City waste offices", items: [
    { name: "Zurich (ERZ): Entsorgung", what: "What goes where, collection points", url: SRC.zh },
    { name: "Zurich: Züri-Sack", what: "Sizes, fees, where to buy", url: SRC.zhSack },
    { name: "Zurich: Household waste collection", what: "Collection by area", url: SRC.zhAbfuhr },
    { name: "Basel-Stadt: Waste collection", what: "Bebbi-Sagg prices, paper, green waste, Dräggwägg app", url: SRC.bs },
    { name: "Basel-Stadt: Recycling stations", what: "Glass, tin, aluminium, batteries; Recyclingparks", url: SRC.bsRec },
    { name: "Bern: Abfall", what: "Collection dates, Entsorgungshöfe, Sammelstellen", url: SRC.be },
    { name: "City of Geneva: Ordures ménagères", what: "Bags, containers, times, app", url: SRC.geCity },
    { name: "Canton of Geneva: Tri obligatoire", what: "Compulsory sorting under the cantonal waste law", url: SRC.geCanton },
    { name: "Lausanne: Waste FAQ", what: "Taxed bags, déchèteries, écopoints", url: SRC.ls },
  ] },
  { group: "National", items: [
    { name: "FOEN (BAFU): Waste", what: "Federal waste policy", url: SRC.bafu },
    { name: "PET-Recycling Schweiz", what: "PET bottle collection point finder", url: SRC.pet },
  ] },
];

export default function RecyclingPage() {
  return (
    <div>
      <PageHeader
        title="Waste & Recycling"
        subtitle="Fee bags, sorting rules and recycling points in Zurich, Basel, Bern, Geneva and Lausanne."
        badge="Waste Guide"
        heroImage="/images/heroes/living-recycling.webp"
        heroImageAlt="Recycling and waste separation guide for Switzerland"
        heroImagePosition="center 45%"
        breadcrumbs={[
          { label: "Living", href: "/living" },
          { label: "Recycling" },
        ]}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm">
        <section className="glass rounded-2xl p-6 border border-emerald-500/30">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>In short</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>• Household waste goes in your commune&apos;s <strong>official fee bag</strong>; the bag price includes disposal (<A href={SRC.bs}>Basel</A>, <A href={SRC.zhSack}>Zurich</A>).</li>
            <li>• Recyclables (glass, PET, aluminium, paper, batteries…) stay <strong>out of the bag</strong> (<A href={SRC.geCity}>Geneva</A>).</li>
            <li>• PET bottles go to a PET collection point (<A href={SRC.pet}>PET-Recycling</A>).</li>
            <li>• Every city has its own days and apps: Dräggwägg (Basel), Déchets Genève (Geneva).</li>
            <li>• Fee bags are local: buy the bags of the commune you live in.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>Step by step for newcomers</h2>
          <ol className="space-y-3">
            {[
              "Find your city's waste page (table below) and note your collection days.",
              "Buy the official fee bags of your commune at a shop.",
              "Set up separate containers at home: glass, PET, aluminium/tin, paper, cardboard, batteries, organic waste.",
              "Find your nearest recycling station or Recyclingpark / déchèterie.",
              "Put bags out only at the allowed times and in the allowed place.",
            ].map((t, i) => (
              <li key={i} className="glass rounded-xl p-4 flex gap-3" style={{ color: "var(--text-2)" }}>
                <span className="shrink-0 w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center">{i + 1}</span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>City by city</h2>
          <div className="glass rounded-2xl p-2" style={{ overflowX: "auto" }}>
            <table className="w-full text-left" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead><tr style={{ color: "var(--text)" }}><th className="p-3">City</th><th className="p-3">Household waste</th><th className="p-3">Good to know</th></tr></thead>
              <tbody>
                {cities.map((c) => (
                  <tr key={c.city} className="border-t align-top" style={{ borderColor: "var(--border)", color: "var(--text-2)" }}>
                    <td className="p-3 font-medium"><A href={c.url}>{c.city}</A></td>
                    <td className="p-3">{c.bag}</td>
                    <td className="p-3">{c.other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>Example: what goes where in Basel-Stadt</h2>
          <div className="glass rounded-2xl p-2" style={{ overflowX: "auto" }}>
            <table className="w-full text-left">
              <thead><tr style={{ color: "var(--text)" }}><th className="p-3">Item</th><th className="p-3">Where</th></tr></thead>
              <tbody style={{ color: "var(--text-2)" }}>
                {[
                  ["Non-recyclable household waste", "Bebbi-Sagg, collected on your street's days"],
                  ["Glass, tin, aluminium, batteries", "Public recycling stations"],
                  ["Paper and cardboard", "Street collection on scheduled days"],
                  ["Organic kitchen waste", "Bioklappe with Basler Bio-Sagg bags"],
                  ["Green waste", "Collection with a CHF 3 sticker, or your own/neighbourhood compost"],
                  ["Electronics, fridges, PET, larger amounts", "Recyclingpark (many items free)"],
                ].map(([i, w]) => (
                  <tr key={i} className="border-t" style={{ borderColor: "var(--border)" }}><td className="p-3 font-medium">{i}</td><td className="p-3">{w}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="p-3 text-xs" style={{ color: "var(--text-3)" }}>Sources: <A href={SRC.bs}>bs.ch waste collection</A>, <A href={SRC.bsRec}>bs.ch recycling stations</A>.</p>
          </div>
        </section>

        <section className="glass rounded-2xl p-6 border border-amber-500/20">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>Tips for Indians</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>• There is no informal kabadiwala: sorting is done by you, and the fee is in the bag.</li>
            <li>• Sorting well saves money: fewer fee bags. Geneva has made sorting compulsory (<A href={SRC.geCanton}>ge.ch</A>).</li>
            <li>• Ask your building manager where the containers and the paper collection point are.</li>
          </ul>
        </section>

        <section className="glass rounded-2xl p-6 border border-sky-500/20">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>Already living here?</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>• Basel prices rose on 1 January 2026; old Bebbi sacks remain valid (<A href={SRC.bs}>bs.ch</A>).</li>
            <li>• Lausanne reduced its fixed déchèteries to four from 1 July 2025 (<A href={SRC.ls}>lausanne.ch</A>).</li>
            <li>• Basel&apos;s Quartierentsorgungspunkt Kannenfeld closed on 28 July 2026 (<A href={SRC.bsRec}>bs.ch</A>).</li>
          </ul>
        </section>

        <section className="glass rounded-2xl p-6 border border-red-500/20">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>Common mistakes to avoid</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>• Using plain bags instead of the official fee bag.</li>
            <li>• Putting bags out too early (Geneva: not before 7 pm the evening before).</li>
            <li>• Throwing PET, glass or batteries in household waste.</li>
            <li>• Using fee bags from your previous commune after a move.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>Useful resources</h2>
          <div className="space-y-4">
            {resources.map((g) => (
              <div key={g.group} className="glass rounded-2xl p-5">
                <h3 className="font-semibold text-emerald-400 mb-3">{g.group}</h3>
                <ul className="space-y-2">
                  {g.items.map((r) => (<li key={r.url} style={{ color: "var(--text-2)" }}><A href={r.url}>{r.name}</A> — {r.what}</li>))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 text-sm">
        <section className="glass rounded-2xl p-6" style={{ color: "var(--text-2)" }}>
          <h2 className="text-lg font-bold mb-2" style={{ color: "var(--text)" }}>Official sources</h2>
          <ul className="space-y-1">
            <li>• <A href={SRC.zhSack}>City of Zurich: Züri-Sack</A></li>
            <li>• <A href={SRC.bs}>Basel-Stadt: Waste collection</A> · <A href={SRC.bsRec}>Recycling stations</A></li>
            <li>• <A href={SRC.be}>City of Bern: Abfall</A></li>
            <li>• <A href={SRC.geCity}>City of Geneva</A> · <A href={SRC.geCanton}>Canton of Geneva</A></li>
            <li>• <A href={SRC.ls}>Lausanne: Waste FAQ</A> · <A href={SRC.pet}>PET-Recycling Schweiz</A></li>
          </ul>
          <p className="mt-3 text-xs" style={{ color: "var(--text-3)" }}>Information checked 28 November 2026.</p>
          <p className="mt-3">Related: <Link href="/living/housing" style={{ color: "var(--in)" }}>Housing</Link> · <Link href="/living/first-30-days" style={{ color: "var(--in)" }}>First 30 days</Link></p>
        </section>
      </div>
    </div>
  );
}
