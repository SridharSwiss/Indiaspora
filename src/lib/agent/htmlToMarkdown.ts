// Small dependency-free HTML → Markdown converter for agent requests (Accept: text/markdown).
// Handles the elements our pages use: headings, paragraphs, lists, links, emphasis, tables, line breaks.
const ENT: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", apos: "'", nbsp: " ", mdash: "—", ndash: "–", hellip: "…", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", middot: "·" };
const decode = (s: string) => s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => {
  if (e[0] === "#") { const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return Number.isFinite(n) ? String.fromCodePoint(n) : m; }
  return ENT[e] ?? m;
});

export function htmlToMarkdown(html: string, base: string): string {
  let s = html
    .replace(/<(script|style|noscript|svg|template|iframe)[\s\S]*?<\/\1>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(nav|footer|form|button|select)[\s\S]*?<\/\1>/gi, "");
  // tables → markdown rows
  s = s.replace(/<table[\s\S]*?<\/table>/gi, (t) => {
    const rows = [...t.matchAll(/<tr[\s\S]*?<\/tr>/gi)].map(r => [...r[0].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)].map(c => inline(c[1], base).replace(/\|/g, "\\|").trim()));
    if (!rows.length) return "";
    const head = rows[0], sep = head.map(() => "---");
    return "\n\n" + [head, sep, ...rows.slice(1)].map(r => `| ${r.join(" | ")} |`).join("\n") + "\n\n";
  });
  s = s
    .replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi, (_, n, c) => `\n\n${"#".repeat(+n)} ${inline(c, base).trim()}\n\n`)
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, c) => `\n- ${inline(c, base).trim()}`)
    .replace(/<(p|div|section|article|header|ul|ol|dl|dt|dd|blockquote|figure|figcaption)[^>]*>/gi, "\n\n")
    .replace(/<\/(p|div|section|article|header|ul|ol|dl|dt|dd|blockquote|figure|figcaption)>/gi, "\n\n");
  s = inline(s, base);
  return s.split("\n").map(l => l.replace(/[ \t]+/g, " ").trim()).join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

function inline(h: string, base: string): string {
  return decode(h
    .replace(/<br\s*\/?>/gi, "  \n")
    .replace(/<img[^>]*alt="([^"]+)"[^>]*>/gi, "$1")
    .replace(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, t) => {
      const text = t.replace(/<[^>]+>/g, "").trim();
      if (!text) return "";
      const url = href.startsWith("/") ? base + href : href;
      return /^(mailto:|tel:|https?:)/.test(url) ? `[${text}](${url})` : text;
    })
    .replace(/<(strong|b)[^>]*>([\s\S]*?)<\/\1>/gi, "**$2**")
    .replace(/<(em|i)[^>]*>([\s\S]*?)<\/\1>/gi, "*$2*")
    .replace(/<[^>]+>/g, ""));
}
