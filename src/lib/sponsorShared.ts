// Shared by the site, the newsletter, the admin tab and the report.
export const PLACEMENTS = {
  home_banner: { label: "Homepage banner", medium: "banner", page: "/" },
  trips_guide: { label: "Trips to India guide", medium: "guide", page: "/travel/trips-to-india" },
  travel_hub: { label: "Travel hub", medium: "banner", page: "/travel" },
  newsletter: { label: "Newsletter", medium: "email", page: null },
  feature: { label: "Sponsored feature", medium: "feature", page: null },
  social: { label: "Social media post", medium: "social", page: null },
} as const;
export type Placement = keyof typeof PLACEMENTS;
export const isPlacement = (p: unknown): p is Placement => typeof p === "string" && p in PLACEMENTS;
/** Places where the site shows the ad itself and can count how often it was seen. */
export const SLOTS: Placement[] = ["home_banner", "trips_guide", "travel_hub"];

export type AdText = { headline: string; text: string; cta: string };
export type SponsorCampaign = {
  id: string; slug: string; sponsor: string; sponsor_slug: string; name: string; destination_url: string; image_url: string | null;
  texts: Record<string, AdText>; placements: Placement[]; starts_on: string; ends_on: string; status: "draft" | "active" | "paused";
};

/** The sponsor's own address with the standard campaign tags, so the visits also show in the sponsor's analytics. */
export function taggedUrl(c: Pick<SponsorCampaign, "destination_url" | "slug">, placement: Placement): string {
  const u = new URL(c.destination_url);
  u.searchParams.set("utm_source", "indiaspora");
  u.searchParams.set("utm_medium", PLACEMENTS[placement].medium);
  u.searchParams.set("utm_campaign", c.slug);
  u.searchParams.set("utm_content", placement);
  return u.toString();
}
export const zurichDay = (d = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Zurich", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
export const isRunning = (c: Pick<SponsorCampaign, "status" | "starts_on" | "ends_on">, day = zurichDay()) => c.status === "active" && c.starts_on <= day && day <= c.ends_on;
