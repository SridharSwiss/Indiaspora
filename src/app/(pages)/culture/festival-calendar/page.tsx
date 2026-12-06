import GuideVideo from "@/components/guide/GuideVideo";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import KeyFacts from "@/components/guide/KeyFacts";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import RelatedGuides from "@/components/guide/RelatedGuides";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import { rich } from "@/lib/i18n/rich";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  const title = tr("Indian festival calendar 2027 in Switzerland");
  const description = tr("Diwali, Holi, Navratri, Onam, Pongal, Eid and more: official 2027 dates from the Government of India holiday list, and where Indians in Switzerland celebrate.");
  return {
    title,
    description,
    alternates: await seoAlternates("/culture/festival-calendar"),
    keywords: ["Diwali 2027 date", "Diwali Zurich 2027", "Holi Switzerland 2027", "Navratri 2027 Switzerland", "Indian festival calendar 2027", "Onam 2027", "Durga Puja Switzerland"],
    openGraph: { images: ["/opengraph-image.jpg"], title, description },
  };
}

// Primary source for every date below: Government of India, Department of Personnel & Training (DoPT),
// O.M. F.No. 12/2/2023-JCA (July 2026), "List of holidays for the year 2027" — Annexure I (gazetted) and Annexure II (restricted).
// https://dopt.gov.in/static/uploads/2026/08/2ffd159748162a48c025f7e6ca5807d5.pdf  (checked 2026-12-05)
const DOPT_2027 = "https://dopt.gov.in/static/uploads/2026/08/2ffd159748162a48c025f7e6ca5807d5.pdf";

type Row = { festival: string; date: string; list: "Gazetted" | "Restricted"; where?: string };

// "where" = where the festival is celebrated in Switzerland, only when confirmed on the organiser's own site.
const rows: Row[] = [
  { festival: "Makar Sankranti / Magha Bihu", date: "Thu 14 January 2027", list: "Restricted", where: "bmms" },
  { festival: "Pongal", date: "Fri 15 January 2027", list: "Restricted", where: "tamil" },
  { festival: "Guru Gobind Singh's Birthday", date: "Fri 15 January 2027", list: "Restricted", where: "gurdwara" },
  { festival: "Vasant Panchami", date: "Thu 11 February 2027", list: "Restricted" },
  { festival: "Maha Shivaratri", date: "Sat 6 March 2027", list: "Restricted", where: "temple" },
  { festival: "Id-ul-Fitr (Eid)", date: "Wed 10 March 2027", list: "Gazetted" },
  { festival: "Holika Dahan", date: "Mon 22 March 2027", list: "Restricted" },
  { festival: "Holi", date: "Tue 23 March 2027", list: "Gazetted", where: "holi" },
  { festival: "Ugadi / Gudi Padwa / Cheti Chand", date: "Wed 7 April 2027", list: "Restricted" },
  { festival: "Vaisakhi / Vishu / Tamil New Year", date: "Wed 14 April 2027", list: "Restricted", where: "gurdwara" },
  { festival: "Ram Navami", date: "Thu 15 April 2027", list: "Gazetted", where: "temple" },
  { festival: "Mahavir Jayanti", date: "Mon 19 April 2027", list: "Gazetted" },
  { festival: "Id-ul-Zuha (Bakrid)", date: "Mon 17 May 2027", list: "Gazetted" },
  { festival: "Buddha Purnima", date: "Thu 20 May 2027", list: "Gazetted" },
  { festival: "Rath Yatra", date: "Mon 5 July 2027", list: "Restricted" },
  { festival: "Independence Day of India", date: "Sun 15 August 2027", list: "Gazetted", where: "embassy" },
  { festival: "Raksha Bandhan", date: "Tue 17 August 2027", list: "Restricted" },
  { festival: "Janmashtami", date: "Wed 25 August 2027", list: "Gazetted", where: "temple" },
  { festival: "Ganesh Chaturthi", date: "Sat 4 September 2027", list: "Restricted" },
  { festival: "Onam (Thiruvonam)", date: "Sun 12 September 2027", list: "Restricted", where: "onam" },
  { festival: "Durga Puja (Maha Saptami to Maha Navami)", date: "Wed 6 – Fri 8 October 2027", list: "Restricted", where: "puja" },
  { festival: "Dussehra (Vijaya Dashami)", date: "Sat 9 October 2027", list: "Gazetted", where: "navratri" },
  { festival: "Karva Chauth", date: "Mon 18 October 2027", list: "Restricted" },
  { festival: "Diwali (Deepavali)", date: "Fri 29 October 2027", list: "Gazetted", where: "diwali" },
  { festival: "Govardhan Puja", date: "Sat 30 October 2027", list: "Restricted" },
  { festival: "Bhai Dooj", date: "Sun 31 October 2027", list: "Restricted" },
  { festival: "Chhath Puja", date: "Thu 4 November 2027", list: "Restricted" },
  { festival: "Guru Nanak's Birthday (Gurpurab)", date: "Sun 14 November 2027", list: "Gazetted", where: "gurdwara" },
  { festival: "Christmas Day", date: "Sat 25 December 2027", list: "Gazetted" },
];

