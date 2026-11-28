export const revalidate = 0;
import FaqSection, { type Faq } from "@/components/ui/FaqSection";

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Indian Community Events in Switzerland 2026 — Diwali, Navratri, Puja & More",
  description: "Upcoming Indian cultural events in Switzerland 2026 — Diwali Zurich, Navratri Garba, Durga Puja, SICC networking evenings, and festivals across Zurich, Geneva, Basel and Bern.",
  keywords: ["Indian events Switzerland 2026", "Diwali events Zurich 2026", "Navratri Switzerland", "Indian cultural events Zurich", "Durga Puja Switzerland", "Indian festival events Switzerland", "SICC events", "IAGZ events Zurich"],
  openGraph: {
    title: "Indian Community Events Switzerland 2026",
    description: "Diwali, Navratri Garba, Durga Puja, and Indian cultural events across Zurich, Geneva, Basel and Bern.",
  },
};
import PageHeader from "@/components/ui/PageHeader";
import { UPCOMING_EVENTS } from "@/lib/data";
import { createAdminClient } from "@/lib/supabase/admin";
import { EventsGrid } from "@/components/ui/EventsGrid";

const MONTHS: Record<string, number> = {
  jan: 0, january: 0, feb: 1, february: 1, mar: 2, march: 2,
  apr: 3, april: 3, may: 4, jun: 5, june: 5, jul: 6, july: 6,
  aug: 7, august: 7, sep: 8, sept: 8, september: 8, oct: 9, october: 9,
  nov: 10, november: 10, dec: 11, december: 11,
};

import { parseEventDate as parseLoose } from "@/lib/campaigns/events";

function parseEventDate(dateStr: string): Date {
  const strict = parseStrict(dateStr);
  if (strict.getFullYear() !== 9999) return strict;
  const loose = parseLoose(dateStr ?? "");
  return loose ? new Date(loose.getUTCFullYear(), loose.getUTCMonth(), loose.getUTCDate()) : strict;
}

function parseStrict(dateStr: string): Date {
  if (!dateStr) return new Date(9999, 0, 1);
  // Normalise ordinal suffixes: "29th" → "29", "1st" → "1"
  const s = dateStr.trim().replace(/(\d+)(st|nd|rd|th)\b/gi, "$1");

  // "15 Oct 2026" or "15 October 2026"
  let m = s.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (m) {
    const mo = MONTHS[m[2].toLowerCase()];
    if (mo !== undefined) return new Date(+m[3], mo, +m[1]);
  }

  // "Oct 15, 2026" or "October 15, 2026"
  m = s.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
  if (m) {
    const mo = MONTHS[m[1].toLowerCase()];
    if (mo !== undefined) return new Date(+m[3], mo, +m[2]);
  }

  // "Oct 2026" or "October 2026" — no day, use 1st
  m = s.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (m) {
    const mo = MONTHS[m[1].toLowerCase()];
    if (mo !== undefined) return new Date(+m[2], mo, 1);
  }

  // ISO "2026-10-15"
  m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return new Date(+m[1], +m[2] - 1, +m[3]);

  // "15/10/2026" or "15.10.2026"
  m = s.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/);
  if (m) return new Date(+m[3], +m[2] - 1, +m[1]);

  return new Date(9999, 0, 1);
}

