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
    alternates: await seoAlternates("/cities/geneva"),
  title: tr("Indians in Geneva: Community & Careers Guide"),
  description: tr("Guide for Indians in Geneva — Indian association Geneva, UN jobs, professional networking groups, consulate, registration, and Indian community events."),
  keywords: ["Indians in Geneva", "Indian association Geneva", "Indian professional networking Geneva", "Indian community Geneva", "Indian consulate Geneva"],
  openGraph: { images: ["/opengraph-image.jpg"],
    title: tr("Indians in Geneva: Community & Careers Guide"),
    description: tr("Guide for Indians in Geneva — Indian association Geneva, UN jobs, professional networking groups, consulate, registration, and Indian community events."),
  },
  };
}

const sectionHeading: React.CSSProperties = {
  fontFamily: "'Playfair Display', Georgia, serif",
  fontSize: "1.4rem",
  fontWeight: 700,
  color: "var(--text)",
  marginBottom: 16,
};

const bodyText: React.CSSProperties = {
  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
  fontSize: 13,
  color: "var(--text-2)",
  lineHeight: 1.6,
};

const card: React.CSSProperties = {
  background: "var(--surface-2)",
  border: "1px solid var(--border)",
  borderRadius: 16,
  padding: "16px 20px",
};

const subLabel: React.CSSProperties = {
  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
  fontSize: 13,
  fontWeight: 600,
  color: "var(--text)",
  marginBottom: 4,
  marginTop: 12,
};

