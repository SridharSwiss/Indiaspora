import type { Metadata } from "next";
import { getTr, seoAlternates } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Swiss Pensions for Indians: AHV, BVG & Pillar 3a"),
    description: tr("The three Swiss pension pillars for Indians: AHV contributions, BVG pension fund, pillar 3a limits for 2026 and 2027, and refunds when leaving Switzerland."),
    alternates: await seoAlternates("/living/pension"),
  };
}

export default function PensionLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
