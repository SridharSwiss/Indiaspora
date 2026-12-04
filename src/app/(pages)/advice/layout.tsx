import type { Metadata } from "next";
import { getTr, seoAlternates } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
  title: tr("Seek Advice from the Community"),
  description: tr("Ask a question about permits, tax, housing, healthcare or schools in Switzerland and get guidance from the Indian community."),
  alternates: await seoAlternates("/advice"),
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
