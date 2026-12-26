import { htmlToMarkdown } from "@/lib/agent/htmlToMarkdown";
import { LOCALES } from "@/lib/i18n/config";

export const stripLocale = (path: string) => {
  const [, first, ...rest] = path.split("/");
  return (LOCALES as readonly string[]).includes(first) ? `/${rest.join("/")}` : path;
};

// Members-only guides as Markdown: the same share visitors see before signing in (about a quarter,
// see GateTrim) plus the FAQ, which is always open. The rest needs a free account.
const SHARE = 0.25;
const MIN_WORDS = 200;
export const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

/** Splits a page into Markdown blocks: open part, members-only part, and FAQ sections. */
export function splitPage(html: string, origin: string, gated: boolean): { open: string[]; locked: string[]; faqs: string[] } {
  const faqs: string[] = [];
  const rest = html.replace(/<section[^>]*\bdata-seo-open\b[^>]*>[\s\S]*?<\/section>/gi, (m) => { faqs.push(htmlToMarkdown(m, origin).trim()); return ""; });
  const blocks = htmlToMarkdown(rest, origin).split(/\n{2,}/).filter((b) => b.trim());
  if (!gated) return { open: blocks, locked: [], faqs };
  const budget = Math.max(MIN_WORDS, blocks.reduce((n, b) => n + words(b), 0) * SHARE);
  let used = 0, i = 0;
  for (; i < blocks.length; i++) {
    const n = words(blocks[i]);
    if (used + n > budget && used > 0) break;
    used += n;
  }
  while (i > 0 && i < blocks.length && /^#{1,6} /.test(blocks[i - 1])) i--; // no heading without its text
  return { open: blocks.slice(0, i), locked: blocks.slice(i), faqs };
}

export function openPart(html: string, origin: string, path: string): string {
  const { open, locked, faqs } = splitPage(html, origin, true);
  const note = locked.length ? `*The full guide is free for members: [sign in or join](${origin}/login?redirect=${encodeURIComponent(path)}).*` : "";
  return [...open, note, ...faqs].filter(Boolean).join("\n\n") + "\n";
}
