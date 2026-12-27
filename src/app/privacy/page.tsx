import type { Metadata } from "next";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import CookieChoice from "@/components/CookieChoice";
import { rich } from "@/lib/i18n/rich";
export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
  title: tr("Privacy Policy — Indiaspora"),
  description: tr("How Indiaspora collects, uses, and protects your personal data — Swiss nDSG and EU GDPR compliant."),
  alternates: await seoAlternates("/privacy"),
  };
}

const GOLD = "#CEB07A";

function Section({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="mb-8">
      <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text)", marginBottom: 10, marginTop: 0, fontFamily: "'Playfair Display', Georgia, serif" }}>
        {title}
      </h2>
      <div style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.8, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
        {children}
      </div>
    </section>
  );
}

export default async function PrivacyPage() {
  const tr = await getTr();
  return (
    <main className="max-w-3xl mx-auto px-4 py-24">
      <h1 style={{ fontSize: "2rem", fontWeight: 700, color: "var(--text)", marginBottom: 6, fontFamily: "'Playfair Display', Georgia, serif" }}>
        {tr("Privacy Policy")}
      </h1>
      <p style={{ fontSize: 13, color: "var(--text-3)", marginBottom: 32, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
        {tr("Last updated: 27 December 2026")}
      </p>

      <div style={{ padding: "14px 18px", borderRadius: 12, background: "rgba(201,169,110,0.07)", border: "1px solid rgba(201,169,110,0.22)", marginBottom: 36 }}>
        <p style={{ fontSize: 13, color: "var(--text-2)", margin: 0, lineHeight: 1.7, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
          {tr("Indiaspora operates from Zurich, Switzerland and complies with the Swiss Federal Act on Data Protection (nDSG) and, where applicable, the EU General Data Protection Regulation (GDPR). We do not sell personal data to third parties.")}
        </p>
      </div>

      <Section title={tr("1. Who We Are")}>
        <p>{rich(tr("Indiaspora Community Hub (“Indiaspora”, “we”, “us”) operates <b>indiaspora.ch</b>, a community platform for Indians living in or relocating to Switzerland. Contact: <link/>"), { b: (c) => <strong>{c}</strong>, link: () => <a href="mailto:hello@indiaspora.ch" style={{ color: GOLD }}>hello@indiaspora.ch</a> })}</p>
      </Section>

      <Section title={tr("2. Data We Collect")}>
        <p style={{ marginBottom: 10 }}>{tr("We collect personal data only when you voluntarily provide it:")}</p>
        <ul style={{ paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Seek Advice form:</b> name, email, phone (optional), city/canton, topic, and your query."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Contact form:</b> name, email, phone (optional), city, who you are writing as, topic, subject, your message, preferred contact method and time, the page you sent it from and your browser type (to prevent abuse). We store it and email it to the Indiaspora team so we can reply; we keep contact messages for up to 24 months unless a longer period is needed to resolve your request."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Advertise With Us form:</b> name, email, phone, company name, website, campaign details."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Event submission:</b> event details and your contact information."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Newsletter sign-up:</b> email address only."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>AI assistant:</b> your name, email, language, your questions, the answers and the page you asked from. See “AI assistant” below."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          <li>{rich(tr("<b>Visit measurement, only if you choose “Accept all”:</b> pages visited, time spent, referring page, country, device and browser type, with a random ID stored on your device. If you are signed in, these visits are linked to your account, name and email. We do not use advertising cookies."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
        </ul>
      </Section>

      <Section title={tr("3. How We Use Your Data")}>
        <ul style={{ paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 5 }}>{tr("To respond to your advice enquiry or advertising request.")}</li>
          <li style={{ marginBottom: 5 }}>{tr("To send the newsletter (if subscribed — unsubscribe any time).")}</li>
          <li style={{ marginBottom: 5 }}>{tr("To review and publish community event submissions.")}</li>
          <li>{tr("To see how the site is used and to improve it.")}</li>
        </ul>
        <p style={{ marginTop: 10 }}>{rich(tr("We do <b>not</b> sell, rent, or share your personal data with third parties for marketing purposes. We do not use it for automated profiling or decision-making."), { b: (chunk) => <strong>{chunk}</strong> })}</p>
      </Section>

      <Section title={tr("4. Legal Basis for Processing")}>
        <ul style={{ paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Your consent</b> — provided via the checkbox on our forms. You may withdraw consent at any time."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Legitimate interest</b> — to operate the community platform and respond to enquiries."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          <li>{rich(tr("<b>Contractual necessity</b> — for advertising engagements."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
        </ul>
      </Section>

      <Section title={tr("5. Data Storage & Security")}>
        <p>{tr("Data is stored with Supabase (EU-hosted infrastructure). We apply industry-standard security measures including encryption at rest and in transit. Access to personal data is restricted to authorised administrators only.")}</p>
      </Section>

      <Section title={tr("6. Data Retention")}>
        <p>{tr("Advice and advertising enquiries are retained for up to 2 years or until you request deletion, whichever comes first. Newsletter data is retained until you unsubscribe. Event submissions are retained while they remain relevant to the platform.")}</p>
        <p style={{ marginTop: 10 }}>{tr("Visit measurement data is deleted after 24 months. Anonymous daily totals (page views, clicks and impressions) contain no personal data and are kept without a time limit.")}</p>
      </Section>

      <Section title={tr("7. Your Rights")}>
        <p style={{ marginBottom: 10 }}>{tr("Under Swiss nDSG and EU GDPR, you have the right to:")}</p>
        <ul style={{ paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Access</b> the personal data we hold about you."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Rectify</b> inaccurate or incomplete data."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Erasure</b> (“right to be forgotten”) — request deletion of your data."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Data portability</b> — receive your data in a machine-readable format."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Object</b> to processing based on legitimate interest."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          <li>{rich(tr("<b>Withdraw consent</b> at any time without affecting prior lawful processing."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
        </ul>
        <p style={{ marginTop: 10 }}>{rich(tr("To exercise any right, email <link/>. We respond within 30 days."), { link: () => <a href="mailto:hello@indiaspora.ch" style={{ color: GOLD }}>hello@indiaspora.ch</a> })}</p>
      </Section>

      <Section title={tr("8. Cookies")} id="cookies">
        <p>{tr("We use strictly necessary cookies for signing in, your language and an open chat. Only if you choose “Accept all” do we also store a random ID in your browser to measure visits. You can refuse this without any disadvantage. We do not use advertising or third-party tracking cookies.")}</p>
        <CookieChoice />
      </Section>

      <Section title={tr("9. Third-Party Services")}>
        <ul style={{ paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Supabase</b> — database (EU-hosted). <link>Privacy policy</link>"), { b: (c) => <strong>{c}</strong>, link: (chunk) => <a href="https://supabase.com/privacy" style={{ color: GOLD }}>{chunk}</a> })}</li>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Hostinger</b> — website hosting (EU). <link>Privacy policy</link>"), { b: (c) => <strong>{c}</strong>, link: (chunk) => <a href="https://www.hostinger.com/legal/privacy-policy" style={{ color: GOLD }}>{chunk}</a> })}</li>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Resend</b> — sending emails and newsletters (USA). <link>Privacy policy</link>"), { b: (c) => <strong>{c}</strong>, link: (chunk) => <a href="https://resend.com/legal/privacy-policy" style={{ color: GOLD }}>{chunk}</a> })}</li>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>NVIDIA</b> — AI answers in the chat and in the Kundali reading (USA). See “AI assistant” below. <link>Privacy policy</link>"), { b: (c) => <strong>{c}</strong>, link: (chunk) => <a href="https://www.nvidia.com/en-us/about-nvidia/privacy-policy/" style={{ color: GOLD }}>{chunk}</a> })}</li>
          <li>{rich(tr("<b>Google Fonts</b> — typeface delivery (may log IP). <link>Privacy policy</link>"), { b: (c) => <strong>{c}</strong>, link: (chunk) => <a href="https://policies.google.com/privacy" style={{ color: GOLD }}>{chunk}</a> })}</li>
        </ul>
      </Section>

      <Section title={tr("Advertising and campaign measurement")} id="advertising">
        <p>{tr("Some pages and newsletters contain advertising. It is always marked “Advertisement” with the name of the sponsor. Sponsors do not receive any data about individual visitors, members or subscribers.")}</p>
        <p style={{ marginTop: 10 }}>{tr("To show a sponsor how a campaign performed, we count how often an advertisement was seen, how often its link was clicked and how often a newsletter was opened. We keep only daily totals per page, placement, language and mailing. For these counts we use no cookies and store no IP address, device, name or email address, so they cannot be traced back to you.")}</p>
        <p style={{ marginTop: 10 }}>{tr("Links in advertisements first go to indiaspora.ch/go/… and then to the sponsor’s website. The link tells the sponsor that the visit came from Indiaspora and from which campaign and placement, not who you are. On the sponsor’s website its own privacy policy applies. We send newsletters with advertising only to people who agreed to receive our newsletter; every newsletter has an unsubscribe link.")}</p>
      </Section>

      <Section title={tr("AI assistant (AlpSetu)")} id="assistant">
        <p>{tr("AlpSetu answers questions about the content of this website. You start a chat by giving your name and email and agreeing to this processing. We use the chat to answer you, to see which information people look for, to improve the site and to prevent abuse. We do not add you to the newsletter.")}</p>
        <p style={{ marginTop: 10 }}>{tr("Your questions and the matching passages from this website are sent to NVIDIA Corporation (USA), which hosts the AI models that write the answers. Your name and email are not sent. Please do not enter sensitive details such as health information, passport or permit numbers.")}</p>
        <p style={{ marginTop: 10 }}>{tr("Voice input is optional. Your browser turns your speech into text. Many browsers, such as Chrome, Edge or Safari, may send the recording to their own provider for this, also outside Switzerland; the provider’s privacy policy applies. Indiaspora receives only the text, never the recording. You can withdraw microphone access in your browser settings at any time.")}</p>
        <p style={{ marginTop: 10 }}>{tr("Chats are stored in our database and deleted 12 months after your last message, or earlier if you ask us. A strictly necessary cookie keeps your chat open on your device for 7 days; “End chat” removes it. Answers are written by a computer and can be wrong; no decisions about you are made with them.")}</p>
      </Section>

      <Section title={tr("10. Indiaspora Android App")} id="app">
        <p>{tr("The Indiaspora app for Android uses the same account and data as this website. In addition, the app processes:")}</p>
        <ul style={{ paddingLeft: 20, margin: "8px 0" }}>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Push notification token</b> (Google Firebase Cloud Messaging): a device identifier used only to send the notifications you choose (for example new events in your city). We do not link it to your name. You can turn notifications off in the app or in Android settings."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Notification preferences</b> (cities and event categories): stored on your device and used to subscribe to matching notification topics."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>App analytics</b> (Google Analytics for Firebase): which screens are used and actions such as viewing or sharing an event, with an app-instance ID and approximate country. Collected only after you agree in the app; you can withdraw at any time in the Me tab."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Crash reports</b> (Firebase Crashlytics): device model, Android version, app version and the technical details of a crash, so we can fix bugs. No content you entered is included."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
          <li style={{ marginBottom: 5 }}>{rich(tr("<b>Saved events</b>: stored only on your device."), { b: (chunk) => <strong>{chunk}</strong> })}</li>
        </ul>
        <p>{tr("Firebase is provided by Google; data may be processed in the EU and the US under the EU-US / Swiss-US Data Privacy Framework and standard contractual clauses. Analytics data is kept for 14 months, crash reports for 90 days. We do not sell your data or use it for advertising.")}</p>
        <p style={{ marginTop: 8 }}>{rich(tr("<b>Delete your account:</b> in the app (Me tab → Delete my account) or on the web at <link/>. This removes your login, member profile and newsletter subscription immediately."), { b: (chunk) => <strong>{chunk}</strong>, link: () => <a href={tr.href("/account/delete")} style={{ color: GOLD }}>indiaspora.ch/account/delete</a> })}</p>
      </Section>

      <Section title={tr("11. Contact & Complaints")}>
        <p>{tr("Privacy questions or to exercise your rights:")} <a href="mailto:hello@indiaspora.ch" style={{ color: GOLD }}>hello@indiaspora.ch</a></p>
        <p style={{ marginTop: 8 }}>{rich(tr("If you believe your rights have not been respected, you may lodge a complaint with the Swiss Federal Data Protection and Information Commissioner (FDPIC) at <b>edoeb.admin.ch</b>."), { b: (c) => <strong>{c}</strong> })}</p>
      </Section>
    </main>
  );
}
