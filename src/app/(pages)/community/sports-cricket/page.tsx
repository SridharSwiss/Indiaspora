import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import KeyFacts from "@/components/guide/KeyFacts";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import RelatedGuides from "@/components/guide/RelatedGuides";
import { getTr, seoAlternates } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  const title = tr("Cricket and sports clubs in Switzerland");
  const description = tr("Play cricket in Switzerland: Cricket Switzerland clubs in Zurich, Geneva, Basel, Bern and more, leagues and youth cricket, plus how to find a badminton club.");
  return {
    title,
    description,
    alternates: await seoAlternates("/community/sports-cricket"),
    keywords: ["cricket Switzerland", "cricket club Zurich", "cricket club Geneva", "cricket Basel", "Cricket Switzerland league", "badminton club Zurich"],
    openGraph: { images: ["/opengraph-image.jpg"], title, description },
  };
}

// Club list from Cricket Switzerland's own member list (cricketswitzerland.ch, checked 2026-12-05).
// Only clubs whose name states a place are grouped by city here.
const clubsByCity: { city: string; clubs: string[] }[] = [
  { city: "Zurich", clubs: ["CC Zurich", "Zurich Crickets CC", "Zurich Lions CC", "Zurich Sapphires CC"] },
  { city: "Geneva", clubs: ["Geneva CC", "Geneva United CC", "Geneva International CC", "Geneva Sri Lankans CC", "Geneva XI Stars CC", "Geneva Region Youth CC", "L'Association Genevoise de Cricket"] },
  { city: "Basel", clubs: ["Basel CC", "Basel Dragons Juniors CC"] },
  { city: "Bern", clubs: ["Berne CC"] },
  { city: "Vaud", clubs: ["Cossonay CC", "Gingins CC"] },
  { city: "Other regions", clubs: ["Aargau CC", "CC Wettingen", "Luzern CC", "Olten CC", "St. Gallen CC", "St. Moritz CC", "Winterthur CC", "Zug CC"] },
];

const competitions = [
  "CSPL 45 Over League", "CSNL 40 Over League", "CSRL 40 Over League",
  "Mr. Pickwick Cup T20 Championship", "Cricketer Pro Cup T20 Division II", "Cricket Switzerland T10 Competition", "Cricket-On-Ice",
];

const faqs: Faq[] = [
  { q: "Is cricket an official sport in Switzerland?", a: "Yes. Cricket Switzerland became a member of Swiss Olympic in 2018 and an Associate Member of the ICC in 2021." },
  { q: "How do I join a cricket club in Switzerland?", a: "Pick a club near you from Cricket Switzerland's member list and contact it before the season." },
  { q: "Which cricket leagues are there?", a: "Cricket Switzerland runs 40- and 45-over leagues (CSPL, CSNL, CSRL), T20 and T10 competitions, and Cricket-On-Ice in winter." },
  { q: "Is there cricket for children?", a: "Yes. Cricket Switzerland runs youth competitions at U11, U13, U15 and U19 level, and there are junior clubs such as Basel Dragons Juniors and Geneva Region Youth." },
  { q: "Is there women's cricket in Switzerland?", a: "Yes, Cricket Switzerland runs women's domestic cricket. Ask a club near you about training." },
  { q: "How do I find a badminton club?", a: "Swiss Badminton has a club search on its website with more than 250 member clubs. You need a club licence to play interclub matches." },
  { q: "Are there Indian sports associations?", a: "The Association of Indian Sports & Culture Zug is listed among local clubs by the municipality of Risch-Rotkreuz. Many Indian associations also hold sports days; check our associations list." },
];

