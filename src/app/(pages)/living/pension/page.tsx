"use client";

/*
 * Sources (checked 28 November 2026; key facts re-checked 5 December 2026): ahv-iv.ch/p/2.01.e; bsv.admin.ch/de/newnsb/BqB41FVYi5FB;
 * bsv.admin.ch/de/die-dritte-saeule; bsv.admin.ch kurzuebersicht-abkommen.pdf; zas.admin.ch/en/reimbursement-of-contributions;
 * faq.bsv.admin.ch/en/node/469; sfbvg.ch/en/tasks/cash-payment-on-departure-abroad
 */

import EmojiIcon from "@/components/ui/EmojiIcon";
import { useState } from "react";
import KeyFacts from "@/components/guide/KeyFacts";
import RelatedGuides from "@/components/guide/RelatedGuides";
import PageHeader from "@/components/ui/PageHeader";
import SeekAdviceForm from "@/components/ui/SeekAdviceForm";
import { ExternalLink, Shield, Lightbulb, AlertTriangle } from "lucide-react";
import FaqSection, { type Faq } from "@/components/ui/FaqSection";
import { useTr } from "@/lib/i18n/client";

import { rich } from "@/lib/i18n/rich";
const TABS = [
  { id: "pillar1", label: "🏛️ Pillar 1", sublabel: "State (AHV/OASI)" },
  { id: "pillar2", label: "🏢 Pillar 2", sublabel: "Occupational (BVG)" },
  { id: "pillar3", label: "💡 Pillar 3", sublabel: "Private Savings" },
];

const GOLD = "rgba(201,169,110,";
const ACCENT = "#CEB07A";

function SectionCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`card ${className}`} style={{ padding: "28px 32px", borderRadius: 20 }}>
      {children}
    </div>
  );
}

