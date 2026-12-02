// Multilingual configuration. English is the default and authoritative language.
// Every user-facing string must exist in messages/en.json; other locales fall back to English.
export const LOCALES = ["en", "de", "fr", "it", "rm", "hi", "ta", "te", "ml", "bn", "gu", "mr", "kn", "pa"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_INFO: Record<Locale, { native: string; english: string; group: "Swiss" | "Indian" | "Default"; font?: string; hreflang: string }> = {
  en: { native: "English", english: "English", group: "Default", hreflang: "en" },
  de: { native: "Deutsch", english: "German", group: "Swiss", hreflang: "de-CH" },
  fr: { native: "Français", english: "French", group: "Swiss", hreflang: "fr-CH" },
  it: { native: "Italiano", english: "Italian", group: "Swiss", hreflang: "it-CH" },
  rm: { native: "Rumantsch", english: "Romansh", group: "Swiss", hreflang: "rm" },
  hi: { native: "हिन्दी", english: "Hindi", group: "Indian", font: "Noto+Sans+Devanagari", hreflang: "hi" },
  ta: { native: "தமிழ்", english: "Tamil", group: "Indian", font: "Noto+Sans+Tamil", hreflang: "ta" },
  te: { native: "తెలుగు", english: "Telugu", group: "Indian", font: "Noto+Sans+Telugu", hreflang: "te" },
  ml: { native: "മലയാളം", english: "Malayalam", group: "Indian", font: "Noto+Sans+Malayalam", hreflang: "ml" },
  bn: { native: "বাংলা", english: "Bengali", group: "Indian", font: "Noto+Sans+Bengali", hreflang: "bn" },
  gu: { native: "ગુજરાતી", english: "Gujarati", group: "Indian", font: "Noto+Sans+Gujarati", hreflang: "gu" },
  mr: { native: "मराठी", english: "Marathi", group: "Indian", font: "Noto+Sans+Devanagari", hreflang: "mr" },
  kn: { native: "ಕನ್ನಡ", english: "Kannada", group: "Indian", font: "Noto+Sans+Kannada", hreflang: "kn" },
  pa: { native: "ਪੰਜਾਬੀ", english: "Punjabi", group: "Indian", font: "Noto+Sans+Gurmukhi", hreflang: "pa" },
};

export const isLocale = (v: string | undefined | null): v is Locale => !!v && (LOCALES as readonly string[]).includes(v);
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** Paths that are already language-specific pages (not locale-prefixed copies). */
export const NATIVE_LOCALIZED_PATHS = ["/de/indischer-laden", "/fr/epicerie-indienne"];

/** Pages whose main content is translated (used for hreflang). Chrome is translated everywhere. */
export const TRANSLATED_PAGES = ["/"];

/** Prefix an internal href with the locale (no prefix for English). */
export function localizeHref(href: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE || !href.startsWith("/") || href.startsWith("//")) return href;
  if (/^\/(api|_next|images|logos)\//.test(href) || /\.[a-z0-9]{2,5}($|\?)/i.test(href)) return href;
  if (NATIVE_LOCALIZED_PATHS.some(p => href.startsWith(p))) return href;
  const first = href.split("/")[1];
  if (isLocale(first)) return href;
  return href === "/" ? `/${locale}` : `/${locale}${href}`;
}
