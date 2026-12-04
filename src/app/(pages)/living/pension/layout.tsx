import type { Metadata } from "next";
import { getTr, seoAlternates } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("Swiss Pension System Explained: AHV, Pension Fund and Pillar 3a (2027)"),
    description: tr("The three Swiss pension pillars for Indians in Switzerland: AHV contributions, BVG pension fund thresholds, pillar 3a limits for 2026 and 2027, and refunds or withdrawals when leaving."),
    alternates: await seoAlternates("/living/pension"),
  };
}

export default function PensionLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