// Organisers / places — each confirmed on its own website on 2026-12-05.
const where: Record<string, { text: string; links: { label: string; href: string; internal?: boolean }[] }> = {
  // bruhan-mms.org: "Makar Sankranti 2027" on 23 January 2027 in Basel (tilgul, Haldi-Kumkum, cultural programme, dinner)
  bmms: { text: "Bruhan Maharashtra Mandal Switzerland celebrates Makar Sankranti in Basel on Saturday 23 January 2027.", links: [{ label: "bruhan-mms.org", href: "https://bruhan-mms.org/" }] },
  tamil: { text: "Tamil associations and temples; see our temple and association lists.", links: [{ label: "Temples", href: "/community/spiritual", internal: true }, { label: "Associations", href: "/community/associations", internal: true }] },
  gurdwara: { text: "Gurdwaras in Switzerland hold the main Sikh celebrations.", links: [{ label: "Temples and gurdwaras", href: "/community/spiritual", internal: true }] },
  temple: { text: "Hindu temples and the Krishna temple in Zurich; check each temple's calendar.", links: [{ label: "Temples", href: "/community/spiritual", internal: true }] },
  // iagz.ch lists Holi, Dandiya/Navratri (Raas Garba) and Diwali among its events; swisspuja.org lists Durga Puja, Diwali and Holi
  holi: { text: "IAGZ (Zurich) and SwissPuja both list Holi celebrations.", links: [{ label: "iagz.ch", href: "https://iagz.ch" }, { label: "swisspuja.org", href: "https://www.swisspuja.org/" }] },
  embassy: { text: "The Embassy of India in Bern hosts the flag hoisting; associations hold their own events.", links: [{ label: "indembassybern.gov.in", href: "https://www.indembassybern.gov.in" }] },
  // keliswiss.org: Pononam (Onam celebration) — 2026 edition on 8 August 2026, i.e. Swiss Onam events can be weeks before Thiruvonam
  onam: { text: "Keli Switzerland holds its Pononam (Onam) celebration; in 2026 it was in August, ahead of Thiruvonam.", links: [{ label: "keliswiss.org", href: "https://www.keliswiss.org/" }] },
  puja: { text: "SwissPuja organises Durga Puja for the Bengali community in Switzerland.", links: [{ label: "swisspuja.org", href: "https://www.swisspuja.org/" }] },
  navratri: { text: "IAGZ runs Navratri Raas Garba and Dandiya nights in the Zurich area.", links: [{ label: "iagz.ch", href: "https://iagz.ch" }] },
  diwali: { text: "IAGZ and SwissPuja hold Diwali events; many associations host a Diwali evening in the weeks around the date.", links: [{ label: "iagz.ch", href: "https://iagz.ch" }, { label: "swisspuja.org", href: "https://www.swisspuja.org/" }] },
};

const faqs: Faq[] = [
  { q: "When is Diwali in 2027?", a: "The Government of India holiday list gives Diwali (Deepavali) as Friday 29 October 2027, with Naraka Chaturdasi on Thursday 28 October.", links: [{ label: "Upcoming events", href: "/events" }] },
  { q: "When is Holi in 2027?", a: "Holi is on Tuesday 23 March 2027 and Holika Dahan on Monday 22 March 2027, according to the official Government of India holiday list." },
  { q: "Are Indian festivals public holidays in Switzerland?", a: "No. Diwali, Holi and other Indian festivals are normal working days in Switzerland, so Swiss celebrations are usually held on the nearest weekend. Ask your employer early if you want a day off." },
  { q: "Why do Swiss celebrations not fall on the exact festival date?", a: "Associations book halls for Saturdays or Sundays, so a Diwali gala or Onam lunch can be one or more weeks before or after the date in India." },
  { q: "Why can my family calendar show a different date?", a: "Many festivals follow the lunar calendar, and regional panchangs or the time zone can shift a date by a day. Eid dates also depend on the moon sighting. Your temple or association will confirm its own date." },
  { q: "Where can I celebrate Durga Puja in Switzerland?", a: "SwissPuja organises Durga Puja for the Bengali community in Switzerland. Dates and venues are announced on its website." },
  { q: "Where can I find exact event dates and venues?", a: "Our events page lists celebrations once the organiser has published the date and venue on its own website.", links: [{ label: "Upcoming events", href: "/events" }] },
];

