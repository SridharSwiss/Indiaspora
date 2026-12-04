import type { Metadata } from "next";
import GatedPreview from "@/components/ui/GatedPreview";
import { SEO_SUMMARIES } from "@/lib/seoSummaries";
import { getTr, seoAlternates } from "@/lib/i18n/server";

// Signed-out requests for members-only pages are rewritten here by the middleware (URL unchanged),
// so the full page is never rendered or sent. Search engines index this open summary.
type Props = { searchParams: Promise<{ path?: string }> };

const clean = (p?: string) => (p && /^\/[a-z0-9\-/]+$/.test(p) ? p : "/");

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const path = clean((await searchParams).path);
  const s = SEO_SUMMARIES[path];
  const tr = await getTr();
  return {
    title: s ? { absolute: s.title.includes("Indiaspora") ? tr(s.title) : `${tr(s.title)} | Indiaspora` } : tr("Members-only guide"),
    description: s ? tr(s.description) : undefined,
    alternates: await seoAlternates(`${path}`),
    robots: s ? undefined : { index: false },
  };
}

export default async function GatedPreviewPage({ searchParams }: Props) {
  return <GatedPreview path={clean((await searchParams).path)} />;
}
