import type { Metadata } from "next";
import { getTr } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
  title: tr("Join free"),
  description: tr("Create a free Indiaspora account to save listings, post community events and get the weekly events email for Indians in Switzerland."),
  alternates: { canonical: "https://indiaspora.ch/join" },
  robots: { index: false, follow: true },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
