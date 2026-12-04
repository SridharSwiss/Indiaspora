import type { Metadata } from "next";
import { getTr, seoAlternates } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("India–Switzerland News and Indian Diaspora Updates"),
    description: tr("News for Indians in Switzerland: India–Switzerland relations, trade (TEPA), visas and permits, and Indian diaspora stories from Switzerland and Europe."),
    alternates: await seoAlternates("/news"),
  };
}

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