function Callout({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div style={{
      background: `${GOLD}0.07)`,
      border: `1px solid ${GOLD}0.22)`,
      borderLeft: `3px solid ${ACCENT}`,
      borderRadius: 14, padding: "18px 22px", marginTop: 20,
      display: "flex", gap: 14, alignItems: "flex-start",
    }}>
      <div style={{ color: ACCENT, flexShrink: 0, marginTop: 2 }}>{icon}</div>
      <div>
        <div style={{ fontSize: 12, fontWeight: 700, color: ACCENT, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{title}</div>
        <div style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.65, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{children}</div>
      </div>
    </div>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="card" style={{
      textAlign: "center", padding: "24px 20px",
      border: `1px solid ${GOLD}0.18)`,
    }}>
      <div style={{
        fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 800,
        color: ACCENT, fontFamily: "'Playfair Display', Georgia, serif",
        marginBottom: 8,
      }}>{value}</div>
      <div style={{ fontSize: 12, color: "var(--text-3)", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{label}</div>
    </div>
  );
}

const F = "'Plus Jakarta Sans', system-ui, sans-serif";
const H3 = { fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.1rem", color: "var(--text)", marginBottom: 14, marginTop: 0 } as const;
const P = { fontSize: 13, color: "var(--text-2)", lineHeight: 1.7, marginBottom: 14, fontFamily: F } as const;

function KVList({ rows }: { rows: [string, string][] }) {
  const { tr, href: trHref } = useTr();
  return (
    <ul style={{ paddingLeft: 18, margin: 0 }}>
      {rows.map(([k, v]) => (
        <li key={k} style={{ fontSize: 13, color: "var(--text-2)", marginBottom: 8, fontFamily: F }}>
          <strong style={{ color: "var(--text)" }}>{tr(k)}:</strong> {tr(v)}
        </li>
      ))}
    </ul>
  );
}

function FigTable({ head, rows }: { head: string[]; rows: [string, string, string, boolean?][] }) {
  const { tr, href: trHref } = useTr();
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontVariantNumeric: "tabular-nums" }}>
        <thead>
          <tr style={{ background: `${GOLD}0.12)` }}>
            {head.map((h, i) => (
              <th key={h} style={{ padding: "12px 16px", textAlign: i === 0 ? "left" : "right", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", color: ACCENT, textTransform: "uppercase", fontFamily: F, borderBottom: `1px solid ${GOLD}0.18)` }}>{tr(h)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([l, a, b, hi]) => (
            <tr key={l} style={{ borderBottom: "1px solid var(--border)" }}>
              <td style={{ padding: "13px 16px", fontSize: 13, color: "var(--text-2)", fontFamily: F }}>{tr(l)}</td>
              <td style={{ padding: "13px 16px", fontSize: 13, fontWeight: 700, textAlign: "right", color: "var(--text)", fontFamily: F }}>{tr(a)}</td>
              <td style={{ padding: "13px 16px", fontSize: 13, fontWeight: 700, textAlign: "right", color: hi ? ACCENT : "var(--text)", fontFamily: F }}>{tr(b)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SrcLine({ children }: { children: React.ReactNode }) {
  return <p style={{ fontSize: 12, color: "var(--text-3)", marginTop: 12, marginBottom: 0, fontFamily: F }}>{children}</p>;
}

const LNK = { color: ACCENT, textDecoration: "underline" } as const;

function Pillar1() {
  const { tr, href: trHref } = useTr();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
        <SectionCard>
          <h3 style={H3}>{tr("What is it?")}</h3>
          <p style={P}>{rich(tr("Pillar 1 is the state <b>Old-Age and Survivors' Insurance (OASI/AHV/AVS)</b>, together with disability insurance (IV/AI) and income compensation (EO/APG). It is meant to cover basic living costs in retirement."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</p>
          <KVList rows={[
            [tr("Who pays"), tr("Employees from 1 January after their 17th birthday (AHV-IV leaflet 2.01).")],
            [tr("How"), tr("Your employer deducts your share from your salary and pays it with the employer's share to the compensation office.")],
            [tr("Your record"), tr("Contributions are recorded in your individual account (IK/CI). Request a statement to check for gaps.")],
          ]} />
        </SectionCard>

        <SectionCard>
          <h3 style={H3}>{tr("Contribution rates on salary")}</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              ["Total AHV + IV + EO", "10.6%", true],
              ["Employee share (deducted from pay)", "5.3%", false],
              ["Employer share", "5.3%", false],
              ["Breakdown", "AHV 8.7% · IV 1.4% · EO 0.5%", false],
            ].map(([k, v, hi]) => (
              <div key={String(k)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 10, background: hi ? `${GOLD}0.10)` : "var(--surface-2)", border: `1px solid ${hi ? `${GOLD}0.22)` : "var(--border)"}` }}>
                <span style={{ fontSize: 12, color: "var(--text-2)", fontFamily: F }}>{String(k)}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: hi ? ACCENT : "var(--text)", fontFamily: F, textAlign: "right" }}>{String(v)}</span>
              </div>
            ))}
          </div>
          <SrcLine>{rich(tr("Source: <link>AHV-IV leaflet 2.01, salary contributions</link>. Unemployment insurance (ALV) is deducted separately."), { link: (chunk) => <a href="https://www.ahv-iv.ch/p/2.01.e" target="_blank" rel="noopener noreferrer" style={LNK}>{chunk}</a> })}</SrcLine>
        </SectionCard>
      </div>

      <SectionCard>
        <h3 style={{ ...H3, marginBottom: 4 }}>{tr("Key figures: AHV/IV pensions 2026 and 2027")}</h3>
        <p style={{ fontSize: 12, color: "var(--text-3)", marginBottom: 16, fontFamily: F }}>{tr("Full individual pension (full contribution record), CHF per month")}</p>
        <FigTable head={[tr("Parameter"), "2026", "2027"]} rows={[
          [tr("Minimum full pension"), "1,260", "1,280"],
          [tr("Maximum full pension"), "2,520", "2,560", true],
          [tr("Minimum contribution, self-employed / non-employed (CHF per year)"), "530", "541"],
        ]} />
        <SrcLine>{rich(tr("Source: <link>Federal Council / FSIO, 2 October 2026: pensions rise by about 1.59% from 1 January 2027</link>."), { link: (chunk) => <a href="https://www.bsv.admin.ch/de/newnsb/BqB41FVYi5FB" target="_blank" rel="noopener noreferrer" style={LNK}>{chunk}</a> })}</SrcLine>
      </SectionCard>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 }}>
        <StatCard value="10.6%" label={tr("AHV/IV/EO on gross salary (half each)")} />
        <StatCard value="CHF 2,560" label={tr("Maximum monthly pension from 2027")} />
        <StatCard value="1 year" label={tr("Minimum contributions for an AHV refund (Indian nationals, ZAS)")} />
      </div>

      <SectionCard>
        <h3 style={{ ...H3, marginBottom: 10 }}>{tr("Check your Pillar 1 status")}</h3>
        <p style={{ ...P, marginBottom: 16 }}>{tr("Request an individual account statement to find contribution gaps, and an estimate of your future pension.")}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {[
            ["OASI Information Centre", "https://www.ahv-iv.ch/en/Contacts/Information-Center-OASI-DI"],
            ["Estimate your pension", "https://www.acor-avs.ch/requerant"],
          ].map(([label, url]) => (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="btn btn-sm" style={{ background: `${GOLD}0.12)`, border: `1px solid ${GOLD}0.28)`, color: ACCENT, display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12 }}>
              {tr(label)} <ExternalLink size={11} />
            </a>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

function Pillar2() {
  const { tr, href: trHref } = useTr();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
        <SectionCard>
          <h3 style={H3}>{tr("What is it?")}</h3>
          <p style={P}>{tr("Your occupational pension (BVG/LPP), run by your employer's pension fund (Pensionskasse). You and your employer both pay in, and the savings are held in your own account.")}</p>
          <KVList rows={[
            [tr("Mandatory from"), tr("An annual salary of CHF 22,680 (2026) / CHF 23,040 (2027) with one employer.")],
            [tr("Coordination deduction"), tr("CHF 26,460 (2026) / CHF 26,880 (2027). This is subtracted from your salary to give the insured salary.")],
            [tr("Your numbers"), tr("Your yearly pension fund certificate shows your savings, contributions, risk cover and any possible buy-in.")],
          ]} />
          <SrcLine>{rich(tr("Source: <link>FSIO, 2 October 2026</link>."), { link: (chunk) => <a href="https://www.bsv.admin.ch/de/newnsb/BqB41FVYi5FB" target="_blank" rel="noopener noreferrer" style={LNK}>{chunk}</a> })}</SrcLine>
        </SectionCard>

        <SectionCard>
          <h3 style={H3}>{tr("Key BVG thresholds")}</h3>
          <FigTable head={[tr("CHF per year"), "2026", "2027"]} rows={[
            [tr("Entry threshold"), "22,680", "23,040"],
            [tr("Coordination deduction"), "26,460", "26,880", true],
          ]} />
          <p style={{ fontSize: 12, color: "var(--text-2)", marginTop: 12, marginBottom: 0, lineHeight: 1.6, fontFamily: F }}>{tr("Contribution rates, the conversion rate on the extra-mandatory part, and buy-in rules depend on your fund's regulations. Check your pension fund certificate.")}</p>
        </SectionCard>
      </div>

      <SectionCard>
        <h3 style={H3}>{tr("Leaving Switzerland for India?")}</h3>
        <KVList rows={[
          [tr("Cash payment"), tr("If you leave Switzerland permanently, you can ask for your vested benefits to be paid out in cash. The block on the mandatory part only applies when you move to an EU state, Iceland or Norway and stay compulsorily insured there; no cash payment is possible if you move to Liechtenstein (FSIO FAQ).")],
          [tr("Spouse"), tr("If you are married, your spouse must give written consent.")],
          [tr("Where to apply"), tr("Apply to your pension fund, or to the vested benefits institution (bank or insurer) that holds your money.")],
          [tr("Lost track of an old account?"), tr("The 2nd pillar Central Office (sfbvg.ch) helps you find unclaimed vested benefits.")],
        ]} />
        <SrcLine>{rich(tr("Sources: <link>FSIO FAQ: withdrawing LPP capital when leaving Switzerland</link> · <link2>LOB Guarantee Fund</link2>."), { link: (chunk) => <a href="https://faq.bsv.admin.ch/en/node/469" target="_blank" rel="noopener noreferrer" style={LNK}>{chunk}</a>, link2: (chunk) => <a href="https://sfbvg.ch/en/tasks/cash-payment-on-departure-abroad" target="_blank" rel="noopener noreferrer" style={LNK}>{chunk}</a> })}</SrcLine>
        <Callout icon={<AlertTriangle size={16} />} title={tr("Tax on the payout")}>{tr("A capital payout is taxed. Before you leave, ask your pension fund or vested benefits institution, and the cantonal tax office, how much tax will be deducted.")}</Callout>
      </SectionCard>
    </div>
  );
}

function Pillar3() {
  const { tr, href: trHref } = useTr();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
        <SectionCard>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 14, padding: "4px 12px", borderRadius: 999, background: `${GOLD}0.12)`, border: `1px solid ${GOLD}0.22)`, fontSize: 12, fontWeight: 700, color: ACCENT, letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: F }}>
            <span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 7 }}><EmojiIcon e="👑" size={17} /></span>{tr("Pillar 3a: tied pension savings")}</div>
          <FigTable head={[tr("Maximum deduction"), "2026", "2027"]} rows={[
            // 2025 & 2026: CHF 7,258 — https://www.bsv.admin.ch/de/die-dritte-saeule ; 2027: CHF 7,373 — https://www.bsv.admin.ch/de/newnsb/BqB41FVYi5FB
            [tr("With a pension fund (2nd pillar)"), tr("CHF 7,258"), tr("CHF 7,373"), true],
            [tr("Without a pension fund (20% of earned income, max.)"), tr("CHF 36,288"), tr("CHF 36,864")],
          ]} />
          <KVList rows={[
            [tr("Deductible"), tr("Contributions reduce your taxable income. If you are taxed at source, claim it through a subsequent ordinary assessment (see Taxes).")],
            [tr("Back-payments (new)"), tr("From the 2026 tax year, you can make up missed years for up to ten years back (first for 2025). Conditions: AHV-liable income in Switzerland in both years, and the full regular contribution paid for the current year.")],
            [tr("Withdrawal"), tr("From five years before to five years after the AHV reference age. Earlier if you leave Switzerland for good, start self-employment, buy a home you will live in, or buy into your pension fund.")],
          ]} />
          <SrcLine>{rich(tr("Sources: <link>FSIO: Die dritte Säule</link> · <link2>FSIO: 2027 amounts</link2>."), { link: (chunk) => <a href="https://www.bsv.admin.ch/de/die-dritte-saeule" target="_blank" rel="noopener noreferrer" style={LNK}>{chunk}</a>, link2: (chunk) => <a href="https://www.bsv.admin.ch/de/newnsb/BqB41FVYi5FB" target="_blank" rel="noopener noreferrer" style={LNK}>{chunk}</a> })}</SrcLine>
        </SectionCard>

        <SectionCard>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 14, padding: "4px 12px", borderRadius: 999, background: "rgba(112,188,146,0.10)", border: "1px solid rgba(112,188,146,0.24)", fontSize: 12, fontWeight: 700, color: "#70BC92", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: F }}>
            <span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 7 }}><EmojiIcon e="🚀" size={17} /></span>{tr("Pillar 3b: free savings")}</div>
          <p style={P}>{tr("Pillar 3b is the name for your other private savings and investments, such as bank savings, securities or life insurance. There is no special deduction limit as with 3a, and you can access the money freely. These assets are part of your taxable wealth.")}</p>
          <Callout icon={<Lightbulb size={16} />} title={tr("Choosing a 3a provider")}>{tr("Banks, insurers and app-based providers offer 3a accounts and funds. Compare fees, investment strategy and withdrawal conditions directly with each provider. Indiaspora does not recommend any one company.")}</Callout>
        </SectionCard>
      </div>
    </div>
  );
}


