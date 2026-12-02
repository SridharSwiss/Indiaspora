import type { Metadata } from "next";
import { getTr } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
  title: tr("Sign in"),
  description: tr("Sign in to your Indiaspora account with email, a magic link or Google."),
  alternates: { canonical: "https://indiaspora.ch/login" },
  robots: { index: false, follow: true },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
