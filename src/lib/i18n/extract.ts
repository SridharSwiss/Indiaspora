// Records every phrase passed to tr() while I18N_EXTRACT=1 (local extraction runs only).
const g = globalThis as unknown as { __i18nKeys?: Set<string> };
export function recordKey(k: string) {
  if (process.env.I18N_EXTRACT !== "1" || !k) return;
  (g.__i18nKeys ??= new Set()).add(k);
}
export function extractedKeys(): string[] {
  return [...(g.__i18nKeys ?? new Set<string>())].sort();
}
