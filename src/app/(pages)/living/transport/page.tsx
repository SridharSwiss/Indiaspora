/*
 * Sources (checked 28 November 2026):
 * - https://www.sbb.ch/en/offers/half-fare-travelcard (Half Fare: adults CHF 190 → 195 from 13 Dec 2026; loyalty 170 → 175; youth 16–24 CHF 120, loyalty 100)
 * - https://www.sbb.ch/en/offers/ga-travelcard (GA adults 2nd class CHF 3,995; CHF 4,095 from 13 Dec 2026 per SBB price announcement)
 * - https://www.ch.ch/en/documents-and-register-extracts/driving-licence/exchanging-your-driving-licence/ (foreign licence 12 months; test for most non-EU; eye test)
 * - Operator facts link to each operator's own website.
 * KeyFacts sources (checked 2026-12-05): https://www.ch.ch/en/documents-and-register-extracts/driving-licence/exchanging-your-driving-licence/, https://www.sbb.ch/en/offers/ga-travelcard, https://www.sbb.ch/en/offers/half-fare-travelcard
 */
import OrgLogo from "@/components/ui/OrgLogo";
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
    title: tr("Public Transport in Switzerland for Indians"),
    description: tr("Swiss public transport for Indians: Half Fare Travelcard CHF 190, GA CHF 3,995 (higher from 13 Dec 2026), city networks and driving with an Indian licence."),
    alternates: await seoAlternates("/living/transport"),
    openGraph: { images: ["/opengraph-image.jpg"],
      title: tr("Public Transport in Switzerland for Indians"),
      description: tr("Half Fare Travelcard, GA, city networks and driving with an Indian licence."),
    },
  };
}

const IN_SHORT = [
  "Half Fare Travelcard: CHF 190/year for adults (CHF 195 from 13 December 2026); ages 16–24 CHF 120.",
  "GA Travelcard (unlimited travel): CHF 3,995 2nd class for adults, rising to CHF 4,095 from 13 December 2026. Check sbb.ch for the current 1st-class price.",
  "For daily commuting inside one city/region, a local zone pass from your network (ZVV, Unireso, TNW, Mobilis…) can be cheaper.",
  "Buy tickets before boarding — via the SBB app, your local network's app or machines.",
  "Your Indian driving licence is valid for 12 months after you move here; then you must exchange it.",
];

const passes = [
  { name: "Half Fare Travelcard (Halbtax)", url: "https://www.sbb.ch/en/offers/half-fare-travelcard", price: "Adults CHF 190 (from 13 Dec 2026: CHF 195) · renewal CHF 170 (→ 175) · 16–24: CHF 120", desc: "Reduces most public transport fares in Switzerland. The usual first purchase for new residents.", recommended: true },
  { name: "GA Travelcard", url: "https://www.sbb.ch/en/offers/ga-travelcard", price: "Adults 2nd class: CHF 3,995 · CHF 4,095 from 13 Dec 2026 (1st class: see sbb.ch)", desc: "Unlimited travel on most public transport. Check the SBB page for prices from 13 December 2026.", recommended: false },
  { name: "Local zone passes", url: "https://www.zvv.ch/en/home.html/home.html", price: "Prices set by each network", desc: "Monthly or annual passes for your fare zones — e.g. ZVV (Zurich), Unireso (Geneva), TNW (Basel), Mobilis (Vaud), Libero (Bern). See links below.", recommended: false },
];

const cities = [
  { city: "Zurich", network: "ZVV", url: "https://www.zvv.ch/en/home.html/home.html", note: "Integrated fare network for trams, buses, S-Bahn and boats in the canton of Zurich." },
  { city: "Geneva", network: "TPG / Unireso", url: "https://www.unireso.com/", note: "TPG runs trams and buses; Unireso is the Geneva fare network." },
  { city: "Basel", network: "BVB / TNW", url: "https://www.tnw.ch/", note: "BVB runs Basel's city trams and buses; TNW is the regional fare network." },
  { city: "Bern", network: "BERNMOBIL / Libero", url: "https://www.bernmobil.ch", note: "BERNMOBIL runs city trams and buses; Libero is the Bern fare network." },
  { city: "Lausanne", network: "tl / Mobilis", url: "https://www.t-l.ch", note: "tl runs the metro and buses; Mobilis is the Vaud fare network." },
];

