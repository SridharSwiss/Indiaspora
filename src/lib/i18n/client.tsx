"use client";

import { createContext, useCallback, useContext } from "react";
import { DEFAULT_LOCALE, localizeHref, type Locale } from "./config";
import { format, type Messages } from "./format";
import { recordKey } from "./extract";

const Ctx = createContext<{ locale: Locale; messages: Messages }>({ locale: DEFAULT_LOCALE, messages: {} });

export function LocaleProvider({ locale, messages, children }: { locale: Locale; messages: Messages; children: React.ReactNode }) {
  return <Ctx.Provider value={{ locale, messages }}>{children}</Ctx.Provider>;
}

/**
 * Client-side translator. Keys are the English text itself:
 *   const { tr, href, locale } = useTr();  <button>{tr("Join free")}</button>
 */
export function useTr() {
  const { locale, messages } = useContext(Ctx);
  const tr = useCallback((en: string, vars?: Record<string, string | number>) => {
    recordKey(en);
    return format(messages[en] ?? en, vars);
  }, [messages]);
  const href = useCallback((h: string) => localizeHref(h, locale), [locale]);
  return { tr, locale, href };
}
