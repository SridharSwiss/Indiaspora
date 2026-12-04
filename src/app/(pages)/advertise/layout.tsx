import type { Metadata } from "next";
import { getTr, seoAlternates } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Advertise With Us"),
    description: tr("Put your business in front of Indians living in Switzerland, next to the guides, events and directories they use."),
    alternates: await seoAlternates("/advertise"),
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