const others = [
  { title: "Mobility car sharing", url: "https://www.mobility.ch/en/", note: "Swiss car-sharing cooperative — book by app for occasional trips." },
  { title: "PubliBike", url: "https://www.publibike.ch/en/", note: "Bike-sharing in many Swiss towns, booked by app." },
  { title: "Zurich Airport", url: "https://www.flughafen-zuerich.ch/en/passengers", note: "Train station under the airport; check onward connections in the SBB app." },
  { title: "Geneva Airport", url: "https://www.gva.ch/en", note: "Airport with its own train station; see the airport's access information." },
  { title: "Nightjet", url: "https://www.nightjet.com/en", note: "ÖBB overnight trains to other European cities." },
];

const RESOURCES: { group: string; items: { name: string; what: string; href: string }[] }[] = [
  { group: "Tickets & passes", items: [
    { name: "SBB — Half Fare Travelcard", what: "Prices, including the 13 Dec 2026 change", href: "https://www.sbb.ch/en/offers/half-fare-travelcard" },
    { name: "SBB — GA Travelcard", what: "Unlimited-travel pass prices", href: "https://www.sbb.ch/en/offers/ga-travelcard" },
    { name: "SBB timetable and tickets", what: "Journey planner and online tickets", href: "https://www.sbb.ch/en" },
  ] },
  { group: "Local networks by canton", items: [
    { name: "Zurich — ZVV", what: "Zone passes and tickets, canton of Zurich", href: "https://www.zvv.ch/en/home.html/home.html" },
    { name: "Geneva — Unireso", what: "Geneva fare network", href: "https://www.unireso.com/" },
    { name: "Geneva — TPG", what: "Geneva public transport operator", href: "https://www.tpg.ch/en" },
    { name: "Basel — TNW", what: "Northwestern Switzerland fare network", href: "https://www.tnw.ch/" },
    { name: "Basel — BVB", what: "Basel trams and buses", href: "https://www.bvb.ch/en/" },
    { name: "Bern — BERNMOBIL", what: "Bern trams and buses", href: "https://www.bernmobil.ch" },
    { name: "Vaud — Mobilis", what: "Vaud fare network", href: "https://www.mobilis-vaud.ch/" },
    { name: "Lausanne — tl", what: "Lausanne metro and buses", href: "https://www.t-l.ch" },
  ] },
  { group: "Driving licence — official", items: [
    { name: "ch.ch — Exchanging your driving licence", what: "12-month rule, test, eye exam", href: "https://www.ch.ch/en/documents-and-register-extracts/driving-licence/exchanging-your-driving-licence/" },
    { name: "Zurich — Strassenverkehrsamt", what: "Road traffic office, canton of Zurich", href: "https://www.zh.ch/de/sicherheitsdirektion/strassenverkehrsamt.html" },
    { name: "Geneva — Office cantonal des véhicules", what: "Road traffic office, Geneva", href: "https://www.ge.ch/organisation/office-cantonal-vehicules" },
    { name: "Bern — SVSA", what: "Road traffic office, canton of Bern", href: "https://www.svsa.sid.be.ch/" },
    { name: "Vaud — Service des automobiles", what: "Road traffic office, Vaud", href: "https://www.vd.ch/san" },
  ] },
  { group: "Other mobility", items: [
    { name: "Mobility", what: "Car sharing", href: "https://www.mobility.ch/en/" },
    { name: "PubliBike", what: "Bike sharing", href: "https://www.publibike.ch/en/" },
  ] },
];

