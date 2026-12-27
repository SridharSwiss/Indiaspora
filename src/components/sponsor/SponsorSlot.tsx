import { runningIn } from "@/lib/sponsors";
import { getTr } from "@/lib/i18n/server";
import type { Placement } from "@/lib/sponsorShared";
import SponsorCard from "./SponsorCard";

/** Shows the running sponsor campaign for this place, or nothing. */
export default async function SponsorSlot({ placement, className = "" }: { placement: Placement; className?: string }) {
  const c = await runningIn(placement);
  if (!c) return null;
  const { locale } = await getTr();
  const own = c.texts[locale]?.headline ? locale : "en";
  const t = c.texts[own];
  if (!t?.headline) return null;
  return <SponsorCard className={className} placement={placement} slug={c.slug} sponsor={c.sponsor} image={c.image_url} text={t} lang={own} />;
}
