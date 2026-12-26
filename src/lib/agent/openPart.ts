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
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

export function openPart(html: string, origin: string, path: string): string {
  const faqs: string[] = [];
  const rest = html.replace(/<section[^>]*\bdata-seo-open\b[^>]*>[\s\S]*?<\/section>/gi, (m) => { faqs.push(m); return ""; });
  const blocks = htmlToMarkdown(rest, origin).split(/\n{2,}/).filter((b) => b.trim());
  const budget = Math.max(MIN_WORDS, blocks.reduce((n, b) => n + words(b), 0) * SHARE);
  const open: string[] = [];
  let used = 0;
  for (const b of blocks) {
    const n = words(b);
    if (used + n > budget && used > 0) break;
    open.push(b);
    used += n;
  }
  while (open.length && /^#{1,6} /.test(open[open.length - 1])) open.pop(); // no heading without its text
  const cut = open.length < blocks.length;
  const note = cut ? `*The full guide is free for members: [sign in or join](${origin}/login?redirect=${encodeURIComponent(path)}).*` : "";
  return [...open, note, ...faqs.map((f) => htmlToMarkdown(f, origin).trim())].filter(Boolean).join("\n\n") + "\n";
}
