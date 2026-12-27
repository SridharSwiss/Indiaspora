import "server-only";
import { readFile } from "fs/promises";
import { join } from "path";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import type { SponsorReport } from "@/lib/sponsors";
import { LOCALE_INFO, isLocale } from "@/lib/i18n/config";

// Branded A4 campaign report for sponsors.
const INK = rgb(0.17, 0.114, 0.07), MUTED = rgb(0.38, 0.33, 0.28), RED = rgb(0.8, 0.17, 0.13), GOLD = rgb(0.77, 0.6, 0.33), SAND = rgb(0.98, 0.96, 0.925), LINE = rgb(0.89, 0.85, 0.79), WHITE = rgb(1, 1, 1);
const W = 595.28, H = 841.89, M = 48;
export const num = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "'");
export const pct = (r: number | null) => (r === null ? "–" : `${(r * 100).toFixed(r < 0.1 ? 2 : 1)}%`);
export const date = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function summary(r: SponsorReport): string[] {
  const t = r.totals, out: string[] = [];
  out.push(`Between ${date(r.from)} and ${date(r.to)}, readers clicked through to ${r.campaign.sponsor} ${num(t.clicks)} time${t.clicks === 1 ? "" : "s"} from Indiaspora.`);
  if (t.impressions) out.push(`The advertisements on the site were seen ${num(t.impressions)} times and brought ${num(t.slotClicks)} of these clicks, a click rate of ${pct(t.rate)}.`);
  const best = [...r.placements].sort((a, b) => b.clicks - a.clicks)[0];
  if (best?.clicks && r.placements.length > 1) out.push(`The strongest placement was: ${best.label} (${num(best.clicks)} clicks).`);
  if (t.pageViews) out.push(`The sponsored pages had ${num(t.pageViews)} page views in this period.`);
  if (t.sent) out.push(`${r.newsletters.length === 1 ? "One newsletter" : `${r.newsletters.length} newsletters`} went to ${num(t.sent)} recipient${t.sent === 1 ? "" : "s"} and brought ${num(t.mailClicks)} click${t.mailClicks === 1 ? "" : "s"}.`);
  return out;
}

