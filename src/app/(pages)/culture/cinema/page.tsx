import OrgLogo from "@/components/ui/OrgLogo";
import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    alternates: await seoAlternates("/culture/cinema"),
  title: tr("Indian Cinema & Entertainment in Switzerland"),
  description: tr("Watch Bollywood and Indian regional films in Switzerland — screenings, film festivals, streaming platforms, and community events."),
  openGraph: { images: ["/opengraph-image.jpg"],
    title: tr("Indian Cinema & Entertainment in Switzerland"),
    description: tr("Watch Bollywood and Indian regional films in Switzerland — screenings, film festivals, streaming platforms, and community events."),
  },
  };
}

const screenings = [
  {
    name: "Indian Film Festival — Embassy of India",
    url: "https://www.indembassybern.gov.in/page/diaspora-events/",
    timing: "February–March (Annual)",
    location: "Berne, Zurich, Basel & Lucerne",
    desc: "Free annual film festival organised by the Embassy of India in Berne. Screens a curated selection of Indian films (Bollywood and regional) across 4 Swiss cities. Past editions featured Kantara, Dangal, 83, Rocketry, and Zindagi Na Milegi Dobara.",
    org: "Embassy of India, Berne",
  },
  {
    name: "IAGZ Bollywood Screenings",
    url: "https://iagz.ch",
    timing: "Regular (throughout year)",
    location: "Kino Claudia (Kloten), Riff-Raff (Zurich), Pathé Westside (Bern), Kino City (Uzwil)",
    desc: "IAGZ and community organisers coordinate Bollywood and Indian regional film screenings across Swiss cinemas. Check iagz.ch events calendar for upcoming screenings of Hindi, Tamil, Malayalam, and Telugu releases.",
    org: "IAGZ",
  },
  {
    name: "India Fest & Margazhi Utsav",
    url: "https://www.indembassybern.gov.in/page/diaspora-events/",
    timing: "December (Annual, 3 days)",
    location: "Zurich",
    desc: "Three-day cultural festival combining Indian film screenings with classical music and dance performances, organised by the Embassy of India in collaboration with the Swiss India Fine Arts Association (SIFAA). Held in December 2024 (6–8 Dec).",
    org: "Embassy of India & SIFAA",
  },
  {
    name: "Tamil Film Screenings",
    url: "https://www.google.com/search?q=tamil+film+screening+switzerland",
    timing: "Periodic",
    location: "Zurich & Geneva",
    desc: "Tamil blockbusters and recent releases screened for the Swiss-Tamil community. Announced via Tamil community groups. The Tamil diaspora is one of the largest Indian subgroups in Switzerland.",
    org: "Tamil Community Groups",
  },
];

const streaming = [
  { name: "Netflix India Content", url: "https://www.netflix.com", note: "Large Bollywood and Indian regional library. Available in Switzerland. Use English-language subtitles for non-Hindi films." },
  { name: "Disney+ Hotstar", url: "https://www.hotstar.com", note: "Best for cricket (IPL), Hindi serials, and Star India content. May require a VPN or Indian account depending on licensing." },
  { name: "Amazon Prime Video", url: "https://www.primevideo.com", note: "Good Indian content library — The Family Man, Panchayat, Mirzapur, and more. Swiss accounts have partial Indian catalogue." },
  { name: "ZEE5", url: "https://www.zee5.com", note: "Zee Entertainment content — Hindi, Telugu, Tamil, Kannada, Marathi. Global subscription available from Switzerland." },
  { name: "SonyLIV", url: "https://www.sonyliv.com", note: "Sony India originals, Cricket World Cup coverage, and classic Indian TV. Global plan available." },
  { name: "Mubi", url: "https://mubi.com", note: "Art-house and independent Indian cinema — curated selection of award-winning Indian films." },
];

const radio = [
  { name: "Radio Salaam Namaste", url: "https://www.radiosalaamnamaste.com", desc: "Online Hindi radio — Bollywood music, RJ chat, and community news. Streams globally." },
  { name: "Red FM India (Online)", url: "https://www.redfm.in", desc: "Popular Indian FM station available as online stream. Latest Bollywood hits and RJ shows." },
  { name: "Spotify — Indian Music", url: "https://open.spotify.com/genre/bollywood-page", desc: "Bollywood playlists, Carnatic classical, Punjabi, Tamil, and all regional Indian music genres." },
];

export default async function CinemaPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader
        title={tr("Cinema & Entertainment")}
        subtitle={tr("From Bollywood blockbusters to regional art cinema — how the Indian community in Switzerland stays connected to Indian screen culture.")}
        badge={tr("Film & Media")}
        gradient="from-rose-500 to-pink-600"
        heroImage="/images/heroes/culture-cinema.webp"
        heroImageAlt={tr("Indian cinema and arts event Switzerland")}
        heroImagePosition="center 35%"
        breadcrumbs={[
          { label: tr("Culture & Arts"), href: tr.href("/culture") },
          { label: tr("Cinema & Entertainment") },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <section>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Film Screenings & Festivals")}</h2>
          <p className="mb-8" style={{ color: "var(--text-2)" }}>{tr("Watch Indian films with the community in Switzerland")}</p>
          <div className="grid md:grid-cols-2 gap-5">
            {screenings.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-6 card-hover block group">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <OrgLogo name={s.name} />
                    <h3 className="font-semibold group-hover:text-rose-400 transition-colors" style={{ color: "var(--text)" }}>{s.name}</h3>
                    <p className="text-xs text-rose-400 mt-0.5">{tr(s.timing)} &middot; {tr(s.location)}</p>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full ml-2 shrink-0" style={{ background: "var(--surface)", color: "var(--text-2)" }}>{s.org}</span>
                </div>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(s.desc)}</p>
              </a>
            ))}
          </div>
          <p className="text-xs mt-4" style={{ color: "var(--text-3)" }}>
            {rich(tr("Note: Switzerland has a long cinematic connection with India — an estimated 200+ Indian films have been partially shot on Swiss locations. See <link>Wikipedia: Indian cinema and Switzerland</link> for background."), { link: (chunk) => <a href="https://en.wikipedia.org/wiki/Indian_cinema_and_Switzerland" target="_blank" rel="noopener noreferrer" className="text-rose-400 hover:text-rose-300">{chunk}</a> })}
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Streaming Platforms")}</h2>
          <p className="mb-8" style={{ color: "var(--text-2)" }}>{tr("Watch Indian content from Switzerland")}</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {streaming.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-5 card-hover block group">
                <OrgLogo name={s.name} />
                <h3 className="font-semibold text-sm mb-2 group-hover:text-rose-400 transition-colors" style={{ color: "var(--text)" }}>{s.name}</h3>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(s.note)}</p>
              </a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{tr("Indian Radio & Music Streaming")}</h2>
          <p className="mb-8" style={{ color: "var(--text-2)" }}>{tr("Stay connected to Indian sounds")}</p>
          <div className="grid md:grid-cols-3 gap-4">
            {radio.map((r) => (
              <a key={r.name} href={r.url} target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-5 card-hover block group">
                <OrgLogo name={r.name} />
                <h3 className="font-semibold text-sm mb-2 group-hover:text-rose-400 transition-colors" style={{ color: "var(--text)" }}>{r.name}</h3>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(r.desc)}</p>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
