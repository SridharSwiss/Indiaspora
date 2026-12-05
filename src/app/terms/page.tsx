import type { Metadata } from "next";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
  title: tr("Terms of Use — Indiaspora"),
  description: tr("Indiaspora terms of use: the rules for using the site, our disclaimer on guides and listings, and the policy for community advice and submitted content."),
  alternates: await seoAlternates("/terms"),
  };
}

const GOLD = "#CEB07A";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text)", marginBottom: 10, marginTop: 0, fontFamily: "'Playfair Display', Georgia, serif" }}>
        {title}
      </h2>
      <div style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.8, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
        {children}
      </div>
    </section>
  );
}

export default async function TermsPage() {
  const tr = await getTr();
  return (
    <main className="max-w-3xl mx-auto px-4 py-24">
      <h1 style={{ fontSize: "2rem", fontWeight: 700, color: "var(--text)", marginBottom: 6, fontFamily: "'Playfair Display', Georgia, serif" }}>
        {tr("Terms of Use")}
      </h1>
      <p style={{ fontSize: 13, color: "var(--text-3)", marginBottom: 36, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
        {tr("Last updated: 1 September 2026")}
      </p>

      <Section title={tr("1. Acceptance")}>
        <p>{tr("By accessing indiaspora.ch you agree to these terms. If you do not agree, please do not use the site.")}</p>
      </Section>

      <Section title={tr("2. Community Advice Disclaimer")}>
        <p>{rich(tr("The “Seek Advice” feature provides <b>community peer guidance only</b> — not professional legal, financial, medical, immigration, or tax advice. Always consult a licensed professional for important decisions. Indiaspora accepts no liability for actions taken based on community responses."), { b: (chunk) => <strong>{chunk}</strong> })}</p>
      </Section>

      <Section title={tr("3. Content Accuracy")}>
        <p>{tr("Indiaspora provides community information in good faith. We do not guarantee the accuracy, completeness, or timeliness of listings, guides, or third-party content. Always verify critical information directly with the relevant organisation or official source.")}</p>
      </Section>

      <Section title={tr("4. Acceptable Use")}>
        <p style={{ marginBottom: 10 }}>{tr("You agree not to:")}</p>
        <ul style={{ paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 5 }}>{tr("Submit false, misleading, or defamatory content.")}</li>
          <li style={{ marginBottom: 5 }}>{tr("Use the platform to spam, harass, or harm others.")}</li>
          <li style={{ marginBottom: 5 }}>{tr("Attempt to access restricted areas or systems.")}</li>
          <li>{tr("Reproduce or redistribute content without written permission.")}</li>
        </ul>
      </Section>

      <Section title={tr("5. Intellectual Property")}>
        <p>{tr("All original content on this site is © 2026 Indiaspora Community Hub. Community-contributed content (event listings) remains the contributor's property; by submitting it, you grant us a non-exclusive licence to publish it. You may share links but may not reproduce content without written permission.")}</p>
      </Section>

      <Section title={tr("5B. Membership Fees & Changes")}>
        <p>
          {tr("Membership tiers, prices, billing periods and benefits are set by Indiaspora and may be changed at any time. Indiaspora expressly reserves the right to add, change, suspend or withdraw any tier, fee or benefit. Changes to a paid fee apply from the next renewal period (or immediately for new sign-ups) and will be published on the site; continuing to use a paid tier after a change takes effect means you accept the new fee. A fee already paid for a current period is not changed retroactively. Fees are stated in Swiss francs (CHF) and are processed by a third-party payment provider whose own terms apply.")}
        </p>
      </Section>

      <Section title={tr("5A. Images, Logos & Takedown Requests")}>
        <p>
          {rich(tr("Photographs on indiaspora.ch come from royalty-free libraries (mainly Pixabay, under the Pixabay Content License) or are original to Indiaspora. Credits are listed on our <link>Image credits</link> page. Pixabay does not guarantee that model or property releases exist for every photo, and Indiaspora gives no warranty about third-party rights in any image."), { link: (chunk) => <a href={tr.href("/credits")} style={{ color: GOLD, textDecoration: "underline" }}>{chunk}</a> })}
        </p>
        <p style={{ marginTop: 10 }}>
          {tr("Photos are illustrative only. They do not show, and are not meant to suggest, an endorsement by or a connection with any person, brand, organisation or event they may depict. Organisation, business and event names and logos belong to their respective owners and are shown only to identify them; their use does not imply affiliation or endorsement.")}
        </p>
        <p style={{ marginTop: 10 }}>
          {rich(tr("If you are pictured in, or own rights in, an image or logo on this site and want it removed or corrected, submit a <link>takedown request through Seek Advice</link> (topic “Takedown request (image or logo)”) with the page address and a short description. Requests are stored in our database and reviewed by the team, and we will remove or replace the content promptly. Indiaspora is a community platform and does not accept liability for payment, fees or damages arising from the use of images or logos supplied by third parties; our remedy is removal."), { link: (chunk) => <a href={tr.href("/advice?topic=takedown#ask")} style={{ color: GOLD, textDecoration: "underline" }}>{chunk}</a> })}
        </p>
      </Section>

      <Section title={tr("6. Advertising")}>
        <p>{rich(tr("Sponsored or promoted content will be clearly labelled. Indiaspora is not responsible for advertisers' products, services, or claims. Advertising enquiries: <link>Advertise With Us</link>."), { link: (chunk) => <a href={tr.href("/advertise")} style={{ color: GOLD }}>{chunk}</a> })}</p>
      </Section>

      <Section title={tr("7. External Links")}>
        <p>{tr("We link to third-party websites as a convenience. Indiaspora has no control over their content and accepts no liability for them. Linking does not constitute endorsement.")}</p>
      </Section>

      <Section title={tr("8. Limitation of Liability")}>
        <p>{tr("To the fullest extent permitted by Swiss law, Indiaspora is not liable for any direct or indirect damages arising from your use of this site, including reliance on community advice or third-party listings.")}</p>
      </Section>

      <Section title={tr("9. Changes to These Terms")}>
        <p>{tr("We may update these terms at any time. Continued use of the platform after changes are published constitutes acceptance. The “last updated” date at the top reflects the most recent revision.")}</p>
      </Section>

      <Section title={tr("10. Governing Law")}>
        <p>{tr("These terms are governed by Swiss law. Any disputes shall be subject to the exclusive jurisdiction of the courts of the Canton of Zurich, Switzerland.")}</p>
      </Section>

      <Section title={tr("11. Contact")}>
        <p>{rich(tr("Questions about these terms: ask us through <link>Seek Advice</link>."), { link: (chunk) => <a href={tr.href("/advice#ask")} style={{ color: GOLD, textDecoration: "underline" }}>{chunk}</a> })}</p>
      </Section>
    </main>
  );
}
