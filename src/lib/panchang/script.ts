// Script handling: one source text (Devanagari), shown in any Indian script or in Latin letters.
// Transliteration is done by @indic-transliteration/sanscript (MIT), loaded on demand in the browser.
import type { Locale } from "@/lib/i18n/config";
import type { Name } from "./names";

export type Script = "latin" | "devanagari" | "telugu" | "tamil" | "kannada" | "malayalam" | "bengali" | "gujarati" | "gurmukhi" | "oriya";

export const SCRIPTS: { id: Script; label: string }[] = [
  { id: "latin", label: "Latin (IAST)" },
  { id: "devanagari", label: "देवनागरी" },
  { id: "telugu", label: "తెలుగు" },
  { id: "tamil", label: "தமிழ்" },
  { id: "kannada", label: "ಕನ್ನಡ" },
  { id: "malayalam", label: "മലയാളം" },
  { id: "bengali", label: "বাংলা" },
  { id: "gujarati", label: "ગુજરાતી" },
  { id: "gurmukhi", label: "ਗੁਰਮੁਖੀ" },
  { id: "oriya", label: "ଓଡ଼ିଆ" },
];

export const LOCALE_SCRIPT: Record<Locale, Script> = {
  en: "latin", de: "latin", fr: "latin", it: "latin", rm: "latin",
  hi: "devanagari", mr: "devanagari", ta: "tamil", te: "telugu", ml: "malayalam", bn: "bengali", gu: "gujarati", kn: "kannada", pa: "gurmukhi",
};

export type Translit = (text: string, from: string, to: string) => string;

/** Adjust Devanagari for scripts that lack a letter, before transliteration. */
function prepare(text: string, script: Script, simplify: boolean): string {
  let s = text;
  if (script === "tamil") {
    s = s.replace(/ृ/g, "्रु").replace(/ऋ/g, "रु");
    if (simplify) s = s.replace(/श/g, "च");
  }
  if (script === "gurmukhi") s = s.replace(/ृ/g, "्रि").replace(/ऋ/g, "रि").replace(/ष/g, "श");
  // Vedic accent marks exist only in Devanagari fonts; drop them elsewhere
  if (script !== "devanagari") s = s.replace(/[\u093C॒॑᳐-᳿꣠-ꣿ]/g, "");
  return s;
}

/** Devanagari → chosen script. `t` is sanscript's transliterate function, or null while it loads. */
export function toScript(deva: string, script: Script, t: Translit | null, simplify = false): string {
  if (script === "devanagari" || !t) return deva;
  const out = t(prepare(deva, script, simplify), "devanagari", script === "latin" ? "iast" : script);
  return script === "tamil" ? out.replace(/[²³⁴]/g, "") : out;
}

/** A panchang name: common English spelling in Latin script, otherwise the Sanskrit word in the chosen script. */
export function showName(name: Name, script: Script, t: Translit | null): string {
  if (script === "latin") return name[0];
  return toScript(name[1], script, t, true);
}
