import CityGallery from "@/components/city/CityGallery";
import CityTop10 from "@/components/city/CityTop10";
import EmojiIcon from "@/components/ui/EmojiIcon";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    alternates: await seoAlternates("/cities/bern"),
  title: tr("Indians in Bern — Community Guide"),
  description:
    "Complete guide for Indians in Bern — registration, utilities, transport, Indian Embassy, federal employment, hospitals, UNESCO Old Town, and emergency contacts.",
  openGraph: { images: ["/opengraph-image.jpg"],
    title: tr("Indians in Bern — Community Guide | Indiaspora"),
    description:
      "Complete guide for Indians in Bern — registration, utilities, transport, Indian Embassy, federal employment, hospitals, UNESCO Old Town, and emergency contacts.",
  },
  };
}

const cardStyle: React.CSSProperties = {
  background: "var(--surface-2)",
  border: "1px solid var(--border)",
  borderRadius: 16,
  padding: "16px 20px",
};

const quickActions = [
  {
    emoji: "🏛️",
    label: "Register Address",
    sub: "Einwohnerdienste Bern",
    href: "https://www.bern.ch/themen/bevolkerung-und-einwohnerdienste",
    external: true,
  },
  {
    emoji: "🚎",
    label: "BERNMOBIL Transport",
    sub: "Trams & buses in Bern",
    href: "https://www.bernmobil.ch",
    external: true,
  },
  {
    emoji: "🇮🇳",
    label: "Indian Embassy",
    sub: "indembassybern.gov.in",
    href: "https://www.indembassybern.gov.in",
    external: true,
  },
  {
    emoji: "💻",
    label: "City Services",
    sub: "bern.ch official portal",
    href: "https://www.bern.ch",
    external: true,
  },
];

const emergencyNumbers = [
  { number: "117", label: "Police" },
  { number: "118", label: "Fire" },
  { number: "144", label: "Ambulance" },
  { number: "1414", label: "REGA helicopter" },
  { number: "145", label: "Poison Control" },
  { number: "143", label: "Emotional support" },
  { number: "112", label: "European emergency" },
];