const PAGE_FAQS: Faq[] = [
  { q: "How much is deducted from my salary for AHV/IV/EO?", a: "10.6% of salary in total: 5.3% is deducted from your pay and your employer pays the other 5.3% (AHV 8.7%, IV 1.4%, EO 0.5%), according to AHV-IV leaflet 2.01." },
  { q: "What are the AHV pension amounts for 2026 and 2027?", a: "The full individual old-age pension is CHF 1,260 to 2,520 a month in 2026. From 1 January 2027 it is CHF 1,280 to 2,560 (Federal Council decision of 2 October 2026)." },
  { q: "Can Indians get their AHV contributions refunded when leaving?", a: "India is one of the countries whose nationals can get a refund under certain conditions (ZAS). Conditions: at least one year of contributions, and you and your family (spouse and children under 25) have left Switzerland permanently. The refund is at most 8.7% of the income on which you paid contributions (employee plus employer AHV share). It is paid once you have settled abroad, is taxed at source, and cannot exceed the value of the benefits you would otherwise have received." },
  { q: "Is there a social security agreement between India and Switzerland?", a: "Yes. It has been in force since 29 January 2011 and covers AHV/IV, accident and health insurance (FSIO overview of agreements). Ask the Swiss Compensation Office (ZAS) how it applies to your contribution periods before you decide between a refund and a later pension." },
  { q: "Can I take my pension fund (2nd pillar) money to India?", a: "Yes. If you leave Switzerland permanently and do not move to the EU, Iceland, Norway or Liechtenstein, you can ask for a cash payment of your vested benefits. If you are married, your spouse must consent in writing (FSIO FAQ)." },
  { q: "What is the pillar 3a maximum?", a: "CHF 7,258 in 2026 and CHF 7,373 in 2027 if you have a pension fund. Without one: 20% of earned income, up to CHF 36,288 (2026) or CHF 36,864 (2027)." },
  { q: "Can I withdraw pillar 3a when I leave Switzerland?", a: "Yes. Permanently leaving Switzerland is one of the reasons the FSIO lists for early withdrawal." },
];