export async function sponsorPdf(r: SponsorReport): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  pdf.setTitle(`${r.campaign.name}: campaign report`); pdf.setAuthor("Indiaspora"); pdf.setCreator("indiaspora.ch"); pdf.setLanguage("en-GB");
  const [sans, bold, serif] = await Promise.all([pdf.embedFont(StandardFonts.Helvetica), pdf.embedFont(StandardFonts.HelveticaBold), pdf.embedFont(StandardFonts.TimesRomanBold)]);
  const logo = await readFile(join(process.cwd(), "public", "logo.png")).then((b) => pdf.embedPng(b)).catch(() => null);
  // The built-in fonts know Western European letters only
  const can = new Set(sans.getCharacterSet());
  const safe = (s: string) => [...s.replace(/\s+/g, " ")].filter((c) => can.has(c.codePointAt(0)!)).join("").trim();
  let page: PDFPage, y = 0;
  const text = (s: string, x: number, at: number, size = 10, font: PDFFont = sans, color = INK) => page.drawText(safe(s), { x, y: at, size, font, color });
  const right = (s: string, x: number, at: number, size = 10, font: PDFFont = sans, color = INK) => text(s, x - font.widthOfTextAtSize(safe(s), size), at, size, font, color);
  const clip = (s: string, w: number, size: number, font: PDFFont) => { let t = safe(s); if (font.widthOfTextAtSize(t, size) <= w) return t; while (t.length > 1 && font.widthOfTextAtSize(t + "…", size) > w) t = t.slice(0, -1); return t.trimEnd() + "…"; };
  const wrap = (s: string, w: number, size: number, font: PDFFont) => { const out: string[] = []; let l = ""; for (const word of safe(s).split(" ")) { const n = l ? `${l} ${word}` : word; if (l && font.widthOfTextAtSize(n, size) > w) { out.push(l); l = word; } else l = n; } if (l) out.push(l); return out; };
  const para = (s: string, size = 10, color = INK, gap = 5) => { for (const l of wrap(s, W - 2 * M, size, sans)) { need(size + gap); text(l, M, y - size, size, sans, color); y -= size + gap; } };
  const newPage = () => { page = pdf.addPage([W, H]); y = H - 56; };
  const need = (h: number) => { if (y - h < 64) newPage(); };
  const head = (s: string) => { need(70); y -= 16; text(s, M, y - 15, 15, serif); y -= 26; };
  const table = (cols: { t: string; w: number; r?: boolean }[], rows: string[][], total?: string[]) => {
    const line = (c: string[], font: PDFFont, color = INK) => { let x = M; c.forEach((v, i) => { const col = cols[i]; const s = clip(v, col.w - 12, 9.5, font); if (col.r) right(s, x + col.w - 6, y - 14, 9.5, font, color); else text(s, x + 6, y - 14, 9.5, font, color); x += col.w; }); };
    const header = () => { page.drawRectangle({ x: M, y: y - 20, width: W - 2 * M, height: 20, color: SAND }); line(cols.map((c) => c.t), bold, MUTED); y -= 20; };
    need(60); header();
    for (const row of rows) { if (y - 20 < 64) { newPage(); header(); } line(row, sans); page.drawLine({ start: { x: M, y: y - 20 }, end: { x: W - M, y: y - 20 }, thickness: 0.5, color: LINE }); y -= 20; }
    if (total) { need(22); line(total, bold); y -= 20; }
  };

  // Cover band
  page = pdf.addPage([W, H]);
  page.drawRectangle({ x: 0, y: H - 150, width: W, height: 150, color: INK });
  page.drawRectangle({ x: 0, y: H - 153, width: W, height: 3, color: GOLD });
  if (logo) page.drawImage(logo, { x: M, y: H - 66, width: 42, height: (42 * logo.height) / logo.width });
  text("Indiaspora", M + 52, H - 57, 17, serif, WHITE);
  right("Campaign report", W - M, H - 56, 10.5, sans, rgb(0.9, 0.82, 0.7));
  text(clip(r.campaign.name, W - 2 * M, 25, serif), M, H - 104, 25, serif, WHITE);
  text(`${r.campaign.sponsor}  ·  ${date(r.from)} to ${date(r.to)}`, M, H - 127, 11, sans, rgb(0.9, 0.82, 0.7));
  y = H - 178;

  // Key figures
  const t = r.totals;
  const kpis: [string, string][] = [["Clicks to sponsor", num(t.clicks)], ["Ad impressions", num(t.impressions)], ["Click rate of the ads", pct(t.rate)], ["Sponsored page views", num(t.pageViews)]];
  const kw = (W - 2 * M - 30) / 4;
  kpis.forEach(([l, v], i) => { const x = M + i * (kw + 10); page.drawRectangle({ x, y: y - 62, width: kw, height: 62, color: SAND }); text(v, x + 11, y - 30, 21, serif, i === 0 ? RED : INK); text(l, x + 11, y - 48, 7.8, sans, MUTED); });
  y -= 72;

  head("Summary");
  for (const s of summary(r)) para(s, 10.5);

  head("Clicks per day");
  const ch = 92, cw = W - 2 * M - 26, x0 = M + 26, max = Math.max(1, ...r.days.map((d) => d.clicks)), step = cw / r.days.length;
  need(ch + 34);
  const top = max <= 4 ? 4 : Math.ceil(max / 4) * 4;
  for (const f of [0, 0.5, 1]) { const at = y - ch + ch * f; page.drawLine({ start: { x: x0, y: at }, end: { x: W - M, y: at }, thickness: 0.5, color: LINE }); right(num(top * f), x0 - 6, at - 3, 8, sans, MUTED); }
  r.days.forEach((d, i) => { const h = (d.clicks / top) * ch; if (h) page.drawRectangle({ x: x0 + i * step + step * 0.15, y: y - ch, width: Math.max(0.8, step * 0.7), height: h, color: RED }); });
  const short = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  text(short(r.days[0].day), x0, y - ch - 13, 8, sans, MUTED); if (r.days.length > 1) right(short(r.days[r.days.length - 1].day), W - M, y - ch - 13, 8, sans, MUTED);
  y -= ch + 22;

  head("Results by placement");
  table([{ t: "Placement", w: 219 }, { t: "Impressions", w: 100, r: true }, { t: "Clicks", w: 90, r: true }, { t: "Click rate", w: 90, r: true }],
    r.placements.map((p) => [p.label, p.impressions === null ? "–" : num(p.impressions), num(p.clicks), pct(p.rate)]), ["Total", num(t.impressions), num(t.clicks), pct(t.rate)]);
  y -= 6; para("The click rate covers the advertisements on the site; the other links have no impressions.", 8.5, MUTED, 3);

  if (r.pages.length) {
    head("Sponsored pages");
    table([{ t: "Page", w: 259 }, { t: "Page views", w: 110, r: true }, { t: "Visitors*", w: 130, r: true }], r.pages.map((p) => [`indiaspora.ch${p.path === "/" ? "" : p.path}`, num(p.views), num(p.visitors)]));
    y -= 6; para("* Visitors who accepted analytics cookies. The real number is higher. Page views count all visitors.", 8.5, MUTED, 3);
  }
  if (r.newsletters.length) {
    head("Newsletters");
    table([{ t: "Newsletter", w: 219 }, { t: "Sent", w: 80, r: true }, { t: "Recipients", w: 70, r: true }, { t: "Opens*", w: 65, r: true }, { t: "Clicks", w: 65, r: true }], r.newsletters.map((m) => [m.subject, short(m.sentOn), num(m.sent), num(m.opens), num(m.clicks)]));
    y -= 6; para("* All opens of a mailing together, repeated opens included. Some mail programs load pictures automatically, others block them, so opens are an indication only.", 8.5, MUTED, 3);
  }
  const langs = r.locales.filter((l) => l.impressions + l.clicks > 0);
  if (langs.length > 1) {
    head("Languages");
    table([{ t: "Site language", w: 259 }, { t: "Impressions", w: 120, r: true }, { t: "Clicks", w: 120, r: true }], langs.map((l) => [isLocale(l.locale) ? LOCALE_INFO[l.locale].english : l.locale, num(l.impressions), num(l.clicks)]));
  }

  head("How we count");
  for (const s of [
    `Clicks: every use of a sponsor link (indiaspora.ch/go/...). Known bots and link checkers are left out. Repeated clicks count each time. The links carry campaign tags (utm_source=indiaspora, utm_campaign=${r.campaign.slug}), so ${r.campaign.sponsor} can compare the visits in its own statistics. Small differences between two systems are normal.`,
    "Impressions: an advertisement counts as seen when at least half of it was visible for one second, once per page view.",
    "Data protection: clicks, impressions, page views and newsletter opens are kept only as anonymous daily totals. No names, email addresses, IP addresses, cookies or device identifiers are recorded for them or passed on to the sponsor.",
  ]) { para(s, 9, MUTED, 4); y -= 4; }

  const pages = pdf.getPages();
  pages.forEach((p, i) => { page = p; page.drawLine({ start: { x: M, y: 46 }, end: { x: W - M, y: 46 }, thickness: 0.5, color: LINE }); text(`Indiaspora · www.indiaspora.ch · hello@indiaspora.ch · Created ${date(r.created)}`, M, 32, 8, sans, MUTED); right(`${i + 1} / ${pages.length}`, W - M, 32, 8, sans, MUTED); });
  return pdf.save();
}
