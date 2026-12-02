import CityGallery from "@/components/city/CityGallery";
import CityTop10 from "@/components/city/CityTop10";
import EmojiIcon from "@/components/ui/EmojiIcon";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { getTr } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
  title: tr("Indians in Zurich: Community Guide for Indians Living in Zürich"),
  description: tr("Guide for Indians in Zurich — IAGZ community, Indian restaurants Zurich, Indian grocery near Zurich HB, Diwali Zurich 2026, registration, and transport."),
  alternates: { canonical: "https://indiaspora.ch/cities/zurich" },
  keywords: ["Indians in Zurich", "Indian community Zurich", "Diwali Zurich", "Indian restaurants Zurich", "IAGZ Zurich", "Indian grocery near Zurich HB"],
  openGraph: {
    title: tr("Indians in Zurich: Community Guide for Indians Living in Zürich"),
    description: tr("Guide for Indians in Zurich — IAGZ community, Indian restaurants Zurich, Indian grocery near Zurich HB, Diwali Zurich 2026, registration, and transport."),
  },
  };
}

const quickActions = [
  { emoji: "🏛️", label: "Register Address", sub: "Einwohnerkontrolle", href: "https://www.stadt-zuerich.ch/pd/de/index/stadtpolizei_zuerich/einwohnerkon.html" },
  { emoji: "🚊", label: "ZVV Transport", sub: "Trams, buses & S-Bahn", href: "https://www.zvv.ch/en/home.html" },
  { emoji: "🗑️", label: "Waste Calendar", sub: "Abfuhrtermine", href: "https://www.stadt-zuerich.ch/ted/de/index/entsorgung_recycling/abfuhrtermine.html" },
  { emoji: "💻", label: "City Services", sub: "stadt-zuerich.ch", href: "https://www.stadt-zuerich.ch" },
];