export default async function FestivalCalendarPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader
        title={tr("Indian festival calendar 2027")}
        subtitle={tr("Official 2027 festival dates, and where the community in Switzerland celebrates them.")}
        badge={tr("2027 dates")}
        gradient="from-rose-500 to-pink-600"
        heroImage="/images/heroes/culture-festival-calendar.webp"
        heroImageAlt={tr("Indian festival celebration in Switzerland")}
        heroImagePosition="center 20%"
        breadcrumbs={[{ label: tr("Culture & Arts"), href: tr.href("/culture") }, { label: tr("Festival calendar") }]}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <section className="space-y-3" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
          <p>{tr("Diwali falls on Friday 29 October 2027 and Holi on Tuesday 23 March 2027, according to the Government of India's official holiday list. In Switzerland these are normal working days, so associations usually celebrate on the nearest weekend.")}</p>
          <p>{rich(tr("The table below gives the official date in India and, where we could confirm it, who celebrates in Switzerland. For exact venues and tickets, see our <link>events page</link>."), { link: (c) => <Link href={tr.href("/events")} style={{ color: "var(--in)", fontWeight: 700 }}>{c}</Link> })}</p>
        </section>

        <KeyFacts checked="2026-12-05" facts={[
          { text: "Diwali (Deepavali) 2027 is on Friday 29 October.", source: DOPT_2027, sourceLabel: "dopt.gov.in" },
          { text: "Holi 2027 is on Tuesday 23 March, with Holika Dahan on Monday 22 March.", source: DOPT_2027, sourceLabel: "dopt.gov.in" },
          { text: "Dussehra (Vijaya Dashami) 2027 is on Saturday 9 October; Durga Puja Maha Saptami to Maha Navami runs from 6 to 8 October.", source: DOPT_2027, sourceLabel: "dopt.gov.in" },
          { text: "Onam (Thiruvonam) 2027 is on Sunday 12 September and Ganesh Chaturthi on Saturday 4 September.", source: DOPT_2027, sourceLabel: "dopt.gov.in" },
          { text: "Id-ul-Fitr is listed for Wednesday 10 March 2027; Islamic festival dates can change with the moon sighting.", source: DOPT_2027, sourceLabel: "dopt.gov.in" },
          { text: "Bruhan Maharashtra Mandal Switzerland celebrates Makar Sankranti in Basel on Saturday 23 January 2027.", source: "https://bruhan-mms.org/" },
        ]} />
          <div className="mt-6"><GuideVideo slug="indian-festivals-switzerland" /></div>

        <section>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("2027 festival dates")}</h2>
          <p className="text-sm mb-4" style={{ color: "var(--text-2)" }}>{tr("\"Gazetted\" holidays close central government offices in India; \"restricted\" holidays are optional. Both lists come from the same official order.")}</p>
          <table className="w-full text-sm">
            <thead>
              <tr><th className="text-left p-2">{tr("Festival")}</th><th className="text-left p-2">{tr("Date in India")}</th><th className="text-left p-2">{tr("Official list")}</th><th className="text-left p-2">{tr("Where in Switzerland")}</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const w = r.where ? where[r.where] : undefined;
                return (
                  <tr key={r.festival} style={{ borderTop: "1px solid var(--border-2)" }}>
                    <td className="p-2 font-semibold" style={{ color: "var(--text)" }}>{tr(r.festival)}</td>
                    <td className="p-2">{tr(r.date)}</td>
                    <td className="p-2">{tr(r.list)}</td>
                    <td className="p-2" style={{ color: "var(--text-2)" }}>
                      {w ? (
                        <>
                          {tr(w.text)}{" "}
                          {w.links.map((l) => l.internal
                            ? <Link key={l.href} href={tr.href(l.href)} className="mr-2" style={{ color: "var(--in)", fontWeight: 700 }}>{tr(l.label)}</Link>
                            : <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="mr-2" style={{ color: "var(--in)", fontWeight: 700 }}>{l.label}</a>)}
                        </>
                      ) : "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        <section className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Planning around a festival in Switzerland")}</h2>
          <ol className="list-decimal pl-5 space-y-2 text-sm" style={{ color: "var(--text-2)", lineHeight: 1.7 }}>
            <li>{tr("Check the date in India in the table above, then check your temple's or association's own calendar.")}</li>
            <li>{tr("Expect the Swiss celebration on a weekend, and book tickets early for popular Diwali and Navratri evenings.")}</li>
            <li>{tr("If you want the day itself off, ask your employer early; Indian festivals are not Swiss public holidays.")}</li>
            <li>{tr("Swiss schools do not close for Indian festivals; talk to the class teacher if your child will miss lessons.")}</li>
          </ol>
        </section>

        <section className="text-sm" style={{ color: "var(--text-2)" }}>
          <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Sources")}</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><a href={DOPT_2027} target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>{tr("Government of India, DoPT: list of holidays for the year 2027")}</a></li>
            <li><a href="https://iagz.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>iagz.ch</a> · <a href="https://www.swisspuja.org/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>swisspuja.org</a> · <a href="https://www.keliswiss.org/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>keliswiss.org</a> · <a href="https://bruhan-mms.org/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)" }}>bruhan-mms.org</a></li>
          </ul>
        </section>
      </div>

      <FaqSection faqs={faqs} />
      <RelatedGuides paths={["/events", "/culture/festivals", "/community/spiritual", "/community/associations"]} />
    </div>
  );
}
