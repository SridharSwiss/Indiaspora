// Apna Market: free listings for community micro-businesses.
// Categories are shared by the public page, the submit form, the admin queue and the drafting bot.

export const MARKET_CATEGORIES = [
  { id: "home-food", emoji: "🍛", label: "Home food & tiffin" },
  { id: "handyman", emoji: "🔧", label: "Handyman & repairs" },
  { id: "transport", emoji: "🚗", label: "Drivers & transport" },
  { id: "beauty", emoji: "💅", label: "Beauty & mehndi" },
  { id: "tailoring", emoji: "🧵", label: "Tailoring & alterations" },
  { id: "tutoring", emoji: "📚", label: "Tutoring & classes" },
  { id: "home-help", emoji: "🧸", label: "Childcare & home help" },
  { id: "cleaning", emoji: "🧽", label: "Cleaning" },
  { id: "events", emoji: "🎉", label: "Events, decor & photos" },
  { id: "tech", emoji: "💻", label: "Tech help" },
  { id: "wellness", emoji: "🧘", label: "Wellness & yoga" },
  { id: "other", emoji: "✨", label: "Other services" },
] as const;
export type MarketCategory = (typeof MARKET_CATEGORIES)[number]["id"];
export const isMarketCategory = (c: string): c is MarketCategory => MARKET_CATEGORIES.some((x) => x.id === c);

export const MARKET_CITIES = ["Zurich", "Geneva", "Basel", "Bern", "Lausanne", "Lucerne", "Winterthur", "Zug", "St. Gallen", "Lugano", "Aargau", "Other"] as const;
export const MARKET_LANGUAGES = ["English", "Hindi", "Tamil", "Telugu", "Malayalam", "Kannada", "Marathi", "Gujarati", "Bengali", "Punjabi", "German", "French", "Italian"] as const;

export type MarketListing = {
  id: string; created_at: string; status: string; name: string; category: string; tagline: string | null; description: string | null;
  services: string[]; city: string | null; areas: string | null; languages: string[]; price_note: string | null;
  whatsapp: string | null; phone: string | null; email: string | null; website: string | null; image_url: string | null;
  approved_at: string | null; expires_at: string | null;
};

/** Digits only, Swiss default country code, for wa.me links. Returns null if it doesn't look like a phone number. */
export function waNumber(input: string | null | undefined): string | null {
  if (!input) return null;
  let d = input.replace(/[^\d+]/g, "");
  if (d.startsWith("+")) d = d.slice(1);
  else if (d.startsWith("00")) d = d.slice(2);
  else if (d.startsWith("0")) d = "41" + d.slice(1);
  return /^\d{9,15}$/.test(d) ? d : null;
}
