import type { Metadata } from "next";
import DeleteAccount from "./DeleteAccount";
import { getTr } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Delete your account"),
    description: tr("Delete your Indiaspora account and personal data, on the website or in the Android app."),
  };
}

export default async function DeleteAccountPage() {
  const tr = await getTr();
  return (
    <section style={{ maxWidth: 680, margin: "0 auto", padding: "120px 16px 80px" }}>
      <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "2.2rem", color: "var(--text)", marginBottom: 16 }}>{tr("Delete your account")}</h1>
      <p style={{ color: "var(--text-2)", lineHeight: 1.7, marginBottom: 12 }}>
        {tr("You can delete your Indiaspora account at any time, here or in the Indiaspora Android app (Me tab → Delete my account).")}
      </p>
      <p style={{ color: "var(--text-2)", lineHeight: 1.7, marginBottom: 8 }}>{tr("Deleting your account removes, immediately and permanently:")}</p>
      <ul style={{ color: "var(--text-2)", lineHeight: 1.8, paddingLeft: 20, marginBottom: 12 }}>
        <li>{tr("your login and member profile")}</li>
        <li>{tr("your newsletter subscription")}</li>
        <li>{tr("your login history and any listings you created")}</li>
      </ul>
      <p style={{ color: "var(--text-2)", lineHeight: 1.7, marginBottom: 24 }}>
        {rich(tr("Website usage statistics are kept without any link to you. Messages you sent through our forms (advice, contact, event submissions) are kept for up to 2 years as described in our <link>privacy policy</link>; ask us via the <link2>contact form</link2> to remove them sooner."), { link: (chunk) => <a href={tr.href("/privacy")} style={{ color: "var(--in)" }}>{chunk}</a>, link2: (chunk) => <a href={tr.href("/contact")} style={{ color: "var(--in)" }}>{chunk}</a> })}
      </p>
      <DeleteAccount />
    </section>
  );
}