export default async function ZurichPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader
        title={tr("Indians in Zurich")}
        subtitle={tr("Switzerland's largest city and financial hub — where Bahnhofstrasse meets the ETH hilltop, Lake Zurich shimmers at the city's heart, and a thriving Indian community calls Kreis 4, Oerlikon and Seefeld home.")}
        badge={tr("City Guide")}
        gradient="from-amber-500 to-orange-500"
        heroImage="/images/cities/gallery/zurich-4.webp"
        heroImageAlt={tr("Zurich old town and Grossmünster on the Limmat")}
        heroImagePosition="center 35%"
        breadcrumbs={[
          { label: tr("Cities"), href: tr.href("/cities") },
          { label: tr("Zurich") },
        ]}
      />

      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 24px 80px" }}>

        {/* Hero Image */}
        <div style={{ margin: "32px 0 40px" }}>
          <img
            src="/images/cities/zurich.webp"
            alt={tr("Zurich, Switzerland in summer")}
            style={{ width: "100%", height: 300, objectFit: "cover", borderRadius: 20 }}
          />
        </div>

        <CityGallery slug="zurich" name="Zurich" />
        <CityTop10 slug="zurich" name="Zurich" />

        {/* SECTION 1 — Quick Actions */}
        <section style={{ marginBottom: 56 }}>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.4rem", fontWeight: 700, color: "var(--text)", marginBottom: 20 }}>
            {tr("Quick Actions")}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
            {quickActions.map((a) => (
              <Link
                key={a.label}
                href={tr.href(a.href)}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "var(--surface-2)",
                  border: "1px solid var(--border)",
                  borderRadius: 16,
                  padding: "28px 16px",
                  textDecoration: "none",
                  transition: "transform 0.15s ease, box-shadow 0.15s ease",
                  cursor: "pointer",
                }}
              >
                <span style={{ marginBottom: 10, display: "inline-flex" }}><EmojiIcon e={a.emoji} size={34} /></span>
                <span style={{ fontWeight: 700, fontSize: 15, color: "var(--text)", textAlign: "center", marginBottom: 4 }}>{tr(a.label)}</span>
                <span style={{ fontSize: 12, color: "var(--text-3)", textAlign: "center" }}>{tr(a.sub)}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* SECTION 2 — Newcomer Track */}
        <section style={{ marginBottom: 56 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.4rem", fontWeight: 700, color: "var(--text)", margin: 0 }}>
              {tr("Getting Settled")}
            </h2>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", background: "rgba(249,115,22,0.12)", color: "var(--acc-orange)", border: "1px solid rgba(249,115,22,0.3)", borderRadius: 6, padding: "3px 10px", textTransform: "uppercase" }}>
              {tr("For Newcomers")}
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>

            {/* Registration */}
            <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderLeft: "4px solid #f97316", borderRadius: 16, padding: 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--text)", marginBottom: 12 }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 8 }}><EmojiIcon e="🏛️" size={18} /></span>{tr("Residence Registration")}</h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>Office:</b> Kreisbüro — 12 district offices across Zurich"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>Deadline:</b> Within 14 days of moving in"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>Documents:</b> Valid passport/ID, signed rental contract, residence permit (L/B/C/G), birth/marriage certificates for families, Abmeldung from previous Swiss municipality"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
                <li><a href="https://www.stadt-zuerich.ch/pd/de/index/stadtpolizei_zuerich/einwohnerkon.html" target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, color: "var(--acc-orange)", textDecoration: "underline" }}>{tr("→ Official registration page")}</a></li>
              </ul>
            </div>

            {/* Utilities */}
            <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderLeft: "4px solid #f97316", borderRadius: 16, padding: 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--text)", marginBottom: 12 }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 8 }}><EmojiIcon e="⚡" size={18} /></span>{tr("Utilities")}</h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<link>EWZ (ewz.ch)</link> — Electricity, district heating, solar"), { link: (chunk) => <a href="https://www.ewz.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-orange)", textDecoration: "underline" }}>{chunk}</a> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<link>Energie 360° (energie360.ch)</link> — Gas, renewable energy"), { link: (chunk) => <a href="https://www.energie360.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-orange)", textDecoration: "underline" }}>{chunk}</a> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}><strong style={{ color: "var(--text)" }}>{tr("Water:")}</strong> {tr("Provided by city (Wasserversorgung Zürich, included via municipal services)")}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>Internet:</b> <link>Swisscom</link>, <link2>Sunrise</link2>, <link3>Salt</link3> — compare at <link4/>"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: (chunk) => <a href="https://www.swisscom.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-orange)", textDecoration: "underline" }}>{chunk}</a>, link2: (chunk) => <a href="https://www.sunrise.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-orange)", textDecoration: "underline" }}>{chunk}</a>, link3: (chunk) => <a href="https://www.salt.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-orange)", textDecoration: "underline" }}>{chunk}</a>, link4: () => <a href="https://www.comparis.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-orange)", textDecoration: "underline" }}>comparis.ch</a> })}</li>
              </ul>
            </div>

            {/* Public Transport */}
            <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderLeft: "4px solid #f97316", borderRadius: 16, padding: 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--text)", marginBottom: 12 }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 8 }}><EmojiIcon e="🚊" size={18} /></span>{tr("Public Transport")}</h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<link>ZVV (zvv.ch)</link> — Covers all trams, buses, S-Bahn in Zurich canton. Zone 110 = city centre"), { link: (chunk) => <a href="https://www.zvv.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-orange)", textDecoration: "underline" }}>{chunk}</a> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>ZVV App:</b> Tickets, journey planner, real-time departures"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>SBB App:</b> National rail tickets"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>Züricard:</b> 24/48/72hr tourist pass — public transport + museum entry"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
              </ul>
            </div>

            {/* Education */}
            <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderLeft: "4px solid #f97316", borderRadius: 16, padding: 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--text)", marginBottom: 12 }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 8 }}><EmojiIcon e="🎓" size={18} /></span>{tr("Education & Universities")}</h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<link>ETH Zurich (ethz.ch)</link> — World-top engineering & science; large Indian student community"), { link: (chunk) => <a href="https://ethz.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-orange)", textDecoration: "underline" }}>{chunk}</a> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<link>University of Zurich UZH (uzh.ch)</link> — Medicine, humanities, law, ~27,000 students"), { link: (chunk) => <a href="https://www.uzh.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-orange)", textDecoration: "underline" }}>{chunk}</a> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<link>Zurich International School ZIS (zis.ch)</link> — English-medium private school for expat families"), { link: (chunk) => <a href="https://www.zis.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-orange)", textDecoration: "underline" }}>{chunk}</a> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>City schools:</b> Enrollment via <link>Volksschulamt (vsz.ch)</link>"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: (chunk) => <a href="https://www.vsz.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-orange)", textDecoration: "underline" }}>{chunk}</a> })}</li>
              </ul>
            </div>

            {/* Making Friends */}
            <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderLeft: "4px solid #f97316", borderRadius: 16, padding: 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--text)", marginBottom: 12 }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 8 }}><EmojiIcon e="🤝" size={18} /></span>{tr("Making Friends & Expat Groups")}</h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<link>IAGZ (iagz.ch)</link> — Indian Association of Greater Zurich; Diwali, Holi, family events"), { link: (chunk) => <a href="https://iagz.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-orange)", textDecoration: "underline" }}>{chunk}</a> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>InSAZ</b> — Indian Students Association Zurich (ETH/UZH)"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>InterNations Zurich</b> — Large expat community meetups"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>Meetup.com Zurich</b> — Various interest-based groups"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
              </ul>
            </div>

          </div>
        </section>

        {/* SECTION 3 — Resident Track */}
        <section style={{ marginBottom: 56 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.4rem", fontWeight: 700, color: "var(--text)", margin: 0 }}>
              {tr("Community & Daily Life")}
            </h2>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", background: "rgba(16,185,129,0.1)", color: "var(--acc-emerald)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 6, padding: "3px 10px", textTransform: "uppercase" }}>
              {tr("Community & Daily Life")}
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>

            {/* Indian Community */}
            <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderLeft: "4px solid #10b981", borderRadius: 16, padding: 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--text)", marginBottom: 12 }}>{tr("🇮🇳 Indian Community")}</h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<link>IAGZ (iagz.ch)</link> — Indian Association of Greater Zurich"), { link: (chunk) => <a href="https://iagz.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-emerald)", textDecoration: "underline" }}>{chunk}</a> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>ISKCON Zurich</b> — Hare Krishna temple, bhajans, prasad, festivals"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>Gujarati, Telugu, Punjabi associations</b> — Regional cultural groups"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
              </ul>
            </div>

            {/* City Resources */}
            <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderLeft: "4px solid #10b981", borderRadius: 16, padding: 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--text)", marginBottom: 12 }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 8 }}><EmojiIcon e="🌐" size={18} /></span>{tr("City Resources")}</h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<link/> — City portal, all services"), { link: () => <a href="https://www.stadt-zuerich.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-emerald)", textDecoration: "underline" }}>stadt-zuerich.ch</a> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<link/> — Canton Zurich portal"), { link: () => <a href="https://www.zh.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-emerald)", textDecoration: "underline" }}>zh.ch</a> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}><strong style={{ color: "var(--text)" }}>{tr("City council decisions:")}</strong> <a href="https://www.stadt-zuerich.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-emerald)", textDecoration: "underline" }}>stadt-zuerich.ch</a></li>
              </ul>
            </div>

            {/* Civic Engagement */}
            <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderLeft: "4px solid #10b981", borderRadius: 16, padding: 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--text)", marginBottom: 12 }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 8 }}><EmojiIcon e="🗳️" size={18} /></span>{tr("Civic Engagement")}</h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>Neighbourhood associations (Quartiervereins)</b> — Join via local notice boards"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("Volunteer: <link>Caritas Zürich</link>, <link2>Benevol</link2>"), { link: (chunk) => <a href="https://www.caritas-zuerich.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-emerald)", textDecoration: "underline" }}>{chunk}</a>, link2: (chunk) => <a href="https://www.benevol-zh.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-emerald)", textDecoration: "underline" }}>{chunk}</a> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>City council meetings:</b> Public — schedule at <link/>"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: () => <a href="https://www.stadt-zuerich.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--acc-emerald)", textDecoration: "underline" }}>stadt-zuerich.ch</a> })}</li>
              </ul>
            </div>

          </div>
        </section>

        {/* SECTION 4 — Amenities & Recreation */}
        <section style={{ marginBottom: 56 }}>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.4rem", fontWeight: 700, color: "var(--text)", marginBottom: 24 }}>
            {tr("Amenities & Recreation")}
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>

            {/* Parks & Nature */}
            <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 16, padding: 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--text)", marginBottom: 12 }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 8 }}><EmojiIcon e="🌳" size={18} /></span>{tr("Parks & Nature")}</h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>Zürichhorn</b> — Lakeside park, barbecue areas, Chinese Garden nearby"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>Irchelpark</b> — Large park with meadows, near UZH, family-friendly"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>Rieterpark</b> — Rose garden, Museum Rietberg, quiet walks"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>Uetliberg</b> — Zurich's local mountain, 869m, hiking, panoramic views"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>Lake Zurich</b> — Public swimming lidos (Freibäder) at Mythenquai, Tiefenbrunnen"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
              </ul>
            </div>

            {/* Health & Safety */}
            <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 16, padding: 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--text)", marginBottom: 12 }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 8 }}><EmojiIcon e="🏥" size={18} /></span>{tr("Health & Safety")}</h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<link>Universitätsspital Zürich USZ</link> — Main university hospital, 24/7 ER, Rämistrasse 100"), { link: (chunk) => <a href="https://www.usz.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)", textDecoration: "underline" }}>{chunk}</a> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<link>Stadtspital Triemli</link> — City hospital, 24/7 ER, Birmensdorferstrasse 497"), { link: (chunk) => <a href="https://www.triemli.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)", textDecoration: "underline" }}>{chunk}</a> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>Stadtspital Waid</b> — Community hospital, north Zurich"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}><strong style={{ color: "var(--text)" }}>{tr("Late-night pharmacy:")}</strong> {tr("Apotheke HB (Zurich main station, open 24h)")}</li>
              </ul>
            </div>

            {/* Cultural & Sports */}
            <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 16, padding: 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--text)", marginBottom: 12 }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 8 }}><EmojiIcon e="🎨" size={18} /></span>{tr("Cultural & Sports")}</h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<link>Kunsthaus Zürich (kunsthaus.ch)</link> — Major art museum"), { link: (chunk) => <a href="https://www.kunsthaus.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)", textDecoration: "underline" }}>{chunk}</a> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<link>Landesmuseum (nationalmuseum.ch)</link> — Swiss national history museum"), { link: (chunk) => <a href="https://www.nationalmuseum.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)", textDecoration: "underline" }}>{chunk}</a> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}><a href="https://www.opernhaus.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)", textDecoration: "underline" }}>{tr("Zurich Opera House (opernhaus.ch)")}</a></li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<b>Hallenbäder (indoor pools):</b> Hallenbad City, Hallenbad Oerlikon"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
                <li style={{ fontSize: 13, color: "var(--text-2)" }}>{rich(tr("<link>Stadtbibliothek Zürich (stabi.ch)</link> — Public library network"), { link: (chunk) => <a href="https://www.stabi.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--in)", textDecoration: "underline" }}>{chunk}</a> })}</li>
              </ul>
            </div>

          </div>
        </section>

        {/* SECTION 5 — Indian Food & Grocery */}
        <section style={{ marginBottom: 56 }}>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.4rem", fontWeight: 700, color: "var(--text)", marginBottom: 6 }}>
            {tr("Indian Restaurants & Grocery")}
          </h2>
          <p style={{ fontSize: 13, color: "var(--text-3)", marginBottom: 24 }}>{tr("Well-established Indian restaurants and grocery stores in Zurich — all links open in Google Maps.")}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>

            {/* Restaurants */}
            <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 16, padding: "20px 22px" }}>
              <h3 style={{ margin: "0 0 14px", fontSize: 13, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--text-3)" }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 8 }}><EmojiIcon e="🍛" size={18} /></span>{tr("Restaurants")}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { name: tr("India Garden"), note: "Limmatquai — long-standing North Indian classic", href: "https://maps.google.com/?q=India+Garden+Restaurant+Zurich" },
                  { name: tr("Shaan"), note: "Tandoori specialties, Kreis 4", href: "https://maps.google.com/?q=Shaan+Indian+Restaurant+Zurich" },
                  { name: tr("Meera Indian Restaurant"), note: "Seefeld quarter, South Indian dishes", href: "https://maps.google.com/?q=Meera+Indian+Restaurant+Zurich" },
                  { name: tr("Rajasthan Flavors"), note: "Vegetarian-friendly North Indian", href: "https://maps.google.com/?q=Rajasthan+Flavors+Zurich" },
                  { name: tr("Goa Grill"), note: "Goan and coastal cuisine", href: "https://maps.google.com/?q=Goa+Grill+Restaurant+Zurich" },
                  { name: tr("More on Maps →"), note: "Browse all Indian restaurants", href: "https://www.google.com/maps/search/Indian+restaurants+Zurich+Switzerland" },
                ].map(r => (
                  <a key={r.name} href={r.href} target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", textDecoration: "none" }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "var(--in)" }}>{r.name}</span>
                    <span style={{ fontSize: 11, color: "var(--text-3)", marginTop: 1 }}>{tr(r.note)}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Grocery */}
            <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 16, padding: "20px 22px" }}>
              <h3 style={{ margin: "0 0 14px", fontSize: 13, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--text-3)" }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 8 }}><EmojiIcon e="🛒" size={18} /></span>{tr("Indian & Asian Groceries")}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { name: tr("Asia House Zurich"), note: "Weststrasse 178 — Indian & Asian grocery", href: "https://maps.google.com/?q=Asia+House+Weststrasse+178+Zurich" },
                  { name: tr("Bollywood Supermarket"), note: "Langstrasse area — spices, dal, frozen goods", href: "https://maps.google.com/?q=Bollywood+Supermarket+Zurich" },
                  { name: tr("Desi Kirana"), note: "Indian spices, lentils, pickles, snacks", href: "https://maps.google.com/?q=Desi+Kirana+Zurich" },
                  { name: tr("Asia Food Oerlikon"), note: "Oerlikon — Indian and SE Asian products", href: "https://maps.google.com/?q=Asia+Food+Oerlikon+Zurich" },
                  { name: tr("All Indian grocery stores in Zurich →"), note: "Addresses, Maps links and what each shop sells", href: tr.href("/food/zurich") },
                ].map(r => (
                  <a key={r.name} href={r.href} target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", textDecoration: "none" }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "var(--in)" }}>{r.name}</span>
                    <span style={{ fontSize: 11, color: "var(--text-3)", marginTop: 1 }}>{tr(r.note)}</span>
                  </a>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* SECTION 6 — Emergency & Contacts */}
        <section>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.4rem", fontWeight: 700, color: "var(--text)", marginBottom: 20 }}>
            {tr("Emergency & Key Contacts")}
          </h2>
          <div style={{ background: "#111827", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "28px 28px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 28 }}>

            {/* Swiss Emergency Numbers */}
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#f87171", marginBottom: 14 }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 8 }}><EmojiIcon e="🚨" size={18} /></span>{tr("Swiss Emergency Numbers")}</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 16px" }}>
                {[
                  ["117", "Police"],
                  ["118", "Fire"],
                  ["144", "Ambulance"],
                  ["1414", "REGA Helicopter"],
                  ["145", "Poison Control"],
                  ["143", "Emotional Support"],
                  ["112", "European Emergency"],
                ].map(([num, label]) => (
                  <div key={num} style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <span style={{ fontSize: 16, fontWeight: 800, color: "#f87171", fontVariantNumeric: "tabular-nums" }}>{num}</span>
                    <span style={{ fontSize: 12, color: "#9ca3af" }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Zurich Contacts */}
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#60a5fa", marginBottom: 14 }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 8 }}><EmojiIcon e="🏙️" size={18} /></span>{tr("Zurich Contacts")}</h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                <li style={{ fontSize: 13, color: "#9ca3af" }}><a href="https://www.stadtpolizei.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#60a5fa", textDecoration: "underline" }}>{tr("Stadtpolizei Zürich")}</a></li>
                <li style={{ fontSize: 13, color: "#9ca3af" }}>{rich(tr("<b>City Hall:</b> Stadthaus, Stadthausquai 17, 8001 Zürich — <link/>"), { b: (chunk) => <strong style={{ color: "#d1d5db" }}>{chunk}</strong>, link: () => <a href="https://www.stadt-zuerich.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#60a5fa", textDecoration: "underline" }}>stadt-zuerich.ch</a> })}</li>
              </ul>
            </div>

            {/* Indian Diplomatic */}
            <div>
              <h3 style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#f59e0b", marginBottom: 14 }}>{tr("🇮🇳 Indian Diplomatic Missions")}</h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                <li style={{ fontSize: 13, color: "#9ca3af" }}>
                  {rich(tr("<b>Embassy of India, Berne</b><br/><link/><span>Kirchenfeldstrasse 28, 3005 Bern</span>"), { b: (chunk) => <strong style={{ color: "#d1d5db" }}>{chunk}</strong>, br: () => <br />, link: () => <a href="https://www.indembassybern.gov.in" target="_blank" rel="noopener noreferrer" style={{ color: "#f59e0b", textDecoration: "underline" }}>indembassybern.gov.in</a>, span: (chunk) => <span style={{ display: "block", marginTop: 2 }}>{chunk}</span> })}
                </li>
                <li style={{ fontSize: 13, color: "#9ca3af" }}>
                  {rich(tr("<b>Indian Consulate General, Geneva</b><br/><link/>"), { b: (chunk) => <strong style={{ color: "#d1d5db" }}>{chunk}</strong>, br: () => <br />, link: () => <a href="https://www.cgigeneva.gov.in" target="_blank" rel="noopener noreferrer" style={{ color: "#f59e0b", textDecoration: "underline" }}>cgigeneva.gov.in</a> })}
                </li>
              </ul>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