const RESOURCES: { group: string; items: [string, string, string][] }[] = [
  { group: "Official information", items: [
    ["FSIO / BSV", "Federal Social Insurance Office: AHV, BVG and pillar 3a", "https://www.bsv.admin.ch/en"],
    ["AHV-IV information centre", "Leaflets on contributions and pensions", "https://www.ahv-iv.ch/en/"],
    ["Leaflet 2.01: salary contributions", "Contribution rates and rules", "https://www.ahv-iv.ch/p/2.01.e"],
    ["FSIO: amounts from 1 January 2027", "New pensions, BVG thresholds and 3a limits", "https://www.bsv.admin.ch/de/newnsb/BqB41FVYi5FB"],
    ["FSIO: pillar 3a", "Limits, withdrawal and back-payments", "https://www.bsv.admin.ch/de/die-dritte-saeule"],
  ]},
  { group: "India & leaving Switzerland", items: [
    ["FSIO: social security agreements", "List of agreements, including India", "https://www.bsv.admin.ch/en/social-security-agreements"],
    ["Overview of agreements (PDF)", "India: agreement in force since 29.01.2011", "https://www.bsv.admin.ch/dam/en/sd-web/OxwRjwKRe289/kurzuebersicht-abkommen.pdf"],
    ["ZAS: refund of contributions", "Conditions for an AHV refund", "https://www.zas.admin.ch/en/reimbursement-of-contributions"],
    ["ZAS: refund application form", "Claim form for the AHV refund", "https://www.zas.admin.ch/dam/en/sd-web/EC6nxp15YJxF/104_602.101_en_2024.pdf"],
    ["ZAS: estimate a refund", "Request an advance calculation", "https://www.zas.admin.ch/en/predictive-calculation-of-a-refund-of-contributions"],
    ["ZAS: pension paid abroad", "When an AHV pension can be paid outside Switzerland", "https://www.zas.admin.ch/en/right-to-payment-of-an-oasi-pension-out-of-switzerland"],
    ["FSIO FAQ: 2nd pillar on departure", "Cash payment of vested benefits", "https://faq.bsv.admin.ch/en/node/469"],
    ["2nd pillar Central Office", "Find forgotten vested benefits", "https://sfbvg.ch/en/tasks/cash-payment-on-departure-abroad"],
  ]},
  { group: "Tools", items: [
    ["Estimate your AHV pension", "Official online pension estimate", "https://www.acor-avs.ch/requerant"],
    ["Order your individual account statement", "Check for contribution gaps", "https://www.ahv-iv.ch/en/Contacts/Information-Center-OASI-DI"],
  ]},
];

