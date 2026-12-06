// Narrated explainer videos (public/videos/<slug>.mp4 + .jpg poster + .en.vtt captions + .txt transcript).
// Rendered by scripts/video/render.py from scripts/video/videos.json. Scripts use only facts stated on the linked page.
export type GuideVideo = {
  slug: string;
  title: string;
  description: string;
  duration: string; // ISO 8601
  page: string; // site path where the video belongs
  uploadDate: string;
};

export const VIDEOS: GuideVideo[] = [
  {
    slug: "first-30-days",
    title: "Your first 30 days in Switzerland",
    description: "Commune registration within 14 days, health insurance within 3 months, SIM card, bank account, Serafe fee, Half Fare Travelcard and driving licence exchange.",
    duration: "PT84S",
    page: "/living/first-30-days",
    uploadDate: "2026-12-06",
  },
  {
    slug: "health-insurance-krankenkasse",
    title: "Krankenkasse in 90 seconds",
    description: "Swiss basic health insurance explained: the 3-month deadline, deductibles from CHF 300 to 2,500, models, switching by 30 November and premium reductions.",
    duration: "PT89S",
    page: "/living/krankenkasse",
    uploadDate: "2026-12-06",
  },
  {
    slug: "swiss-permits-l-b-c",
    title: "L, B and C permits explained",
    description: "How Swiss L, B and C residence permits work for Indian nationals, the path to a C permit and why it matters for naturalisation.",
    duration: "PT79S",
    page: "/living/permits",
    uploadDate: "2026-12-06",
  },
  {
    slug: "indian-passport-renewal",
    title: "Renew your Indian passport in Switzerland",
    description: "Passport Seva form, documents, VFS Global Bern or the Consulate General in Geneva, CHF 118 fee for adults and 5 to 7 weeks processing.",
    duration: "PT89S",
    page: "/living/indian-passport-renewal-switzerland",
    uploadDate: "2026-12-06",
  },
  {
    slug: "indian-festivals-switzerland",
    title: "Diwali to Holi: Indian festivals in Switzerland",
    description: "Diwali, Navratri, Durga Puja, Onam and Holi in Switzerland: 2027 dates and the associations that celebrate them.",
    duration: "PT88S",
    page: "/culture/festival-calendar",
    uploadDate: "2026-12-06",
  },
];

export function getVideo(slug: string): GuideVideo | undefined {
  return VIDEOS.find((v) => v.slug === slug);
}
