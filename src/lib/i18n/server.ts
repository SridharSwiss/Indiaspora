import { headers } from "next/headers";
import { DEFAULT_LOCALE, isLocale, localizeHref, type Locale } from "./config";
import { getMessages, format } from "./messages";
import { recordKey } from "./extract";

export async function getLocale(): Promise<Locale> {
  const h = (await headers()).get("x-locale");
  return isLocale(h) ? h : DEFAULT_LOCALE;
}

/**
 * Server-side translator. Keys are the English text itself:
 *   const tr = await getTr();  <h1>{tr("Indian Grocery Stores")}</h1>
 * Missing translations fall back to English.
 */
export async function getTr() {
  const locale = await getLocale();
  const messages = await getMessages(locale);
  const tr = (en: string, vars?: Record<string, string | number>) => {
    recordKey(en);
    return format(messages[en] ?? en, vars);
  };
  return Object.assign(tr, { locale, href: (h: string) => localizeHref(h, locale) });
}