export default function PensionPage() {
  const { tr, href: trHref, locale } = useTr();
  const [activeTab, setActiveTab] = useState("pillar1");

  return (
    <div>
      <PageHeader width="4xl"
        title={tr("Swiss Pension System")}
        subtitle={tr("The three-pillar system explained — state pension (AHV), occupational pension (BVG), and private savings (Pillar 3). Your complete guide as an Indian in Switzerland.")}
        badge={tr("Retirement Guide")}
        gradient="from-amber-500 to-yellow-400"
        heroImage="/images/heroes/living-pension.webp"
        heroImageAlt={tr("Swiss pension guide for Indian expats")}
        heroImagePosition="center 40%"
        breadcrumbs={[
          { label: tr("Living in Switzerland"), href: trHref("/living") },
          { label: tr("Swiss Pension System") },
        ]}
      />
      {locale !== "en" && <p className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs italic" style={{ color: "var(--text-2)" }}>{tr("This guide is translated for convenience. The English version is authoritative for legal and official information.")}</p>}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        <p className="text-base" style={{ color: "var(--text)" }}>{tr("Switzerland has three pension pillars: the state AHV pension, your employer's pension fund (BVG) and voluntary pillar 3a savings. India and Switzerland have a social security agreement since 2011. If you leave for India permanently, you can usually take your pension fund and 3a savings in cash.")}</p>
        <KeyFacts checked="2026-12-05" facts={[
          { text: "Full AHV old-age pension: CHF 1,260 to 2,520 a month in 2026, CHF 1,280 to 2,560 from 2027.", source: "https://www.bsv.admin.ch/de/newnsb/BqB41FVYi5FB" },
          { text: "BVG pension fund membership is compulsory from a salary of CHF 22,680 (2026) / CHF 23,040 (2027).", source: "https://www.bsv.admin.ch/de/newnsb/BqB41FVYi5FB" },
          { text: "The India–Switzerland social security agreement has been in force since 29 January 2011.", source: "https://www.bsv.admin.ch/dam/en/sd-web/OxwRjwKRe289/kurzuebersicht-abkommen.pdf" },
          { text: "Indian nationals can, under conditions, get an AHV refund after leaving Switzerland permanently (at least 1 year of contributions).", source: "https://www.zas.admin.ch/en/reimbursement-of-contributions" },
          { text: "Moving to India permanently allows a cash payment of your 2nd-pillar vested benefits.", source: "https://faq.bsv.admin.ch/en/node/469" },
          { text: "Pillar 3a maximum with a pension fund: CHF 7,258 (2026), CHF 7,373 (2027).", source: "https://www.bsv.admin.ch/de/newnsb/BqB41FVYi5FB" },
        ]} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="glass rounded-2xl p-6 mb-8" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.3rem", color: "var(--text)", marginTop: 0, marginBottom: 10 }}>{tr("In short")}</h2>
          <ul style={{ paddingLeft: 18, margin: 0, fontSize: 13, color: "var(--text-2)", lineHeight: 1.7 }}>
            <li><strong style={{ color: "var(--text)" }}>{tr("AHV/IV/EO:")}</strong>{" "}{tr("10.6% of salary, half paid by you, half by your employer.")}</li>
            <li><strong style={{ color: "var(--text)" }}>{tr("AHV pension:")}</strong>{" "}{tr("CHF 1,260 to 2,520 a month in 2026; CHF 1,280 to 2,560 from 2027.")}</li>
            <li>{rich(tr("<b>BVG:</b> compulsory from CHF 22,680 salary (2026) / CHF 23,040 (2027)."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
            <li>{rich(tr("<b>Pillar 3a:</b> up to CHF 7,258 (2026) / CHF 7,373 (2027) with a pension fund."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
            <li>{rich(tr("<b>India:</b> a social security agreement has been in force since 2011. Indian nationals can, under conditions, get an AHV refund when they leave for good, and can take 2nd-pillar and 3a savings in cash."), { b: (chunk) => <strong style={{ color: "var(--text)" }}>{chunk}</strong> })}</li>
          </ul>
        </div>

        {/* Three-pillar overview strip */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 32 }} className="pillar-strip">
          {[
            { num: "1", title: "State Pension", sub: "AHV / OASI", note: "Pay-as-you-go. Mandatory for all.", color: ACCENT },
            { num: "2", title: "Occupational Pension", sub: "BVG / LPP", note: "Employer + employee funded.", color: "#80A8D0" },
            { num: "3", title: "Private Savings", sub: "Pillar 3a / 3b", note: "Voluntary. 3a contributions are tax-deductible.", color: "#70BC92" },
          ].map(({ num, title, sub, note, color }) => (
            <div key={num} style={{
              background: "var(--surface)", border: `1px solid ${color}33`,
              borderTop: `3px solid ${color}`, borderRadius: 16, padding: "18px 20px",
              textAlign: "center",
            }}>
              <div style={{ fontSize: "1.8rem", fontWeight: 800, color, fontFamily: "'Playfair Display', Georgia, serif", lineHeight: 1 }}>{num}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text)", marginTop: 6, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{tr(title)}</div>
              <div style={{ fontSize: 12, color, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{tr(sub)}</div>
              <div style={{ fontSize: 12, color: "var(--text-3)", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{tr(note)}</div>
            </div>
          ))}
        </div>

        {/* Tab navigation */}
        <div style={{
          display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 28,
          background: "var(--surface)", border: "1px solid var(--border)",
          borderRadius: 16, padding: "8px",
        }}>
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  flex: 1, minWidth: 140,
                  padding: "10px 20px", borderRadius: 10,
                  border: isActive ? `1px solid ${GOLD}0.28)` : "1px solid transparent",
                  background: isActive ? `${GOLD}0.12)` : "transparent",
                  cursor: "pointer", transition: "all 0.2s",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, color: isActive ? ACCENT : "var(--text-2)", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
                  {tr(tab.label)}
                </div>
                <div style={{ fontSize: 12, color: isActive ? ACCENT : "var(--text-3)", marginTop: 2, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", opacity: 0.8 }}>
                  {tr(tab.sublabel)}
                </div>
              </button>
            );
          })}
        </div>

        {/* Tab content */}
        {activeTab === "pillar1" && <Pillar1 />}
        {activeTab === "pillar2" && <Pillar2 />}
        {activeTab === "pillar3" && <Pillar3 />}

        {/* India & leaving / long-term residents */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginTop: 32 }}>
          <SectionCard>
            <h3 style={H3}>{tr("India–Switzerland social security agreement")}</h3>
            <KVList rows={[
              [tr("In force"), tr("Since 29 January 2011. It covers AHV/IV, accident and health insurance (FSIO overview).")],
              [tr("AHV refund"), tr("Indian nationals can, under conditions, get their AHV contributions refunded (ZAS). You need at least one year of contributions, and you and your family must have left Switzerland for good. The refund is at most 8.7% of insured income, is paid once you have settled abroad, and is taxed at source.")],
              [tr("Before you choose"), tr("A refund replaces your future AHV pension. Ask ZAS for a refund estimate and about your pension rights under the agreement first.")],
            ]} />
            <SrcLine>{rich(tr("<link>ZAS: refund of contributions</link> · <link2>FSIO: overview of agreements</link2>"), { link: (chunk) => <a href="https://www.zas.admin.ch/en/reimbursement-of-contributions" target="_blank" rel="noopener noreferrer" style={LNK}>{chunk}</a>, link2: (chunk) => <a href="https://www.bsv.admin.ch/dam/en/sd-web/OxwRjwKRe289/kurzuebersicht-abkommen.pdf" target="_blank" rel="noopener noreferrer" style={LNK}>{chunk}</a> })}</SrcLine>
          </SectionCard>
          <SectionCard>
            <h3 style={H3}>{tr("Already living here for years?")}</h3>
            <KVList rows={[
              [tr("Check gaps"), tr("Order your individual account statement to see whether any contribution years are missing.")],
              [tr("Pillar 3a back-payments"), tr("From the 2026 tax year, missed 3a years (from 2025 onward) can be made up for up to ten years back.")],
              [tr("Changing jobs"), tr("Your pension fund savings move to the new employer's fund. Between jobs, they go to a vested benefits account.")],
              [tr("Planning to retire in India"), tr("Ask ZAS whether a pension paid abroad or a refund suits you, and ask your pension fund about a cash payment on departure.")],
            ]} />
          </SectionCard>
        </div>

        {/* Disclaimer */}
        <div style={{
          marginTop: 48, padding: "20px 24px", borderRadius: 14,
          background: "var(--surface-2)", border: "1px solid var(--border)",
          display: "flex", gap: 12, alignItems: "flex-start",
        }}>
          <Shield size={16} style={{ color: "var(--text-3)", flexShrink: 0, marginTop: 2 }} />
          <p style={{ fontSize: 12, color: "var(--text-3)", lineHeight: 1.7, margin: 0, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
            <strong style={{ color: "var(--text-2)" }}>{tr("Disclaimer:")}</strong>{" "}{tr("This information is for general guidance only and is not professional financial or legal advice. Swiss pension rules and thresholds are updated annually — always verify current figures with official sources (AHV-IV, your Pensionskasse, or a qualified Swiss financial advisor). Figures shown are for 2026 and 2027. For tax questions on Indian income, see our Taxes guide.")}</p>
        </div>
      </div>

      {/* Seek Advice */}
      <div style={{ marginTop: 56, padding: "36px 40px", borderRadius: 24, border: "1px solid rgba(201,169,110,0.18)", background: "rgba(201,169,110,0.03)" }}>
        <div style={{ marginBottom: 24 }}>
          <span className="tag" style={{ marginBottom: 10, display: "inline-flex" }}>{tr("Community Help")}</span>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.4rem", fontWeight: 700, color: "var(--text)", margin: 0 }}>{tr("Have a Pension Question?")}</h2>
          <p style={{ fontSize: 13, color: "var(--text-2)", marginTop: 6, marginBottom: 0, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{tr("Ask the Indiaspora community — get guidance from Indians who've navigated Swiss pension planning before you.")}</p>
        </div>
        <SeekAdviceForm defaultTopic="Pension / Retirement" compact />
      </div>

      <FaqSection faqs={PAGE_FAQS.map(f => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map(l => ({ ...l, label: tr(l.label), href: trHref(l.href) })) }))} />

      <RelatedGuides paths={["/living/taxes", "/living/banking", "/living/sending-money-to-india", "/living/nri-india-matters", "/living/swiss-citizenship"]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-10 text-sm">
        <section>
          <h2 className="text-xl font-bold mb-4" style={{ color: "var(--text)" }}>{tr("Useful resources")}</h2>
          <div className="space-y-6">
            {RESOURCES.map((g) => (
              <div key={g.group}>
                <h3 className="font-bold mb-2" style={{ color: "var(--text)" }}>{tr(g.group)}</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {g.items.map(([n, d, u]) => (
                    <a key={u} href={u} target="_blank" rel="noopener noreferrer" className="glass rounded-xl p-4 block">
                      <div className="text-sm font-semibold" style={{ color: "var(--text)" }}>{n} ↗</div>
                      <div className="text-xs mt-1" style={{ color: "var(--text-2)" }}>{tr(d)}</div>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>


        <section>
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>{tr("Related guides")}</h2>
          <div className="flex flex-wrap gap-2">
            {[["Taxes", "/living/taxes"], ["Banking", "/living/banking"], ["Permits", "/living/permits"], ["Insurance", "/living/insurance"]].map(([l, h]) => (
              <a key={h} href={h} className="glass rounded-lg px-3 py-1.5 text-xs font-semibold" style={{ color: "var(--in)" }}>{tr(l)}</a>
            ))}
          </div>
        </section>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .pillar-strip { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