const monthlyCalendar = [
  { month: "January", events: ["TASC Pongal Celebration (Tamil community, Zurich & Geneva)", "Lohri Night (Punjabi community, Zurich & Bern)", "Makar Sankranti / Uttarayan kite festival puja", "Gujarati Samaj New Year celebrations"] },
  { month: "February", events: ["Valentine's Bollywood Night (Zurich & Basel)", "Vasant Panchami / Saraswati Puja", "IAGZ winter social mixer"] },
  { month: "March", events: ["IAGZ Holi Rang Barse (Landiwiese, Zurich — late March)", "Holi ONE Color Festival (Zurich, public event)", "Ugadi / Gudi Padwa / Telugu & Maharashtrian New Year", "Ram Navami puja"] },
  { month: "April", events: ["Baisakhi Bhangra Night (Sikh community, Zurich & Basel)", "Tamil New Year / Puthandu (TASC, Geneva)", "Hanuman Jayanti puja", "Spring social events (various associations)"] },
  { month: "May", events: ["InBa India Basel Festival (Theater Basel, May–Jun)", "Buddha Purnima / Vesak", "SICC Spring Business Networking", "Eid celebrations (Indian Muslim community)"] },
  { month: "June", events: ["ISKCON Rath Yatra (Zurich city streets)", "InBa India Basel Festival (Theater Basel, closing)", "Vat Savitri puja", "Summer sports tournament (ISSC badminton, Wetzikon)"] },
  { month: "July", events: ["Guru Purnima (ISKCON & temple communities)", "Bollywood Dance Workshop (Zurich & Geneva)", "Swiss-India Business Forum (SICC networking)", "Kargil Vijay Diwas community gathering"] },
  { month: "August", events: ["Indian Independence Day flag hoisting (Embassy of India, Berne, Aug 15)", "Onam Sadya celebrations (Kerala community, Zurich & Geneva)", "Janmashtami puja and cultural program", "Summer food festival and pop-ups"] },
  { month: "September", events: ["Ganesh Chaturthi utsav (Zurich & Basel)", "Swiss India Business Summit (Kursaal Bern)", "IAGZ Navratri Raas Garba (late September)", "TeluguSwiss Annual Cultural Evening"] },
  { month: "October", events: ["IAGZ Navratri Garba Night (Zurich, 9–10 nights)", "SwissPuja Durga Puja (Schwerzisaal, Langnau am Albis)", "PrangaN@Swiss Durga Pujo (Lausanne)", "Dussehra / Vijaya Dashami celebrations", "Karwa Chauth community event"] },
  { month: "November", events: ["IAGZ Diwali Gala (Mattenhofsaal, Zurich — late Nov)", "ICAS Diwali Night (Basel)", "Diwali events (Geneva, Bern, Lausanne)", "Gujarati Samaj Annakut", "Bhai Dooj & Chhath Puja gatherings"] },
  { month: "December", events: ["Year-end community gala (IAGZ)", "Margazhi Utsav / India Fest (Carnatic music, Zurich)", "Advent Indian bazaar and food sale", "Christmas-Bollywood fusion social", "New Year's Eve Indian community party"] },
];

async function getDbEvents() {
  try {
    const supabase = createAdminClient();
    const { data } = await supabase
      .from("events")
      .select("*")
      .eq("event_status", "approved")
      .order("date", { ascending: true, nullsFirst: false });
    return data ?? [];
  } catch {
    return [];
  }
}

type EventItem = {
  title: string;
  date: string;
  location: string;
  category: string;
  description: string;
  organiser?: string;
  color: string;
  url: string;
  image: string;
  daysUntil?: number;
  _parsed: Date;
};

const PAGE_FAQS: Faq[] = [
  { q: "Where can I find Indian events in Switzerland?", a: "This page lists upcoming Indian community events across Switzerland, including festivals, cultural evenings, spiritual events and networking, each linked to the organiser's official page." },
  { q: "How do I submit my event to Indiaspora?", a: "Use the event submission form with the title, date, venue, organiser and an official link or poster. We review every event before it goes live.", links: [{ label: "Submit an event", href: "/events/submit" }] },
  { q: "When is Diwali celebrated in Switzerland?", a: "Indian associations hold Diwali celebrations across Switzerland from late October into December, often on weekends after the festival date. Check this page and the organisers' sites for confirmed dates.", links: [{ label: "Festivals guide", href: "/culture/festivals" }] },
  { q: "Are events listed here verified?", a: "Curated events are only added when the date, title and organiser can be confirmed on the organiser's own website. Community-submitted events are reviewed before publication." },
];

