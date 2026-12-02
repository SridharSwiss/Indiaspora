import type { Metadata } from "next";
import { getTr } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
  title: tr("Privacy Policy — Indiaspora"),
  description: tr("How Indiaspora collects, uses, and protects your personal data — Swiss nDSG and EU GDPR compliant."),
  alternates: { canonical: "https://indiaspora.ch/privacy" },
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
        {tr("Last updated: 1 September 2026")}
      </p>

      <div style={{ padding: "14px 18px", borderRadius: 12, background: "rgba(201,169,110,0.07)", border: "1px solid rgba(201,169,110,0.22)", marginBottom: 36 }}>
        <p style={{ fontSize: 13, color: "var(--text-2)", margin: 0, lineHeight: 1.7, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
          {tr("Indiaspora operates from Zurich, Switzerland and complies with the Swiss Federal Act on Data Protection (nDSG) and, where applicable, the EU General Data Protection Regulation (GDPR). We do not sell personal data to third parties.")}
        </p>
      </div>

      <Section title={tr("1. Who We Are")}>
        <p>{tr("Indiaspora Community Hub (“Indiaspora”, “we”, “us”) operates")} <strong>indiaspora.ch</strong>{tr(", a community platform for Indians living in or relocating to Switzerland. Contact:")} <a href="mailto:hello@indiaspora.ch" style={{ color: GOLD }}>hello@indiaspora.ch</a></p>
      </Section>

      <Section title={tr("2. Data We Collect")}>
        <p style={{ marginBottom: 10 }}>{tr("We collect personal data only when you voluntarily provide it:")}</p>
        <ul style={{ paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 5 }}><strong>{tr("Seek Advice form:")}</strong> {tr("name, email, phone (optional), city/canton, topic, and your query.")}</li>
          <li style={{ marginBottom: 5 }}><strong>{tr("Contact form:")}</strong> {tr("name, email, phone (optional), city, who you are writing as, topic, subject, your message, preferred contact method and time, the page you sent it from and your browser type (to prevent abuse). We store it and email it to the Indiaspora team so we can reply; we keep contact messages for up to 24 months unless a longer period is needed to resolve your request.")}</li>
          <li style={{ marginBottom: 5 }}><strong>{tr("Advertise With Us form:")}</strong> {tr("name, email, phone, company name, website, campaign details.")}</li>
          <li style={{ marginBottom: 5 }}><strong>{tr("Event submission:")}</strong> {tr("event details and your contact information.")}</li>
          <li style={{ marginBottom: 5 }}><strong>{tr("Newsletter sign-up:")}</strong> {tr("email address only.")}</li>
          <li><strong>{tr("Usage data:")}</strong> {tr("anonymised analytics (page views, referral source). We do not use invasive tracking or advertising cookies.")}</li>
        </ul>
      </Section>

      <Section title={tr("3. How We Use Your Data")}>
        <ul style={{ paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 5 }}>{tr("To respond to your advice enquiry or advertising request.")}</li>
          <li style={{ marginBottom: 5 }}>{tr("To send the newsletter (if subscribed — unsubscribe any time).")}</li>
          <li style={{ marginBottom: 5 }}>{tr("To review and publish community event submissions.")}</li>
          <li>{tr("To improve the platform using anonymised analytics.")}</li>
        </ul>
        <p style={{ marginTop: 10 }}>{tr("We do")} <strong>{tr("not")}</strong> {tr("sell, rent, or share your personal data with third parties for marketing purposes. We do not use it for automated profiling or decision-making.")}</p>
      </Section>

      <Section title={tr("4. Legal Basis for Processing")}>
        <ul style={{ paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 5 }}><strong>{tr("Your consent")}</strong> {tr("— provided via the checkbox on our forms. You may withdraw consent at any time.")}</li>
          <li style={{ marginBottom: 5 }}><strong>{tr("Legitimate interest")}</strong> {tr("— to operate the community platform and respond to enquiries.")}</li>
          <li><strong>{tr("Contractual necessity")}</strong> {tr("— for advertising engagements.")}</li>
        </ul>
      </Section>

      <Section title={tr("5. Data Storage & Security")}>
        <p>{tr("Data is stored with Supabase (EU-hosted infrastructure). We apply industry-standard security measures including encryption at rest and in transit. Access to personal data is restricted to authorised administrators only.")}</p>
      </Section>

      <Section title={tr("6. Data Retention")}>
        <p>{tr("Advice and advertising enquiries are retained for up to 2 years or until you request deletion, whichever comes first. Newsletter data is retained until you unsubscribe. Event submissions are retained while they remain relevant to the platform.")}</p>
      </Section>

      <Section title={tr("7. Your Rights")}>
        <p style={{ marginBottom: 10 }}>{tr("Under Swiss nDSG and EU GDPR, you have the right to:")}</p>
        <ul style={{ paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 5 }}><strong>{tr("Access")}</strong> {tr("the personal data we hold about you.")}</li>
          <li style={{ marginBottom: 5 }}><strong>{tr("Rectify")}</strong> {tr("inaccurate or incomplete data.")}</li>
          <li style={{ marginBottom: 5 }}><strong>{tr("Erasure")}</strong> {tr("(“right to be forgotten”) — request deletion of your data.")}</li>
          <li style={{ marginBottom: 5 }}><strong>{tr("Data portability")}</strong> {tr("— receive your data in a machine-readable format.")}</li>
          <li style={{ marginBottom: 5 }}><strong>{tr("Object")}</strong> {tr("to processing based on legitimate interest.")}</li>
          <li><strong>{tr("Withdraw consent")}</strong> {tr("at any time without affecting prior lawful processing.")}</li>
        </ul>
        <p style={{ marginTop: 10 }}>{tr("To exercise any right, email")} <a href="mailto:hello@indiaspora.ch" style={{ color: GOLD }}>hello@indiaspora.ch</a>{tr(". We respond within 30 days.")}</p>
      </Section>

      <Section title={tr("8. Cookies")} id="cookies">
        <p>{tr("We use only strictly necessary cookies required for the site to function (session management). We do not use advertising or third-party tracking cookies. You may disable cookies in your browser, though this may affect site functionality.")}</p>
      </Section>

      <Section title={tr("9. Third-Party Services")}>
        <ul style={{ paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 5 }}><strong>Supabase</strong> {tr("— database (EU-hosted).")} <a href="https://supabase.com/privacy" style={{ color: GOLD }}>{tr("Privacy policy")}</a></li>
          <li style={{ marginBottom: 5 }}><strong>Vercel</strong> {tr("— website hosting (edge network, EU/US).")} <a href="https://vercel.com/legal/privacy-policy" style={{ color: GOLD }}>{tr("Privacy policy")}</a></li>
          <li><strong>Google Fonts</strong> {tr("— typeface delivery (may log IP).")} <a href="https://policies.google.com/privacy" style={{ color: GOLD }}>{tr("Privacy policy")}</a></li>
        </ul>
      </Section>

      <Section title={tr("10. Indiaspora Android App")} id="app">
        <p>{tr("The Indiaspora app for Android uses the same account and data as this website. In addition, the app processes:")}</p>
        <ul style={{ paddingLeft: 20, margin: "8px 0" }}>
          <li style={{ marginBottom: 5 }}><strong>{tr("Push notification token")}</strong> {tr("(Google Firebase Cloud Messaging): a device identifier used only to send the notifications you choose (for example new events in your city). We do not link it to your name. You can turn notifications off in the app or in Android settings.")}</li>
          <li style={{ marginBottom: 5 }}><strong>{tr("Notification preferences")}</strong> {tr("(cities and event categories): stored on your device and used to subscribe to matching notification topics.")}</li>
          <li style={{ marginBottom: 5 }}><strong>{tr("App analytics")}</strong> {tr("(Google Analytics for Firebase): which screens are used and actions such as viewing or sharing an event, with an app-instance ID and approximate country. Collected only after you agree in the app; you can withdraw at any time in the Me tab.")}</li>
          <li style={{ marginBottom: 5 }}><strong>{tr("Crash reports")}</strong> {tr("(Firebase Crashlytics): device model, Android version, app version and the technical details of a crash, so we can fix bugs. No content you entered is included.")}</li>
          <li style={{ marginBottom: 5 }}><strong>{tr("Saved events")}</strong>{tr(": stored only on your device.")}</li>
        </ul>
        <p>{tr("Firebase is provided by Google; data may be processed in the EU and the US under the EU-US / Swiss-US Data Privacy Framework and standard contractual clauses. Analytics data is kept for 14 months, crash reports for 90 days. We do not sell your data or use it for advertising.")}</p>
        <p style={{ marginTop: 8 }}><strong>{tr("Delete your account:")}</strong> {tr("in the app (Me tab → Delete my account) or on the web at")} <a href={tr.href("/account/delete")} style={{ color: GOLD }}>indiaspora.ch/account/delete</a>{tr(". This removes your login, member profile and newsletter subscription immediately.")}</p>
      </Section>

      <Section title={tr("11. Contact & Complaints")}>
        <p>{tr("Privacy questions or to exercise your rights:")} <a href="mailto:hello@indiaspora.ch" style={{ color: GOLD }}>hello@indiaspora.ch</a></p>
        <p style={{ marginTop: 8 }}>{tr("If you believe your rights have not been respected, you may lodge a complaint with the Swiss Federal Data Protection and Information Commissioner (FDPIC) at")} <strong>edoeb.admin.ch</strong>.</p>
      </Section>
    </main>
  );
}
