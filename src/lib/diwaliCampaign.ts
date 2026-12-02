// Diwali campaign window (shared by DiwaliSplash and DiwaliGreeting)
export const DIWALI_CAMPAIGN = {
  label: "Diwali 2026",
  festivalDate: "8 November 2026",
  start: "2026-10-25T00:00:00+02:00",
  splashFrom: "2026-11-05T00:00:00+01:00",
  splashUntil: "2026-11-09T00:00:00+01:00",
  end: "2026-11-12T00:00:00+01:00",
} as const;

export function isDiwaliCampaignActive(now: number = Date.now()): boolean {
  return now >= new Date(DIWALI_CAMPAIGN.start).getTime() && now < new Date(DIWALI_CAMPAIGN.end).getTime();
}