const PAGE_FAQS: Faq[] = [
  { q: "How much is the Half Fare Travelcard?", a: "CHF 190 for adults 25+ (CHF 195 from 13 December 2026); CHF 170 loyalty price on renewal (CHF 175 from 13 December 2026). Ages 16–24 pay CHF 120." },
  { q: "Is the GA worth it?", a: "The adult 2nd-class GA costs CHF 3,995, rising to CHF 4,095 from 13 December 2026. It pays off only if your yearly ticket spending with Half Fare would be higher — compare with your commute price." },
  { q: "Half Fare or a local zone pass?", a: "For a daily commute within one region, a zone pass from your local network is often the better fit; many people combine it with a Half Fare for other trips." },
  { q: "How long can I drive with my Indian licence?", a: "12 months after moving to Switzerland. After that you need a Swiss licence; for most non-EU licences a driving test is required, plus an eye test.", links: [{ label: "Driving licence guide", href: "/living/driving-license" }] },
  { q: "What if I exchange my licence late?", a: "Exchange is still possible after the year, but you may have to pay a fine." },
  { q: "Are there discounts for children?", a: "Ask SBB or your local network — family and child offers are set by them." , links: [{ label: "Family guide", href: "/living/family" }] },
];

const linkCls = "text-sky-400 hover:underline";