export default async function BernPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader
        title={tr("Indians in Bern")}
        subtitle={tr("Switzerland's federal capital — home to the Embassy of India, the Aare river loop, and a tight-knit Indian community in the heart of the Bernese Mittelland.")}
        badge={tr("City Guide")}
        gradient="from-green-600 to-emerald-600"
        heroImage="/images/cities/gallery/bern-2.webp"
        heroImageAlt={tr("Bern old town with the Zytglogge clock tower")}
        heroImagePosition="center 40%"
        breadcrumbs={[
          { label: tr("Cities"), href: tr.href("/cities") },
          { label: tr("Bern") },
        ]}
      />

      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "40px 20px 80px", display: "flex", flexDirection: "column", gap: 56 }}>

        {/* Hero Image */}
        <div>
          <img
            src="/images/cities/bern.webp"
            alt={tr("Bern, Switzerland in summer")}
            style={{ width: "100%", height: 280, objectFit: "cover", borderRadius: 16 }}
          />
        </div>

        <CityGallery slug="bern" name="Bern" />
        <CityTop10 slug="bern" name="Bern" />

        {/* SECTION 1 — Quick Actions */}
        <section>
          <h2 style={{ color: "var(--text)", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>{tr("Quick Actions")}</h2>
          <p style={{ color: "var(--text-2)", fontSize: 14, marginBottom: 20 }}>{tr("Essential links for Indians in Bern")}</p>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 16,
          }}>
            {quickActions.map((action) =>
              action.external ? (
                <a
                  key={action.label}
                  href={tr.href(action.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ ...cardStyle, display: "flex", alignItems: "center", gap: 16, textDecoration: "none" }}
                >
                  <EmojiIcon e={action.emoji} size={28} />
                  <div>
                    <div style={{ color: "var(--text)", fontWeight: 700, fontSize: 15 }}>{tr(action.label)}</div>
                    <div style={{ color: "var(--text-2)", fontSize: 12, marginTop: 2 }}>{tr(action.sub)}</div>
                  </div>
                </a>
              ) : (
                <Link
                  key={action.label}
                  href={tr.href(action.href)}
                  style={{ ...cardStyle, display: "flex", alignItems: "center", gap: 16, textDecoration: "none" }}
                >
                  <EmojiIcon e={action.emoji} size={28} />
                  <div>
                    <div style={{ color: "var(--text)", fontWeight: 700, fontSize: 15 }}>{tr(action.label)}</div>
                    <div style={{ color: "var(--text-2)", fontSize: 12, marginTop: 2 }}>{tr(action.sub)}</div>
                  </div>
                </Link>
              )
            )}
          </div>
        </section>

        {/* SECTION 2 — Newcomer Track */}
        <section style={{ borderLeft: "4px solid #f97316", paddingLeft: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
            <h2 style={{ color: "var(--text)", fontSize: 22, fontWeight: 700, margin: 0 }}>{tr("Newcomer Track")}</h2>
            <span style={{
              background: "rgba(249,115,22,0.15)",
              color: "#f97316",
              fontSize: 11,
              fontWeight: 700,
              padding: "2px 10px",
              borderRadius: 99,
              letterSpacing: "0.04em",
            }}>{tr("FOR NEWCOMERS")}</span>
          </div>
          <p style={{ color: "var(--text-2)", fontSize: 14, marginBottom: 24 }}>{tr("Everything you need to settle in during your first weeks in Bern")}</p>

          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>

            {/* Registration */}
            <div style={cardStyle}>
              <h3 style={{ color: "var(--text)", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>
                {tr("Registration — Einwohnerdienste")}
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>
                  {rich(tr("<b>Office:</b> Einwohnerdienste Bern, Predigergasse 5, 3000 Bern 7"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}
                </p>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>
                  <strong style={{ color: "var(--text)" }}>{tr("Website:")}</strong>{" "}
                  <a href="https://www.bern.ch/themen/bevolkerung-und-einwohnerdienste" target="_blank" rel="noopener noreferrer" style={{ color: "#f97316" }}>
                    bern.ch/themen/bevolkerung-und-einwohnerdienste
                  </a>
                </p>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>
                  {rich(tr("<b>Deadline:</b> Within 14 days of moving in"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}
                </p>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>
                  {rich(tr("<b>Documents required:</b> Valid passport/ID, signed rental contract or landlord confirmation, residence permit (L/B/C/G), birth/marriage certificates for families, Abmeldung from previous Swiss municipality"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}
                </p>
              </div>
            </div>

            {/* Utilities */}
            <div style={cardStyle}>
              <h3 style={{ color: "var(--text)", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{tr("Utilities")}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>
                  {rich(tr("<b>Electricity, gas, water & heating:</b> <link/> — ewb (Energie Wasser Bern) is the municipal utility providing all services in Bern city"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: () => <a href="https://www.ewb.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#f97316" }}>ewb.ch</a> })}
                </p>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>
                  {rich(tr("<b>Internet providers:</b> <link>Swisscom</link>, <link2>Sunrise</link2>, <link3>Salt</link3> — compare plans at <link4/>"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: (chunk) => <a href="https://www.swisscom.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#f97316" }}>{chunk}</a>, link2: (chunk) => <a href="https://www.sunrise.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#f97316" }}>{chunk}</a>, link3: (chunk) => <a href="https://www.salt.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#f97316" }}>{chunk}</a>, link4: () => <a href="https://www.comparis.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#f97316" }}>comparis.ch</a> })}
                </p>
              </div>
            </div>

            {/* Transport */}
            <div style={cardStyle}>
              <h3 style={{ color: "var(--text)", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{tr("Public Transport")}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>
                  {rich(tr("<link>BERNMOBIL</link> — Trams and buses within Bern city; app available for tickets and real-time timetables"), { link: (chunk) => <a href="https://www.bernmobil.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#f97316", fontWeight: 600 }}>{chunk}</a> })}
                </p>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>
                  {rich(tr("<link>RBS — Regionalverkehr Bern-Solothurn</link> — Regional rail connections beyond the city"), { link: (chunk) => <a href="https://www.rbs.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#f97316", fontWeight: 600 }}>{chunk}</a> })}
                </p>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>
                  <strong style={{ color: "var(--text)" }}>{tr("SBB — Bern Hauptbahnhof:")}</strong> {tr("Direct trains to Zurich (57 min), Basel (55 min), Geneva (1h40), Lausanne (65 min), Interlaken (50 min)")}
                </p>
              </div>
            </div>

            {/* Education */}
            <div style={cardStyle}>
              <h3 style={{ color: "var(--text)", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{tr("Education & Universities")}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>
                  {rich(tr("<link>University of Bern (Universität Bern)</link> — ~20,000 students; strong medicine, law, veterinary medicine, and natural sciences; located in Länggasse quarter"), { link: (chunk) => <a href="https://www.unibe.ch/index_eng.html" target="_blank" rel="noopener noreferrer" style={{ color: "#f97316", fontWeight: 600 }}>{chunk}</a> })}
                </p>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>
                  {rich(tr("<link>Bern University of Applied Sciences (BFH)</link> — Engineering, business, health, architecture; ~6,000 students"), { link: (chunk) => <a href="https://www.bfh.ch/en/" target="_blank" rel="noopener noreferrer" style={{ color: "#f97316", fontWeight: 600 }}>{chunk}</a> })}
                </p>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>
                  {rich(tr("<link>International School Berne</link> — IB curriculum for expat families"), { link: (chunk) => <a href="https://www.isberne.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#f97316", fontWeight: 600 }}>{chunk}</a> })}
                </p>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>
                  {tr("City school enrollment via Schulamt Bern — see bern.ch/schulamt")}
                </p>
              </div>
            </div>

            {/* Making Friends */}
            <div style={cardStyle}>
              <h3 style={{ color: "var(--text)", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{tr("Making Friends & Expat Groups")}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>{tr("Indian community in Bern is largely connected through the Embassy of India and federal government roles")}</p>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>{tr("InterNations Bern — expat networking events across the city")}</p>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>{tr("University international office networks — for students and researchers")}</p>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>{tr("Länggasse neighbourhood (near University of Bern) — student and international community atmosphere")}</p>
              </div>
            </div>

          </div>
        </section>

        {/* SECTION 3 — Resident Track */}
        <section style={{ borderLeft: "4px solid #10b981", paddingLeft: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
            <h2 style={{ color: "var(--text)", fontSize: 22, fontWeight: 700, margin: 0 }}>{tr("Community & Daily Life")}</h2>
            <span style={{
              background: "rgba(16,185,129,0.15)",
              color: "#10b981",
              fontSize: 11,
              fontWeight: 700,
              padding: "2px 10px",
              borderRadius: 99,
              letterSpacing: "0.04em",
            }}>{tr("COMMUNITY & DAILY LIFE")}</span>
          </div>
          <p style={{ color: "var(--text-2)", fontSize: 14, marginBottom: 24 }}>{tr("Indian associations, civic life, and city resources for residents")}</p>

          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>

            {/* Indian Community */}
            <div style={cardStyle}>
              <h3 style={{ color: "var(--text)", fontWeight: 700, fontSize: 16, marginBottom: 10 }}>{tr("Indian Community")}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div>
                  <a href="https://www.indembassybern.gov.in" target="_blank" rel="noopener noreferrer" style={{ color: "#10b981", fontWeight: 700, fontSize: 14 }}>
                    {tr("Embassy of India, Berne")}
                  </a>
                  <p style={{ color: "var(--text-2)", fontSize: 13, marginTop: 2 }}>
                    {tr("Kirchenfeldstrasse 28, 3005 Bern — Tel: +41 31 350 11 30. CRITICAL resource: handles passport renewal, OCI, visa, and attestation for ALL Indians in Switzerland. Appointment via website.")}
                  </p>
                </div>
                <div>
                  <p style={{ color: "var(--text)", fontWeight: 600, fontSize: 14 }}>{tr("IAB — Indian Association Berne")}</p>
                  <p style={{ color: "var(--text-2)", fontSize: 13, marginTop: 2 }}>{tr("Cultural events and festivals for the local Indian community in Bern")}</p>
                </div>
                <div>
                  <p style={{ color: "var(--text)", fontWeight: 600, fontSize: 14 }}>{tr("BAB — Bharatiya Association Bern")}</p>
                  <p style={{ color: "var(--text-2)", fontSize: 13, marginTop: 2 }}>{tr("Community support and cultural preservation for Indians and people of Indian origin in the Berne area")}</p>
                </div>
                <p style={{ color: "var(--text-2)", fontSize: 13 }}>
                  {tr("Indian community in Bern is relatively small (~1,500–2,000) but well-connected through diplomatic, federal government, and university networks")}
                </p>
              </div>
            </div>

            {/* City Resources */}
            <div style={cardStyle}>
              <h3 style={{ color: "var(--text)", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{tr("City Resources")}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>
                  {rich(tr("<link/> — City of Bern official portal"), { link: () => <a href="https://www.bern.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#10b981", fontWeight: 600 }}>bern.ch</a> })}
                </p>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>
                  {rich(tr("<link/> — Canton Bern portal; taxes, permits, official cantonal services"), { link: () => <a href="https://www.be.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#10b981", fontWeight: 600 }}>be.ch</a> })}
                </p>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>
                  {tr("Bern is Switzerland's federal capital and seat of the Federal Council and Parliament (Bundesrat)")}
                </p>
              </div>
            </div>

            {/* Civic Engagement */}
            <div style={cardStyle}>
              <h3 style={{ color: "var(--text)", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{tr("Civic Engagement")}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>{tr("Stadtrat (city council) — public sessions; schedule at bern.ch")}</p>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>
                  {rich(tr("Volunteer: <link>Caritas Bern</link>, Benevol Bern"), { link: (chunk) => <a href="https://www.caritas-bern.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#10b981" }}>{chunk}</a> })}
                </p>
                <p style={{ color: "var(--text-2)", fontSize: 14 }}>
                  {rich(tr("Federal Parliament tours when not in session — free; <link/>"), { link: () => <a href="https://www.parl.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#10b981" }}>parl.ch</a> })}
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* SECTION 4 — Amenities & Recreation */}
        <section>
          <h2 style={{ color: "var(--text)", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>{tr("Amenities & Recreation")}</h2>
          <p style={{ color: "var(--text-2)", fontSize: 14, marginBottom: 24 }}>{tr("Parks, health services, culture, and sport in Switzerland's UNESCO-listed federal capital")}</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>

            {/* Parks & Nature */}
            <div style={cardStyle}>
              <h3 style={{ color: "var(--text)", fontWeight: 700, fontSize: 16, marginBottom: 10 }}>{tr("Parks & Nature")}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div>
                  <p style={{ color: "var(--text)", fontWeight: 600, fontSize: 14 }}>{tr("Rosengarten (Rose Garden)")}</p>
                  <p style={{ color: "var(--text-2)", fontSize: 13 }}>{tr("200+ rose varieties; panoramic view over UNESCO Old Town and Aare river; free entry; best May–October")}</p>
                </div>
                <div>
                  <p style={{ color: "var(--text)", fontWeight: 600, fontSize: 14 }}>{tr("BärenPark")}</p>
                  <p style={{ color: "var(--text-2)", fontSize: 13 }}>{tr("Bern's famous bear park on the Aare riverbank; free entry; year-round")}</p>
                </div>
                <div>
                  <p style={{ color: "var(--text)", fontWeight: 600, fontSize: 14 }}>{tr("Gurten (858 m)")}</p>
                  <p style={{ color: "var(--text-2)", fontSize: 13 }}>{tr("Bern's local hill via Gurtenbahn funicular; panoramic Alps views (Eiger, Mönch, Jungfrau); annual Gurtenfestival in July")}</p>
                </div>
                <div>
                  <p style={{ color: "var(--text)", fontWeight: 600, fontSize: 14 }}>{tr("Aare River — Marzilibad")}</p>
                  <p style={{ color: "var(--text-2)", fontSize: 13 }}>{tr("Beloved summer swimming tradition; free entry; let the current carry you downstream; clean, fast water ~18°C in summer")}</p>
                </div>
              </div>
            </div>

            {/* Health & Safety */}
            <div style={cardStyle}>
              <h3 style={{ color: "var(--text)", fontWeight: 700, fontSize: 16, marginBottom: 10 }}>{tr("Health & Safety")}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div>
                  <a href="https://www.insel.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)", fontWeight: 600, fontSize: 14 }}>{tr("Inselspital — Bern University Hospital")}</a>
                  <p style={{ color: "var(--text-2)", fontSize: 13 }}>{tr("Main hospital, 24/7 ER; Freiburgstrasse 18, 3010 Bern")}</p>
                </div>
                <div>
                  <a href="https://www.lindenhofgruppe.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)", fontWeight: 600, fontSize: 14 }}>{tr("Lindenhofspital")}</a>
                  <p style={{ color: "var(--text-2)", fontSize: 13 }}>{tr("Private hospital; Bremgartenstrasse 119, Bern")}</p>
                </div>
                <div>
                  <p style={{ color: "var(--text)", fontWeight: 600, fontSize: 14 }}>{tr("Late-night pharmacy")}</p>
                  <p style={{ color: "var(--text-2)", fontSize: 13 }}>{tr("Bahnhof-Apotheke — near Bern HB main station")}</p>
                </div>
                <div>
                  <p style={{ color: "var(--text)", fontWeight: 600, fontSize: 14 }}>{tr("Police")}</p>
                  <p style={{ color: "var(--text-2)", fontSize: 13 }}>
                    {rich(tr("Stadtpolizei Bern and Kantonspolizei Bern — <link/>"), { link: () => <a href="https://www.police.be.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#10b981" }}>police.be.ch</a> })}
                  </p>
                </div>
              </div>
            </div>

            {/* Cultural & Sports */}
            <div style={cardStyle}>
              <h3 style={{ color: "var(--text)", fontWeight: 700, fontSize: 16, marginBottom: 10 }}>{tr("Culture & Landmarks")}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div>
                  <a href="https://www.bhm.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)", fontWeight: 600, fontSize: 14 }}>{tr("Historisches Museum Bern")}</a>
                  <p style={{ color: "var(--text-2)", fontSize: 13 }}>{tr("Also houses the Einstein Museum; largest historical museum in Switzerland")}</p>
                </div>
                <div>
                  <a href="https://www.kunstmuseumbern.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)", fontWeight: 600, fontSize: 14 }}>{tr("Kunstmuseum Bern")}</a>
                  <p style={{ color: "var(--text-2)", fontSize: 13 }}>{tr("Permanent collection includes Paul Klee works")}</p>
                </div>
                <div>
                  <p style={{ color: "var(--text)", fontWeight: 600, fontSize: 14 }}>{tr("UNESCO Old Town (Altstadt)")}</p>
                  <p style={{ color: "var(--text-2)", fontSize: 13 }}>{tr("6 km of sandstone arcaded walkways (Lauben); 11 Renaissance fountains; free to explore")}</p>
                </div>
                <div>
                  <p style={{ color: "var(--text)", fontWeight: 600, fontSize: 14 }}>{tr("Zytglogge (Clock Tower)")}</p>
                  <p style={{ color: "var(--text-2)", fontSize: 13 }}>{tr("Animated clock mechanism performs 4 min before every hour; guided tours available")}</p>
                </div>
                <div>
                  <a href="https://www.einstein-bern.ch" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)", fontWeight: 600, fontSize: 14 }}>{tr("Einstein House, Kramgasse 49")}</a>
                  <p style={{ color: "var(--text-2)", fontSize: 13 }}>{tr("Where Einstein developed Special Relativity (1905)")}</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* SECTION 5 — Indian Food & Grocery */}
        <section style={{ marginBottom: 56 }}>
          <h2 style={{ color: "var(--text)", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>{tr("Indian Restaurants & Grocery")}</h2>
          <p style={{ color: "var(--text-2)", fontSize: 13, marginBottom: 24 }}>{tr("Indian dining and grocery in Bern — links open in Google Maps.")}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>

            <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 16, padding: "20px 22px" }}>
              <h3 style={{ margin: "0 0 14px", fontSize: 13, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--text-3)" }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 8 }}><EmojiIcon e="🍛" size={18} /></span>{tr("Restaurants")}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { name: tr("Namaste Bern"), note: "Central Bern — classic North Indian menu", href: "https://maps.google.com/?q=Namaste+Restaurant+Bern" },
                  { name: tr("Rajasthan Restaurant"), note: "Vegetarian and meat dishes, city centre", href: "https://maps.google.com/?q=Rajasthan+Restaurant+Bern" },
                  { name: tr("Taj Mahal Bern"), note: "Tandoor specialties near Bahnhof", href: "https://maps.google.com/?q=Taj+Mahal+Restaurant+Bern" },
                  { name: tr("Curry House Bern"), note: "Affordable curries and thalis", href: "https://maps.google.com/?q=Curry+House+Bern+Switzerland" },
                  { name: tr("More on Maps →"), note: "Browse all Indian restaurants", href: "https://www.google.com/maps/search/Indian+restaurants+Bern+Switzerland" },
                ].map(r => (
                  <a key={r.name} href={r.href} target="_blank" rel="noopener noreferrer" style={{ display: "flex", flexDirection: "column", textDecoration: "none" }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "var(--in)" }}>{r.name}</span>
                    <span style={{ fontSize: 11, color: "var(--text-3)", marginTop: 1 }}>{tr(r.note)}</span>
                  </a>
                ))}
              </div>
            </div>

            <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 16, padding: "20px 22px" }}>
              <h3 style={{ margin: "0 0 14px", fontSize: 13, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--text-3)" }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 8 }}><EmojiIcon e="🛒" size={18} /></span>{tr("Indian & Asian Groceries")}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { name: tr("Asia Shop Bern"), note: "Indian spices, lentils, basmati rice", href: "https://maps.google.com/?q=Asia+Shop+Bern+Switzerland" },
                  { name: tr("Exotic Food Bern"), note: "South Asian and tropical groceries", href: "https://maps.google.com/?q=Exotic+Food+Bern+Switzerland" },
                  { name: tr("Sri Lanka Supermarket"), note: "Sri Lankan and Indian products", href: "https://maps.google.com/?q=Sri+Lanka+Supermarket+Bern" },
                  { name: tr("More on Maps →"), note: "Browse all Indian grocery stores", href: "https://www.google.com/maps/search/Indian+grocery+Bern+Switzerland" },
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
          <h2 style={{ color: "var(--text)", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>{tr("Emergency & Contacts")}</h2>
          <p style={{ color: "var(--text-2)", fontSize: 14, marginBottom: 24 }}>{tr("Save these numbers before you need them")}</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>

            {/* Swiss Emergency Numbers */}
            <div style={cardStyle}>
              <h3 style={{ color: "var(--text)", fontWeight: 700, fontSize: 16, marginBottom: 12 }}>{tr("Swiss Emergency Numbers")}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {emergencyNumbers.map((e) => (
                  <div key={e.number} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{
                      background: "rgba(239,68,68,0.12)",
                      color: "#ef4444",
                      fontWeight: 800,
                      fontSize: 15,
                      padding: "2px 10px",
                      borderRadius: 8,
                      minWidth: 48,
                      textAlign: "center",
                      fontVariantNumeric: "tabular-nums",
                    }}>{e.number}</span>
                    <span style={{ color: "var(--text-2)", fontSize: 14 }}>{tr(e.label)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bern Key Contacts */}
            <div style={cardStyle}>
              <h3 style={{ color: "var(--text)", fontWeight: 700, fontSize: 16, marginBottom: 12 }}>{tr("Bern Key Contacts")}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div>
                  <p style={{ color: "var(--text)", fontWeight: 600, fontSize: 14 }}>{tr("Stadtpolizei / Kantonspolizei Bern")}</p>
                  <a href="https://www.police.be.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#10b981", fontSize: 13 }}>police.be.ch</a>
                </div>
                <div>
                  <p style={{ color: "var(--text)", fontWeight: 600, fontSize: 14 }}>{tr("City Hall — Rathaus Bern")}</p>
                  <p style={{ color: "var(--text-2)", fontSize: 13 }}>{tr("Rathausplatz 2, 3011 Bern")}</p>
                  <a href="https://www.bern.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#10b981", fontSize: 13 }}>bern.ch</a>
                </div>
                <div>
                  <p style={{ color: "var(--text)", fontWeight: 600, fontSize: 14 }}>{tr("Indian Embassy Berne")}</p>
                  <p style={{ color: "var(--text-2)", fontSize: 13 }}>{tr("Kirchenfeldstrasse 28, 3005 Bern")}</p>
                  <p style={{ color: "var(--text-2)", fontSize: 13 }}>{tr("Tel: +41 31 350 11 30")}</p>
                  <a href="https://www.indembassybern.gov.in" target="_blank" rel="noopener noreferrer" style={{ color: "#10b981", fontSize: 13 }}>indembassybern.gov.in</a>
                </div>
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
