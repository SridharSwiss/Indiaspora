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
 * KeyFacts sources (checked 2026-12-05): https://www.bs.ch/en/topics/umwelt-und-bauen/abfall-und-sauberkeit/abfallabfuhr, https://www.ge.ch/dossier/reduisons-nos-dechets/mieux-trier-nos-dechets/tri-obligatoire, https://www.stadt-zuerich.ch/de/umwelt-und-energie/entsorgung/zueri-sack.html
 */
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Waste & Recycling in Switzerland: Bag Fees"),
    description: tr("How rubbish works in Zurich, Basel, Bern, Geneva and Lausanne: official fee bags (Züri-Sack, Bebbi-Sagg), what goes where, recycling points and waste apps."),
    keywords: ["Züri-Sack", "Bebbi-Sagg price", "recycling Switzerland", "taxe au sac Lausanne", "waste Geneva", "recycling Zurich Indians"],
    alternates: await seoAlternates("/living/recycling"),
    openGraph: { images: ["/opengraph-image.jpg"],
      title: tr("Waste & Recycling in Switzerland"),
      description: tr("Fee bags, sorting and recycling points in Zurich, Basel, Bern, Geneva and Lausanne."),
    },
  };
}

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

export default async function RecyclingPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader width="4xl"
        title={tr("Waste & Recycling")}
        subtitle={tr("Fee bags, sorting rules and recycling points in Zurich, Basel, Bern, Geneva and Lausanne.")}
        badge={tr("Waste Guide")}
        heroImage="/images/heroes/living-recycling.webp"
        heroImageAlt={tr("Recycling and waste separation guide for Switzerland")}
        heroImagePosition="center 45%"
        breadcrumbs={[
          { label: tr("Living"), href: tr.href("/living") },
          { label: tr("Recycling") },
        ]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-3">
        <KeyFacts checked="2026-12-05" facts={[
        { text: "Zurich: household waste goes in the blue <b>Züri-Sack</b>, sold by most retailers; the shop sets the price, the city sets the disposal fee.", source: "https://www.stadt-zuerich.ch/de/umwelt-und-energie/entsorgung/zueri-sack.html" },
        { text: "Basel: official Bebbi-Sack bags cost CHF 1.30 (17 L) and CHF 2.70 (35 L) since 1 January 2026.", source: "https://www.bs.ch/en/topics/umwelt-und-bauen/abfall-und-sauberkeit/abfallabfuhr" },
        { text: "Basel: put bags out between 7 pm the evening before and 7 am on collection day; waste without an official bag can cost a CHF 200 fine.", source: "https://www.bs.ch/en/topics/umwelt-und-bauen/abfall-und-sauberkeit/abfallabfuhr" },
        { text: "Geneva has <b>no bag tax</b>, but the canton asks residents to sort glass and electronics out of the black bag.", source: "https://www.ge.ch/dossier/reduisons-nos-dechets/mieux-trier-nos-dechets/tri-obligatoire" },
        ]} />
        <p className="text-sm" style={{ color: "var(--text-2)" }}>{rich(tr("See also our guides on <l0>moving from India</l0>."), { l0: (c) => <Link href={tr.href("/living/moving-from-india")} style={{ color: "var(--in)", fontWeight: 600 }}>{c}</Link> })}</p>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-sm">
        <section className="glass rounded-2xl p-6 border border-emerald-500/30">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr("In short")}</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>{rich(tr("• Household waste goes in your commune's <b>official fee bag</b>; the bag price includes disposal (<link>Basel</link>, <link2>Zurich</link2>)."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <A href={SRC.bs}>{chunk}</A>, link2: (chunk) => <A href={SRC.zhSack}>{chunk}</A> })}</li>
            <li>{rich(tr("• Recyclables (glass, PET, aluminium, paper, batteries…) stay <b>out of the bag</b> (<link>Geneva</link>)."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <A href={SRC.geCity}>{chunk}</A> })}</li>
            <li>{rich(tr("• PET bottles go to a PET collection point (<link>PET-Recycling</link>)."), { link: (chunk) => <A href={SRC.pet}>{chunk}</A> })}</li>
            <li>{tr("• Every city has its own days and apps: Dräggwägg (Basel), Déchets Genève (Geneva).")}</li>
            <li>{tr("• Fee bags are local: buy the bags of the commune you live in.")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Step by step for newcomers")}</h2>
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
                <span>{tr(t)}</span>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("City by city")}</h2>
          <div className="glass rounded-2xl p-2" style={{ overflowX: "auto" }}>
            <table className="w-full text-left" style={{ fontVariantNumeric: "tabular-nums" }}>
              <thead><tr style={{ color: "var(--text)" }}><th className="p-3">{tr("City")}</th><th className="p-3">{tr("Household waste")}</th><th className="p-3">{tr("Good to know")}</th></tr></thead>
              <tbody>
                {cities.map((c) => (
                  <tr key={c.city} className="border-t align-top" style={{ borderColor: "var(--border)", color: "var(--text-2)" }}>
                    <td className="p-3 font-medium"><A href={c.url}>{tr(c.city)}</A></td>
                    <td className="p-3">{tr(c.bag)}</td>
                    <td className="p-3">{tr(c.other)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Example: what goes where in Basel-Stadt")}</h2>
          <div className="glass rounded-2xl p-2" style={{ overflowX: "auto" }}>
            <table className="w-full text-left">
              <thead><tr style={{ color: "var(--text)" }}><th className="p-3">{tr("Item")}</th><th className="p-3">{tr("Where")}</th></tr></thead>
              <tbody style={{ color: "var(--text-2)" }}>
                {[
                  ["Non-recyclable household waste", "Bebbi-Sagg, collected on your street's days"],
                  ["Glass, tin, aluminium, batteries", "Public recycling stations"],
                  ["Paper and cardboard", "Street collection on scheduled days"],
                  ["Organic kitchen waste", "Bioklappe with Basler Bio-Sagg bags"],
                  ["Green waste", "Collection with a CHF 3 sticker, or your own/neighbourhood compost"],
                  ["Electronics, fridges, PET, larger amounts", "Recyclingpark (many items free)"],
                ].map(([i, w]) => (
                  <tr key={i} className="border-t" style={{ borderColor: "var(--border)" }}><td className="p-3 font-medium">{tr(i)}</td><td className="p-3">{tr(w)}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="p-3 text-xs" style={{ color: "var(--text-3)" }}>{rich(tr("Sources: <link>bs.ch waste collection</link>, <link2>bs.ch recycling stations</link2>."), { link: (chunk) => <A href={SRC.bs}>{chunk}</A>, link2: (chunk) => <A href={SRC.bsRec}>{chunk}</A> })}</p>
          </div>
        </section>

        <section className="glass rounded-2xl p-6 border border-amber-500/20">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Tips for Indians")}</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>{tr("• There is no informal kabadiwala: sorting is done by you, and the fee is in the bag.")}</li>
            <li>{rich(tr("• Sorting well saves money: fewer fee bags. Geneva has made sorting compulsory (<link/>)."), { link: () => <A href={SRC.geCanton}>ge.ch</A> })}</li>
            <li>{tr("• Ask your building manager where the containers and the paper collection point are.")}</li>
          </ul>
        </section>

        <section className="glass rounded-2xl p-6 border border-sky-500/20">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Already living here?")}</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>{rich(tr("• Basel prices rose on 1 January 2026; old Bebbi sacks remain valid (<link/>)."), { link: () => <A href={SRC.bs}>bs.ch</A> })}</li>
            <li>{rich(tr("• Lausanne reduced its fixed déchèteries to four from 1 July 2025 (<link/>)."), { link: () => <A href={SRC.ls}>lausanne.ch</A> })}</li>
            <li>{rich(tr("• Basel's Quartierentsorgungspunkt Kannenfeld closed on 28 July 2026 (<link/>)."), { link: () => <A href={SRC.bsRec}>bs.ch</A> })}</li>
          </ul>
        </section>

        <section className="glass rounded-2xl p-6 border border-red-500/20">
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Common mistakes to avoid")}</h2>
          <ul className="space-y-2" style={{ color: "var(--text-2)" }}>
            <li>{tr("• Using plain bags instead of the official fee bag.")}</li>
            <li>{tr("• Putting bags out too early (Geneva: not before 7 pm the evening before).")}</li>
            <li>{tr("• Throwing PET, glass or batteries in household waste.")}</li>
            <li>{tr("• Using fee bags from your previous commune after a move.")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Useful resources")}</h2>
          <div className="space-y-4">
            {resources.map((g) => (
              <div key={g.group} className="glass rounded-2xl p-5">
                <h3 className="font-semibold text-emerald-400 mb-3">{tr(g.group)}</h3>
                <ul className="space-y-2">
                  {g.items.map((r) => (<li key={r.url} style={{ color: "var(--text-2)" }}><A href={r.url}>{tr(r.name)}</A> — {tr(r.what)}</li>))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />
      <RelatedGuides paths={["/living/housing", "/living/first-30-days", "/living/welcome"]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 text-sm">
        <p className="mt-3">{rich(tr("Related: <link>Housing</link> · <link2>First 30 days</link2>"), { link: (chunk) => <Link href={tr.href("/living/housing")} style={{ color: "var(--in)" }}>{chunk}</Link>, link2: (chunk) => <Link href={tr.href("/living/first-30-days")} style={{ color: "var(--in)" }}>{chunk}</Link> })}</p>
      </div>
    </div>
  );
}