export default async function TransportPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader width="4xl"
        title={tr("Transport in Switzerland")}
        subtitle={tr("Passes, city networks and driving with an Indian licence — for newcomers and long-term residents.")}
        badge={tr("Transport Guide")}
        gradient="from-sky-500 to-blue-500"
        heroImage="/images/heroes/living-transport.webp"
        heroImageAlt={tr("Swiss transport guide for Indians — SBB trains and trams")}
        heroImagePosition="center 30%"
        breadcrumbs={[
          { label: tr("Living in Switzerland"), href: tr.href("/living") },
          { label: tr("Transport") },
        ]}
      />
      {tr.locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-3">
        <KeyFacts checked="2026-12-05" facts={[
        { text: "Half Fare Travelcard for adults: <b>CHF 190</b> a year, <b>CHF 195</b> from 13 December 2026 (renewal CHF 170, then CHF 175).", source: "https://www.sbb.ch/en/offers/half-fare-travelcard" },
        { text: "Half Fare for young people aged 16 to 24: CHF 120 a year (renewal CHF 100), unchanged on 13 December 2026.", source: "https://www.sbb.ch/en/offers/half-fare-travelcard" },
        { text: "GA Travelcard, adults 2nd class: CHF 3,995 a year (check sbb.ch for prices from 13 December 2026).", source: "https://www.sbb.ch/en/offers/ga-travelcard" },
        { text: "You can drive on an Indian licence for <b>12 months</b> after moving here; then exchange it, usually with a driving test and an eye test.", source: "https://www.ch.ch/en/documents-and-register-extracts/driving-licence/exchanging-your-driving-licence/" },
        ]} />
        <p className="text-sm" style={{ color: "var(--text-2)" }}>{rich(tr("See also our guides on <l0>moving from India</l0>."), { l0: (c) => <Link href={tr.href("/living/moving-from-india")} style={{ color: "var(--in)", fontWeight: 600 }}>{c}</Link> })}</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <div className="glass rounded-2xl p-6 border border-sky-500/30">
          <h2 className="text-lg font-bold mb-3 text-sky-400">{tr("In short")}</h2>
          <ul className="space-y-2 text-sm" style={{ color: "var(--text)" }}>
            {IN_SHORT.map((b) => (<li key={b} className="flex gap-2"><span className="text-sky-400">•</span>{tr(b)}</li>))}
          </ul>
        </div>

        <section>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Travel Passes")}</h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-2)" }}>{tr("Prices from SBB, checked 28 November 2026.")}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {passes.map((p) => (
              <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className={`glass card-hover rounded-2xl p-5 block group ${p.recommended ? 'border border-sky-500/40' : ''}`}>
                <div className="flex items-start justify-between mb-2">
                  <OrgLogo name={p.name} />
                  <h3 className="text-base font-semibold group-hover:text-sky-400 transition-colors" style={{ color: "var(--text)" }}>{tr(p.name)}</h3>
                  {p.recommended && <span className="text-xs px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300">{tr("Start here")}</span>}
                </div>
                <p className="text-sm text-sky-400 font-medium mb-2" style={{ fontVariantNumeric: "tabular-nums" }}>{p.price}</p>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(p.desc)}</p>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("City Networks")}</h2>
          <div className="space-y-3">
            {cities.map((c) => (
              <a key={c.city} href={c.url} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-2xl p-5 flex items-start gap-4">
                <div className="w-24 text-center flex-shrink-0">
                  <p className="text-sm font-bold" style={{ color: "var(--text)" }}>{tr(c.city)}</p>
                  <p className="text-xs text-sky-400">{tr(c.network)}</p>
                </div>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(c.note)}</p>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Beyond Trains")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {others.map(item => (
              <a key={item.title} href={item.url} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-2xl p-5 block group">
                <h3 className="text-sm font-semibold mb-2 group-hover:text-sky-400 transition-colors" style={{ color: "var(--text)" }}>{tr(item.title)}</h3>
                <p className="text-xs" style={{ color: "var(--text-2)" }}>{tr(item.note)}</p>
              </a>
            ))}
          </div>
        </section>

        <div className="glass rounded-2xl p-6 border border-sky-500/20">
          <h3 className="text-base font-semibold text-sky-400 mb-2">{tr("Driving in Switzerland with an Indian Licence")}</h3>
          <p className="text-sm mb-3" style={{ color: "var(--text-2)" }}>{rich(tr("If you live in Switzerland, you may drive with your foreign licence for <b>12 months</b> after moving here. Then you must exchange it for a Swiss licence at your cantonal road traffic office."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</p>
          <p className="text-sm" style={{ color: "var(--text-2)" }}>{rich(tr("For most non-EU/EEA licences, including Indian ones, you must pass a driving test; everyone must bring the original licence and take an eye test. Late exchange is possible but may cost a fine. Details: <link/> · <link2>our driving licence guide</link2>."), { link: () => <a href="https://www.ch.ch/en/documents-and-register-extracts/driving-licence/exchanging-your-driving-licence/" target="_blank" rel="noopener noreferrer" className={linkCls}>ch.ch</a>, link2: (chunk) => <Link href={tr.href("/living/driving-license")} className={linkCls}>{chunk}</Link> })}</p>
        </div>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Already living here?")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-2 text-sm" style={{ color: "var(--text-2)" }}>
            <li>{rich(tr("• <b>Renew your Half Fare without a break</b> to get the loyalty price (CHF 170, CHF 175 from 13 December 2026) instead of CHF 190/195."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
            <li>• <strong style={{ color: "var(--text)" }}>{tr("Turning 25?")}</strong>{" "}{tr("The youth price (CHF 120) ends; the adult price applies.")}</li>
            <li>• <strong style={{ color: "var(--text)" }}>{tr("Changed job or home?")}</strong>{" "}{tr("Re-check whether a local zone pass, Half Fare or GA fits your new commute.")}</li>
            <li>{rich(tr("• <b>Moved commune?</b> Update your address (see <link>First 30 days</link>)."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: (chunk) => <Link href={tr.href("/living/first-30-days")} className={linkCls}>{chunk}</Link> })}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Common mistakes to avoid")}</h2>
          <ul className="glass rounded-2xl p-6 space-y-2 text-sm" style={{ color: "var(--text-2)" }}>
            <li>{tr("• Boarding without a valid ticket — buy before you travel.")}</li>
            <li>{tr("• Buying a GA before checking whether Half Fare or a zone pass is cheaper for you.")}</li>
            <li>{tr("• Forgetting the 12-month deadline for your Indian driving licence.")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("Useful resources")}</h2>
          <div className="space-y-6">
            {RESOURCES.map((g) => (
              <div key={g.group}>
                <h3 className="text-sm font-bold uppercase tracking-wide mb-3 text-sky-400">{tr(g.group)}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {g.items.map((r) => (
                    <a key={r.href} href={r.href} target="_blank" rel="noopener noreferrer" className="glass card-hover rounded-xl p-4 block">
                      <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>{tr(r.name)} ↗</p>
                      <p className="text-xs" style={{ color: "var(--text-3)" }}>{tr(r.what)}</p>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />
      <RelatedGuides paths={["/living/driving-license", "/living/first-30-days", "/travel", "/cities/zurich"]} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      </div>
    </div>
  );
}