export default async function GenevaPage() {
  const tr = await getTr();
  return (
    <div>
      <PageHeader
        title={tr("Indians in Geneva")}
        subtitle={tr("Switzerland's international city — home to the UN, WHO, and a thriving Indian professional community along the shores of Lac Léman.")}
        badge={tr("City Guide")}
        gradient="from-blue-600 to-cyan-500"
        heroImage="/images/cities/gallery/geneva-1.webp"
        heroImageAlt={tr("Geneva lakeside")}
        heroImagePosition="center 30%"
        breadcrumbs={[
          { label: tr("Cities"), href: tr.href("/cities") },
          { label: tr("Geneva") },
        ]}
      />

      {/* Hero Image */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 16px 0" }}>
        <img
          src="/images/cities/geneva.webp"
          alt={tr("Geneva, Switzerland in summer")}
          style={{ width: "100%", height: 280, objectFit: "cover", borderRadius: 16 }}
        />
      </div>

        <CityGallery slug="geneva" name="Geneva" />
        <CityTop10 slug="geneva" name="Geneva" />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 16px 64px", display: "flex", flexDirection: "column", gap: 48 }}>

        {/* SECTION 1 — Quick Actions */}
        <section>
          <h2 style={sectionHeading}>{tr("Quick Actions")}</h2>
          <style>{`
            .geneva-quick-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 12px;
            }
            @media (min-width: 640px) {
              .geneva-quick-grid {
                grid-template-columns: repeat(4, 1fr);
              }
            }
          `}</style>
          <div className="geneva-quick-grid">
            {[
              { emoji: "🏛️", label: tr("Register Address"), sub: "OCPM — ge.ch", href: "https://www.ge.ch/population-genevoise-population/annonce-arrivee-commune" },
              { emoji: "🚎", label: tr("TPG Transport"), sub: "Trams & buses", href: "https://www.tpg.ch/en" },
              { emoji: "🇮🇳", label: tr("Indian Consulate"), sub: "cgigeneva.gov.in", href: "https://www.cgigeneva.gov.in" },
              { emoji: "💻", label: tr("Canton Services"), sub: "ge.ch", href: "https://www.ge.ch" },
            ].map((item) => (
              <a
                key={item.label}
                href={tr.href(item.href)}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  ...card,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  gap: 6,
                  padding: "20px 12px",
                  textDecoration: "none",
                  transition: "opacity 0.15s",
                }}
              >
                <EmojiIcon e={item.emoji} size={28} />
                <span style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", fontSize: 13, fontWeight: 700, color: "var(--text)" }}>{tr(item.label)}</span>
                <span style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", fontSize: 11, color: "var(--text-2)" }}>{tr(item.sub)}</span>
              </a>
            ))}
          </div>
        </section>

        {/* SECTION 2 — Newcomer Track */}
        <section style={{ ...card, borderLeft: "4px solid #f97316" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <span style={{
              background: "rgba(249,115,22,0.12)",
              color: "#f97316",
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.06em",
              padding: "3px 10px",
              borderRadius: 20,
              textTransform: "uppercase",
            }}>{tr("For Newcomers")}</span>
          </div>
          <h2 style={{ ...sectionHeading, marginBottom: 20 }}>{tr("Settling In")}</h2>

          {/* Registration */}
          <div style={{ marginBottom: 24 }}>
            <p style={subLabel}>{tr("Registration — OCPM")}</p>
            <div style={{ ...card, marginTop: 8 }}>
              <p style={bodyText}>{rich(tr("<b>Office:</b> Office cantonal de la population et des migrations (OCPM) — <link/>"), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: () => <a href="https://www.ge.ch/population" target="_blank" rel="noopener noreferrer" style={{ color: "#3b82f6" }}>ge.ch/population</a> })}</p>
              <p style={{ ...bodyText, marginTop: 6 }}>{rich(tr("<b>Deadline:</b> Within <b2>8 days of arrival</b2> — stricter than most Swiss cantons."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, b2: (chunk) => <strong style={{ color: "#f97316" }}>{chunk}</strong> })}</p>
              <p style={{ ...bodyText, marginTop: 6 }}><strong style={{ color: "var(--text)" }}>{tr("Online form:")}</strong> <a href="https://www.ge.ch/s-annoncer-dans-commune-genevoise" target="_blank" rel="noopener noreferrer" style={{ color: "#3b82f6" }}>ge.ch/s-annoncer-dans-commune-genevoise</a></p>
              <p style={{ ...bodyText, marginTop: 6 }}><strong style={{ color: "var(--text)" }}>{tr("Documents needed:")}</strong> {tr("Valid passport/ID, signed lease or accommodation proof, residence permit (L/B/C/G/F), passport photos, birth/marriage certificates for families.")}</p>
            </div>
          </div>

          {/* Utilities */}
          <div style={{ marginBottom: 24 }}>
            <p style={subLabel}>{tr("Utilities")}</p>
            <div style={{ ...card, marginTop: 8 }}>
              <p style={bodyText}>{rich(tr("<b>SIG — <link/></b> — Services Industriels de Genève handles electricity, water, gas, and heating for all of Geneva. One-stop setup."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: () => <a href="https://www.sig-ge.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#3b82f6" }}>sig-ge.ch</a> })}</p>
              <p style={{ ...bodyText, marginTop: 6 }}>{rich(tr("<b>Internet:</b> <link>Swisscom</link>, <link2>Sunrise</link2>, <link3>Salt</link3> — compare at <link4/>."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: (chunk) => <a href="https://www.swisscom.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#3b82f6" }}>{chunk}</a>, link2: (chunk) => <a href="https://www.sunrise.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#3b82f6" }}>{chunk}</a>, link3: (chunk) => <a href="https://www.salt.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#3b82f6" }}>{chunk}</a>, link4: () => <a href="https://www.comparis.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#3b82f6" }}>comparis.ch</a> })}</p>
            </div>
          </div>

          {/* Transport */}
          <div style={{ marginBottom: 24 }}>
            <p style={subLabel}>{tr("Public Transport")}</p>
            <div style={{ ...card, marginTop: 8 }}>
              <p style={bodyText}>{rich(tr("<b>TPG — <link/></b> — Transports Publics Genevois: trams, buses, trolleybuses across Geneva."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: () => <a href="https://www.tpg.ch/en" target="_blank" rel="noopener noreferrer" style={{ color: "#3b82f6" }}>tpg.ch</a> })}</p>
              <p style={{ ...bodyText, marginTop: 6 }}>{rich(tr("<b>unireso — <link/></b> — Regional network covering Geneva and surrounding French territory."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: () => <a href="https://www.unireso.com" target="_blank" rel="noopener noreferrer" style={{ color: "#3b82f6" }}>unireso.com</a> })}</p>
              <p style={{ ...bodyText, marginTop: 6 }}><strong style={{ color: "var(--text)" }}>{tr("TPG App:")}</strong> {tr("Tickets, journey planner, real-time departures.")}</p>
              <p style={{ ...bodyText, marginTop: 6 }}>{tr("Geneva is very walkable; many enjoy the free electric Mouettes boat taxis on Lake Geneva.")}</p>
            </div>
          </div>

          {/* Education */}
          <div style={{ marginBottom: 24 }}>
            <p style={subLabel}>{tr("Education & Universities")}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 10, marginTop: 8 }}>
              {[
                { name: tr("University of Geneva (UNIGE)"), url: "https://www.unige.ch", note: "~17,000 students; medicine, law, science, international relations." },
                { name: tr("Graduate Institute"), url: "https://www.graduateinstitute.ch", note: "International affairs; attracts Indian diplomatic and policy students." },
                { name: tr("Webster University Geneva"), url: "https://www.webstergeneva.ch", note: "English-medium; popular with international families." },
                { name: tr("Ecolint (Geneva International School)"), url: "https://www.ecolint.ch", note: "IB curriculum; expat-friendly." },
              ].map((u) => (
                <a key={u.name} href={u.url} target="_blank" rel="noopener noreferrer" style={{ ...card, textDecoration: "none", display: "block" }}>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", fontSize: 13, fontWeight: 600, color: "var(--text)", marginBottom: 4 }}>{u.name}</p>
                  <p style={bodyText}>{tr(u.note)}</p>
                </a>
              ))}
            </div>
          </div>

          {/* Making Friends */}
          <div>
            <p style={subLabel}>{tr("Making Friends & Expat Groups")}</p>
            <div style={{ ...card, marginTop: 8 }}>
              <p style={bodyText}>{rich(tr("<b>Indian Association Geneva (IAG) — <link/></b> — Cultural events, Diwali, Holi, festivals year-round."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: () => <a href="https://www.indianassociationgeneva.com" target="_blank" rel="noopener noreferrer" style={{ color: "#3b82f6" }}>indianassociationgeneva.com</a> })}</p>
              <p style={{ ...bodyText, marginTop: 6 }}>{rich(tr("<b>InterNations Geneva</b> — Large expat meetup community with regular events."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</p>
              <p style={{ ...bodyText, marginTop: 6 }}>{rich(tr("<b>UN / CERN / WHO staff networks</b> — Many Indians work at UN Geneva, CERN, WHO, and WTO; professional networking via LinkedIn is common."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</p>
            </div>
          </div>
        </section>

        {/* SECTION 3 — Resident Track */}
        <section style={{ ...card, borderLeft: "4px solid #10b981" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <span style={{
              background: "rgba(16,185,129,0.12)",
              color: "#10b981",
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.06em",
              padding: "3px 10px",
              borderRadius: 20,
              textTransform: "uppercase",
            }}>{tr("Community & Daily Life")}</span>
          </div>
          <h2 style={{ ...sectionHeading, marginBottom: 20 }}>{tr("Living in Geneva")}</h2>

          {/* Indian Community */}
          <div style={{ marginBottom: 24 }}>
            <p style={subLabel}>{tr("Indian Community")}</p>
            <div style={{ ...card, marginTop: 8 }}>
              <p style={bodyText}>{rich(tr("<b>Indian Consulate General Geneva — <link/></b> — Handles OCI, passport, visa, and attestation for Western Switzerland (Romandy + Ticino); appointment-based."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: () => <a href="https://www.cgigeneva.gov.in" target="_blank" rel="noopener noreferrer" style={{ color: "#3b82f6" }}>cgigeneva.gov.in</a> })}</p>
              <p style={{ ...bodyText, marginTop: 6 }}>{rich(tr("<b>Indian Association Geneva (IAG) — <link/></b> — Festivals, cultural programs, and community networking."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: () => <a href="https://www.indianassociationgeneva.com" target="_blank" rel="noopener noreferrer" style={{ color: "#3b82f6" }}>indianassociationgeneva.com</a> })}</p>
              <p style={{ ...bodyText, marginTop: 6 }}>{tr("Many Indians are employed at CERN, WHO, WTO, UN Geneva, and international NGOs, making Geneva one of the most professionally connected Indian communities in Europe.")}</p>
            </div>
          </div>

          {/* City Resources */}
          <div style={{ marginBottom: 24 }}>
            <p style={subLabel}>{tr("City Resources")}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10, marginTop: 8 }}>
              {[
                { label: tr("City of Geneva"), url: "https://www.geneve.ch", note: "geneve.ch — city services, events, local administration." },
                { label: tr("Canton Geneva"), url: "https://www.ge.ch", note: "ge.ch — taxes, permits, official forms, OCPM." },
              ].map((r) => (
                <a key={r.label} href={r.url} target="_blank" rel="noopener noreferrer" style={{ ...card, textDecoration: "none", display: "block" }}>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", fontSize: 13, fontWeight: 600, color: "var(--text)", marginBottom: 4 }}>{tr(r.label)}</p>
                  <p style={bodyText}>{tr(r.note)}</p>
                </a>
              ))}
            </div>
            <p style={{ ...bodyText, marginTop: 10 }}>{tr("Geneva is bilingual in practice but the official language is French — learning French is strongly recommended for integration.")}</p>
          </div>

          {/* Civic Engagement */}
          <div>
            <p style={subLabel}>{tr("Civic Engagement")}</p>
            <div style={{ ...card, marginTop: 8 }}>
              <p style={bodyText}>{rich(tr("<b>Neighbourhood councils (Conseils municipaux de quartier)</b> — Geneva has 8 districts; residents can participate in local decision-making."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</p>
              <p style={{ ...bodyText, marginTop: 6 }}>{rich(tr("<b>Volunteering:</b> <link>Caritas Genève</link>, CICR volunteers, and Croix-Rouge Geneva all welcome volunteers."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: (chunk) => <a href="https://www.caritas-geneve.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#3b82f6" }}>{chunk}</a> })}</p>
              <p style={{ ...bodyText, marginTop: 6 }}>{rich(tr("<b>City council meetings (Conseil Municipal):</b> Public; schedule at <link/>."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong>, link: () => <a href="https://www.geneve.ch" target="_blank" rel="noopener noreferrer" style={{ color: "#3b82f6" }}>geneve.ch</a> })}</p>
            </div>
          </div>
        </section>

        {/* SECTION 4 — Amenities & Recreation */}
        <section>
          <h2 style={sectionHeading}>{tr("Amenities & Recreation")}</h2>

          {/* Parks */}
          <div style={{ marginBottom: 20 }}>
            <p style={subLabel}>{tr("Parks & Nature")}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 10, marginTop: 8 }}>
              {[
                { name: tr("Parc des Bastions"), note: "Central park with giant chess sets and the Reformation Wall in university gardens." },
                { name: tr("Jardin Anglais"), note: "Lakeside park home to the famous Flower Clock (Horloge Fleurie)." },
                { name: tr("Bois de la Bâtie"), note: "Forested park with small animal enclosure and BBQ areas." },
                { name: tr("Lac Léman (Lake Geneva)"), note: "Swimming at Plage des Eaux-Vives and Genève-Plage in summer." },
                { name: tr("Salève Mountain"), note: "Cable car from Veyrier (France side); hiking, paragliding, panoramic Alps views." },
              ].map((p) => (
                <div key={p.name} style={card}>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", fontSize: 13, fontWeight: 600, color: "var(--text)", marginBottom: 4 }}>{p.name}</p>
                  <p style={bodyText}>{tr(p.note)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Health & Safety */}
          <div style={{ marginBottom: 20 }}>
            <p style={subLabel}>{tr("Health & Safety")}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 10, marginTop: 8 }}>
              {[
                { name: tr("HUG — Hôpitaux Universitaires de Genève"), url: "https://www.hug.ch", note: "Main university hospital with 24/7 ER. Rue Gabrielle-Perret-Gentil 4, 1211 Geneva." },
                { name: tr("Hôpital de la Tour"), url: "https://www.latour.ch", note: "Private hospital with 24/7 ER; popular with expats, multilingual staff." },
                { name: tr("Police cantonale"), url: "https://www.police.ge.ch", note: "police.ge.ch — Geneva cantonal police services." },
              ].map((h) => (
                <a key={h.name} href={h.url} target="_blank" rel="noopener noreferrer" style={{ ...card, textDecoration: "none", display: "block" }}>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", fontSize: 13, fontWeight: 600, color: "var(--text)", marginBottom: 4 }}>{h.name}</p>
                  <p style={bodyText}>{tr(h.note)}</p>
                </a>
              ))}
            </div>
            <p style={{ ...bodyText, marginTop: 10 }}>{tr("Late-night pharmacy: Pharmacie Principale near Cornavin station (extended hours).")}</p>
          </div>

          {/* Cultural & Sports */}
          <div>
            <p style={subLabel}>{tr("Cultural & Sports")}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 10, marginTop: 8 }}>
              {[
                { name: tr("Musée d'Art et d'Histoire (MAH)"), url: "https://www.mahgeneve.ch", note: "Free entry on first Sunday of each month." },
                { name: tr("Palais des Nations"), url: "https://www.ungeneva.org", note: "UN Geneva — guided tours available, book in advance." },
                { name: tr("MAMCO"), url: "https://www.mamco.ch", note: "Contemporary art museum in central Geneva." },
                { name: tr("Piscine des Vernets"), url: "https://www.geneve.ch", note: "Olympic indoor swimming pool." },
                { name: tr("Bibliothèque de Genève (BGE)"), url: "https://www.bge-geneve.ch", note: "Main public library with extensive collections." },
              ].map((c) => (
                <a key={c.name} href={c.url} target="_blank" rel="noopener noreferrer" style={{ ...card, textDecoration: "none", display: "block" }}>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", fontSize: 13, fontWeight: 600, color: "var(--text)", marginBottom: 4 }}>{c.name}</p>
                  <p style={bodyText}>{tr(c.note)}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5 — Indian Food & Grocery */}
        <section style={{ marginBottom: 56 }}>
          <h2 style={sectionHeading}>{tr("Indian Restaurants & Grocery")}</h2>
          <p style={{ fontSize: 13, color: "var(--text-3)", marginBottom: 24 }}>{tr("Indian dining and grocery in Geneva — links open in Google Maps.")}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>

            <div style={{ background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 16, padding: "20px 22px" }}>
              <h3 style={{ margin: "0 0 14px", fontSize: 13, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--text-3)" }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 8 }}><EmojiIcon e="🍛" size={18} /></span>{tr("Restaurants")}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { name: tr("Indian Summer"), note: "Rue de Rive area — popular lunch and dinner", href: "https://maps.google.com/?q=Indian+Summer+Restaurant+Geneva" },
                  { name: tr("Gandhi Restaurant"), note: "Traditional North Indian, city centre", href: "https://maps.google.com/?q=Gandhi+Restaurant+Geneva+Switzerland" },
                  { name: tr("Namaste Geneva"), note: "Pâquis quarter — friendly neighbourhood spot", href: "https://maps.google.com/?q=Namaste+Restaurant+Geneva+Switzerland" },
                  { name: tr("Bollywood Geneva"), note: "Bollywood-themed, generous portions", href: "https://maps.google.com/?q=Bollywood+Restaurant+Geneva+Switzerland" },
                  { name: tr("Le Taj Mahal"), note: "Classic Indian near Cornavin station", href: "https://maps.google.com/?q=Taj+Mahal+Restaurant+Geneva+Switzerland" },
                  { name: tr("More on Maps →"), note: "Browse all Indian restaurants", href: "https://www.google.com/maps/search/Indian+restaurants+Geneva+Switzerland" },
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
                  { name: tr("Asia Shop Geneva"), note: "Pâquis — Indian spices, rice, dal, frozen goods", href: "https://maps.google.com/?q=Asia+Shop+Geneva+Switzerland" },
                  { name: tr("Exotic Bazaar Geneva"), note: "South Asian and tropical products", href: "https://maps.google.com/?q=Exotic+Bazaar+Geneva+Switzerland" },
                  { name: tr("Sri Lanka Food Shop"), note: "Sri Lankan and Indian groceries, Pâquis", href: "https://maps.google.com/?q=Sri+Lanka+Food+Shop+Geneva+Switzerland" },
                  { name: tr("More on Maps →"), note: "Browse all Indian grocery stores", href: "https://www.google.com/maps/search/Indian+grocery+store+Geneva+Switzerland" },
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
          <h2 style={sectionHeading}>{tr("Emergency & Contacts")}</h2>

          {/* Emergency numbers */}
          <div style={{ marginBottom: 20 }}>
            <p style={subLabel}>{tr("Swiss Emergency Numbers")}</p>
            <div style={{ ...card, marginTop: 8 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 10 }}>
                {[
                  { num: "117", label: tr("Police") },
                  { num: "118", label: tr("Fire") },
                  { num: "144", label: tr("Ambulance") },
                  { num: "1414", label: tr("REGA Helicopter") },
                  { num: "145", label: tr("Poison Control") },
                  { num: "143", label: tr("Emotional Support") },
                  { num: "112", label: tr("European Emergency") },
                ].map((e) => (
                  <div key={e.num} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{
                      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                      fontSize: 18,
                      fontWeight: 800,
                      color: "#ef4444",
                      minWidth: 48,
                    }}>{e.num}</span>
                    <span style={bodyText}>{tr(e.label)}</span>
                  </div>
                ))}
              </div>
              <p style={{ ...bodyText, marginTop: 12, color: "var(--text-3)", fontSize: 12 }}>{tr("All numbers are the same nationwide across Switzerland.")}</p>
            </div>
          </div>

          {/* Geneva contacts */}
          <div>
            <p style={subLabel}>{tr("Geneva Key Contacts")}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 10, marginTop: 8 }}>
              {[
                { name: tr("Police cantonale Geneva"), url: "https://www.police.ge.ch", detail: "police.ge.ch" },
                { name: tr("City Hall (Hôtel de Ville)"), url: "https://www.geneve.ch", detail: "Rue de l'Hôtel-de-Ville 2, 1204 Geneva — geneve.ch" },
                { name: tr("Indian Consulate General Geneva"), url: "https://www.cgigeneva.gov.in", detail: "cgigeneva.gov.in — OCI, passport, visa, attestation" },
                { name: tr("Indian Embassy Berne"), url: "https://www.indembassybern.gov.in", detail: "indembassybern.gov.in — overall diplomatic mission" },
              ].map((c) => (
                <a key={c.name} href={c.url} target="_blank" rel="noopener noreferrer" style={{ ...card, textDecoration: "none", display: "block" }}>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", fontSize: 13, fontWeight: 600, color: "var(--text)", marginBottom: 4 }}>{c.name}</p>
                  <p style={bodyText}>{tr(c.detail)}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