export default async function SportsCricketPage() {
  const tr = await getTr();
  const a = { target: "_blank", rel: "noopener noreferrer", style: { color: "var(--in)", fontWeight: 700 } } as const;
  return (
    <div>
      <PageHeader
        title={tr("Cricket and community sports")}
        subtitle={tr("Cricket clubs, leagues and other sports for the Indian community in Switzerland.")}
        badge={tr("Sports")}
        heroImage="/images/heroes/community-sports-cricket.webp"
        heroImageAlt={tr("Sports and community life in Switzerland")}
        breadcrumbs={[{ label: tr("Community"), href: tr.href("/community") }, { label: tr("Cricket and sports") }]}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <section className="space-y-3" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
          <p>{tr("Yes, you can play proper league cricket in Switzerland. Cricket Switzerland, the national body, lists more than 30 member clubs, with several each in Zurich and Geneva, and runs leagues, T20 and T10 cups, youth and women's cricket.")}</p>
          <p>{tr("For badminton and other sports, the Swiss national federations have club finders. Joining a Swiss Verein (club) is also one of the easiest ways to make local friends.")}</p>
        </section>

        <KeyFacts checked="2026-12-05" facts={[
          { text: "Cricket Switzerland's history goes back to 1980, when four clubs founded the first national association in Bern.", source: "https://cricketswitzerland.ch/about/history/" },
          { text: "Switzerland was an ICC Affiliate from 1985 and became an ICC Associate Member in 2021.", source: "https://cricketswitzerland.ch/about/history/" },
          { text: "Cricket Switzerland has been a member of Swiss Olympic since 2018.", source: "https://cricketswitzerland.ch/about/history/" },
          { text: "Youth competitions run at U11, U13, U15 and U19 level, and there is women's domestic cricket.", source: "https://cricketswitzerland.ch/" },
          { text: "Swiss Badminton's club search lists more than 250 member clubs.", source: "https://www.swiss-badminton.ch/breitensport/badminton-spielen/club-und-centersuche/clubs/", sourceLabel: "swiss-badminton.ch" },
        ]} />

        <section>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Cricket clubs by region")}</h2>
          <table className="w-full text-sm">
            <thead><tr><th className="text-left p-2">{tr("Region")}</th><th className="text-left p-2">{tr("Member clubs")}</th></tr></thead>
            <tbody>
              {clubsByCity.map((r) => (
                <tr key={r.city} style={{ borderTop: "1px solid var(--border-2)" }}>
                  <td className="p-2 font-semibold" style={{ color: "var(--text)" }}>{tr(r.city)}</td>
                  <td className="p-2" style={{ color: "var(--text-2)" }}>{r.clubs.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-sm mt-3" style={{ color: "var(--text-2)" }}>
            {tr("Contact details for each club are on Cricket Switzerland's member list:")} <a href="https://cricketswitzerland.ch/about/members/" {...a}>cricketswitzerland.ch</a>
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Leagues and competitions")}</h2>
          <ul className="list-disc pl-5 text-sm space-y-1" style={{ color: "var(--text-2)" }}>
            {competitions.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </section>

        <section className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("How to start playing")}</h2>
          <ol className="list-decimal pl-5 space-y-2 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
            <li>{tr("Choose a club near your home or work from the member list.")}</li>
            <li>{tr("Contact the club in winter or early spring, before the outdoor season starts.")}</li>
            <li>{tr("Go to a training session; ask the club about trial sessions and membership fees.")}</li>
          </ol>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Badminton and other sports")}</h2>
          <ul className="space-y-3 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
            <li><a href="https://www.swiss-badminton.ch/breitensport/badminton-spielen/club-und-centersuche/clubs/" {...a}>Swiss Badminton</a> — {tr("national federation with a search for clubs and badminton centres near you.")}</li>
            <li><a href="https://www.zg.ch/behoerden/gemeinden/risch-rotkreuz/gemeinde/freizeit-und-sport/vereine/association-of-indian-sports-culture-zug" {...a}>Association of Indian Sports &amp; Culture Zug</a> — {tr("listed among local clubs by the municipality of Risch-Rotkreuz (canton of Zug).")}</li>
          </ul>
        </section>

        <section className="text-sm" style={{ color: "var(--text-2)" }}>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Sources")}</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><a href="https://cricketswitzerland.ch/" {...a}>cricketswitzerland.ch</a> · <a href="https://cricketswitzerland.ch/about/history/" {...a}>{tr("History of Cricket in Switzerland")}</a></li>
            <li><a href="https://www.swiss-badminton.ch/" {...a}>swiss-badminton.ch</a> · <a href="https://www.zg.ch/" {...a}>zg.ch</a></li>
          </ul>
        </section>
      </div>

      <FaqSection faqs={faqs} />
      <RelatedGuides paths={["/community/associations", "/living/insurance", "/cities/zurich", "/cities/geneva"]} />
    </div>
  );
}
