import type { Locale } from "./config";
import { format, type Messages } from "./format";
export { format, type Messages };

// Phrase-keyed dictionaries: { "English text": "translation" }. English needs no file.
const loaders: Record<Exclude<Locale, "en">, () => Promise<Messages>> = {
  de: () => import("./messages/de.json").then(m => m.default as Messages),
  fr: () => import("./messages/fr.json").then(m => m.default as Messages),
  it: () => import("./messages/it.json").then(m => m.default as Messages),
  rm: () => import("./messages/rm.json").then(m => m.default as Messages),
  hi: () => import("./messages/hi.json").then(m => m.default as Messages),
  ta: () => import("./messages/ta.json").then(m => m.default as Messages),
  te: () => import("./messages/te.json").then(m => m.default as Messages),
  ml: () => import("./messages/ml.json").then(m => m.default as Messages),
  bn: () => import("./messages/bn.json").then(m => m.default as Messages),
  gu: () => import("./messages/gu.json").then(m => m.default as Messages),
  mr: () => import("./messages/mr.json").then(m => m.default as Messages),
  kn: () => import("./messages/kn.json").then(m => m.default as Messages),
  pa: () => import("./messages/pa.json").then(m => m.default as Messages),
};

export async function getMessages(locale: Locale): Promise<Messages> {
  if (locale === "en") return {};
  const tr = await loaders[locale]().catch(() => ({}) as Messages);
  return Object.fromEntries(Object.entries(tr).filter(([, v]) => typeof v === "string" && v.trim()));
}
