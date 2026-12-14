import { MetadataRoute } from "next";
import { LOCALES, LOCALE_INFO, localizeHref, NATIVE_LOCALIZED_PATHS } from "@/lib/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.indiaspora.ch";
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    // Community
    { url: `${base}/community`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/community/associations`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/community/spiritual`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/community/spiritual/prayers-pujas-guide`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/community/students`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/community/women`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/community/hub`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 },
    // Living
    { url: `${base}/living`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/living/indian-passport-renewal-switzerland`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/living/insurance`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/living/family`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/living/welcome`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/living/housing`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/living/healthcare`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/living/education`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/living/banking`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/living/transport`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/living/legal`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/living/language`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    // Food
    { url: `${base}/food`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/food/restaurants`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/food/grocery`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...["zurich", "geneva", "basel", "bern", "lausanne"].map(c => ({ url: `${base}/food/${c}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${base}/de/indischer-laden`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/fr/epicerie-indienne`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/get-verified`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/food/catering`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/food/cooking`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/food/supermarket`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    // Business
    { url: `${base}/business`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/business/networking`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/business/jobs`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/business/startups`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/business/services`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    // Culture
    { url: `${base}/culture`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/culture/festivals`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/culture/arts`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/culture/fashion`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/culture/cinema`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    // Cities
    { url: `${base}/cities`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/cities/zurich`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/cities/geneva`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/cities/bern`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/cities/basel`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/cities/lausanne`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    // Living extra pages
    { url: `${base}/living/pension`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/living/recycling`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/living/first-30-days`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${base}/living/driving-license`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 },
    { url: `${base}/living/parents-visiting`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 },
    { url: `${base}/living/krankenkasse`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${base}/living/permits`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${base}/living/taxes`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${base}/living/education/zurich`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    // New guides (Dec 2026)
    { url: `${base}/living/swiss-citizenship`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 },
    { url: `${base}/living/nri-india-matters`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 },
    { url: `${base}/living/sending-money-to-india`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 },
    { url: `${base}/living/embassy-consulate-services`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 },
    { url: `${base}/living/emergencies-helplines`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 },
    { url: `${base}/living/marriage-spouse-visa`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 },
    { url: `${base}/living/having-a-baby`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 },
    { url: `${base}/living/moving-from-india`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 },
    { url: `${base}/living/seniors-wellbeing`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 },
    { url: `${base}/business/working-in-switzerland`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 },
    { url: `${base}/culture/festival-calendar`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 },
    { url: `${base}/panchang`, lastModified: now, changeFrequency: "daily" as const, priority: 0.9 },
    ...["muhurta", "month", "festivals", "planets", "kundali"].map((s) => ({ url: `${base}/panchang/${s}`, lastModified: now, changeFrequency: "daily" as const, priority: 0.8 })),
    { url: `${base}/community/indian-languages-for-kids`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 },
    { url: `${base}/community/sports-cricket`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 },
    { url: `${base}/travel/trips-to-india`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 },
    // Travel
    ...["settling-in", "money-legal", "family-life", "india-services"].map((p) => ({ url: `${base}/guides/${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 })),
    { url: `${base}/community/market`, lastModified: now, changeFrequency: "daily" as const, priority: 0.85 },
    { url: `${base}/travel`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 },
    ...["day-trips", "itineraries-for-visiting-family", "swiss-travel-passes", "winter-snow-trips", "europe-from-switzerland"].map((p) => ({ url: `${base}/travel/${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 })),
    // Other
    { url: `${base}/events`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/events/submit`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/join`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/news`, lastModified: now, changeFrequency: "hourly", priority: 0.9 },
    { url: `${base}/resources`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/advice`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/advertise`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/credits`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  // Every page also exists in 13 other languages under /<locale>/… (hreflang alternates)
  return entries.map(e => {
    const path = e.url.replace(base, "") || "/";
    if (NATIVE_LOCALIZED_PATHS.some(p => path.startsWith(p))) return e;
    const languages = Object.fromEntries(LOCALES.map(l => [LOCALE_INFO[l].hreflang, `${base}${localizeHref(path, l)}`]));
    return { ...e, alternates: { languages: { ...languages, "x-default": e.url } } };
  });
}