export default async function EventsPage() {
  const dbEvents = await getDbEvents();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const toItem = (e: Record<string, string>): EventItem => ({
    title: e.title,
    date: e.date,
    location: e.location,
    category: e.category,
    description: e.description,
    organiser: e.organiser,
    color: e.color ?? "bg-violet-500",
    url: e.url ?? "",
    image: e.image_url ?? e.image ?? "",
    _parsed: parseEventDate(e.date),
  });

  const submittedItems: EventItem[] = dbEvents.map(toItem);
  const curatedItems: EventItem[] = UPCOMING_EVENTS.map((e) => ({
    ...e,
    image: (e as { image?: string }).image ?? "",
    _parsed: parseEventDate(e.date),
  }));

  const thisMonth = today.getMonth();
  const thisYear  = today.getFullYear();

  const FALLBACK_TIME = new Date(9999, 0, 1).getTime();
  const MS_PER_DAY = 86_400_000;

  const daysUntil = (parsed: Date) => {
    if (parsed.getTime() === FALLBACK_TIME) return undefined;
    const diff = parsed.getTime() - today.getTime();
    return diff >= 0 ? Math.ceil(diff / MS_PER_DAY) : undefined;
  };

  // Submitted events: pure ascending by date (nearest first); unparseable last
  const submittedAscSort = (a: EventItem, b: EventItem) => {
    const aFallback = a._parsed.getTime() === FALLBACK_TIME;
    const bFallback = b._parsed.getTime() === FALLBACK_TIME;
    if (aFallback && !bFallback) return 1;
    if (!aFallback && bFallback) return -1;
    return a._parsed.getTime() - b._parsed.getTime();
  };

  // Curated: current month first, then future months ascending; unparseable last
  const monthFirstSort = (a: EventItem, b: EventItem) => {
    const aFallback = a._parsed.getTime() === FALLBACK_TIME;
    const bFallback = b._parsed.getTime() === FALLBACK_TIME;
    if (aFallback && !bFallback) return 1;
    if (!aFallback && bFallback) return -1;
    const aCurrent = a._parsed.getFullYear() === thisYear && a._parsed.getMonth() === thisMonth;
    const bCurrent = b._parsed.getFullYear() === thisYear && b._parsed.getMonth() === thisMonth;
    if (aCurrent && !bCurrent) return -1;
    if (!aCurrent && bCurrent) return 1;
    return a._parsed.getTime() - b._parsed.getTime();
  };

  const addDaysUntil = (items: EventItem[]) =>
    items.map(e => ({ ...e, daysUntil: daysUntil(e._parsed) }));

  const submittedUpcoming = addDaysUntil(submittedItems.filter(e => e._parsed >= today && e._parsed.getTime() !== FALLBACK_TIME).sort(submittedAscSort));
  const submittedPast     = submittedItems.filter(e => e._parsed < today).sort((a, b) => b._parsed.getTime() - a._parsed.getTime());
  const curatedUpcoming   = curatedItems.filter(e => e._parsed >= today).sort(monthFirstSort);
  const curatedPast       = curatedItems.filter(e => e._parsed < today).sort((a, b) => b._parsed.getTime() - a._parsed.getTime());

  const strip = (items: EventItem[]) => items.map(({ _parsed: _, ...e }) => e);

  // Banner: approved event within 14 days, else the next upcoming curated event
  const twoWeeksOut = new Date(today);
  twoWeeksOut.setDate(twoWeeksOut.getDate() + 14);
  const featuredRaw = submittedUpcoming.find(e => e._parsed >= today && e._parsed <= twoWeeksOut)
    ?? curatedUpcoming.find(e => e.image) ?? curatedUpcoming[0] ?? null;
  const featured = featuredRaw ? (({ _parsed: _, ...e }) => e)(featuredRaw) : undefined;

  // Event structured data for Google and AI answer engines (upcoming events with a known date)
  const eventsLd = [...submittedUpcoming, ...curatedUpcoming].slice(0, 30).map(e => ({
    "@context": "https://schema.org", "@type": "Event", name: e.title,
    startDate: `${e._parsed.getFullYear()}-${String(e._parsed.getMonth() + 1).padStart(2, "0")}-${String(e._parsed.getDate()).padStart(2, "0")}`,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode", eventStatus: "https://schema.org/EventScheduled",
    location: { "@type": "Place", name: e.location, address: { "@type": "PostalAddress", addressLocality: e.location, addressCountry: "CH" } },
    ...(e.description ? { description: e.description } : {}),
    ...(e.organiser ? { organizer: { "@type": "Organization", name: e.organiser, ...(e.url ? { url: e.url } : {}) } } : {}),
    ...(e.url ? { url: e.url } : {}),
    ...(e.image ? { image: e.image.startsWith("http") ? e.image : `https://indiaspora.ch${e.image}` } : {}),
  }));

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventsLd) }} />
      <PageHeader
        title="Indian Events in Switzerland 2026"
        subtitle="From Diwali melas and Garba nights to business summits and food festivals — never miss an event in the Swiss-Indian calendar."
        badge="100+ Events/Year"
        gradient="from-violet-500 to-purple-600"
        heroImage="/hero-events.webp"
        heroImageAlt="Indiaspora Switzerland large outdoor events with Zurich skyline backdrop"
        heroImagePosition="center 25%"
        breadcrumbs={[{ label: "Events" }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        {/* ── Community-submitted events (approved) ── */}
        {submittedUpcoming.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-2xl font-bold" style={{ color: "var(--text)" }}>Community Events</h2>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: "rgba(124,58,237,0.12)", color: "#a855f7", border: "1px solid rgba(124,58,237,0.25)" }}>
                ✓ Submitted &amp; Approved
              </span>
            </div>
            <p className="mb-8" style={{ color: "var(--text-2)" }}>Events submitted directly by the Swiss-Indian community and verified by Indiaspora</p>
            <EventsGrid events={strip(submittedUpcoming)} featured={featured} />
          </section>
        )}

        {/* ── Curated upcoming events ── */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-2xl font-bold" style={{ color: "var(--text)" }}>
              {submittedUpcoming.length > 0 ? "Curated Calendar" : "Upcoming Events"}
            </h2>
            {submittedUpcoming.length > 0 && (
              <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: "rgba(184,154,98,0.12)", color: "var(--sf)", border: "1px solid rgba(184,154,98,0.25)" }}>
                Indiaspora Picks
              </span>
            )}
          </div>
          <p className="mb-8" style={{ color: "var(--text-2)" }}>
            {submittedUpcoming.length > 0
              ? "Regular community events and festivals curated by Indiaspora"
              : "Next events in the Swiss-Indian community calendar"}
          </p>
          <EventsGrid events={strip(curatedUpcoming)} featured={submittedUpcoming.length === 0 ? featured : undefined} />
        </section>

        {/* ── Past submitted events ── */}
        {submittedPast.length > 0 && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>Past Community Events</h2>
            <p className="mb-8" style={{ color: "var(--text-2)" }}>Community-submitted events that have already taken place</p>
            <EventsGrid events={strip(submittedPast)} muted />
          </section>
        )}

        {/* ── Past curated events ── */}
        {curatedPast.length > 0 && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>Past Events</h2>
            <p className="mb-8" style={{ color: "var(--text-2)" }}>Events that have already taken place</p>
            <EventsGrid events={strip(curatedPast)} muted />
          </section>
        )}

        {/* Calendar */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>Annual Festival Calendar</h2>
          <p className="mb-8" style={{ color: "var(--text-2)" }}>Key celebrations through the year for the Swiss-Indian community</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {monthlyCalendar.map((m) => (
              <div key={m.month} className="glass rounded-2xl p-4">
                <h3 className="font-semibold text-violet-400 mb-2 text-sm">{m.month}</h3>
                <ul className="space-y-1">
                  {m.events.map((e) => (
                    <li key={e} className="text-xs flex items-center gap-2" style={{ color: "var(--text-2)" }}>
                      <span className="w-1 h-1 rounded-full bg-violet-400 shrink-0" />
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Stay Informed */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>How to Stay Informed</h2>
          <p className="mb-8" style={{ color: "var(--text-2)" }}>Never miss an event — the Swiss-Indian community is active but spread across channels</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "IAGZ Newsletter & WhatsApp", body: "The Indian Association of Greater Zurich (iagz.ch) sends a monthly newsletter and maintains WhatsApp groups. Instagram: @iagzurich · Facebook: IA GZ" },
              { title: "TASC Tamil Community", body: "Tamil Association of Switzerland (tasc.ch) publishes an events calendar for Tamil events across German- and French-speaking Switzerland." },
              { title: "TeluguSwiss", body: "Telugu Swiss Association (teluguswiss.org) announces Ugadi, cultural evenings, and community events. Facebook: TeluguSwiss Association." },
              { title: "SwissPuja Bengali Community", body: "SwissPuja (swisspuja.org) runs Switzerland's largest Durga Puja. Instagram: @swisspuja · Facebook: Swisspuja - সুইসপূজা" },
              { title: "Indian Association Geneva", body: "IAG (indianassociationgeneva.com) — founded 1947, 500+ members in Lake Geneva region. Instagram: @indian_association_of_geneva" },
              { title: "SICC Business Events", body: "Swiss Indian Chamber of Commerce (sicc.ch) publishes a business events calendar including the annual Swiss India Business Summit and networking dinners." },
              { title: "Indian Embassy Berne Events", body: "The Embassy of India in Berne (indembassybern.gov.in) hosts receptions for Independence Day, Republic Day, and Gandhi Jayanti — open to all Indian nationals." },
              { title: "YUVA EPFL / Keliswiss / SMA Basel", body: "YUVA (EPFL): yuvaali@epfl.ch for Diwali event. Keliswiss (keliswiss.org): Kalamela arts festival. SMA Basel (smabasel.ch): Onam / Ponnonam celebration." },
              { title: "Swiss Telugu NRI Forum (STNRI)", body: "STNRI (swisstelugunri.com) is Switzerland's Telugu NRI community platform — connecting Telugu professionals, families and students across Swiss cities with cultural events, networking, and community support." },
            ].map((item) => (
              <div key={item.title} className="glass rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-violet-400 mb-2">{item.title}</h3>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Submit CTA */}
        <div className="glass rounded-2xl p-8 text-center">
          <div className="text-4xl mb-4">📅</div>
          <h3 className="text-xl font-bold mb-2" style={{ color: "var(--text)" }}>Submit Your Event</h3>
          <p className="mb-6" style={{ color: "var(--text-2)" }}>
            Organising an Indian community event in Switzerland? List it here to reach 24,500+ Indians across the country.
            Submissions are reviewed by our AI moderation system and go live within 12 hours.
          </p>
          <Link
            href="/events/submit"
            className="inline-block px-8 py-3 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 font-semibold text-white hover:from-violet-600 hover:to-purple-700 transition-all"
          >
            Submit an Event →
          </Link>
        </div>
      </div>
      <FaqSection faqs={PAGE_FAQS} />
    </div>
  );
}
