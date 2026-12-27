import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { LOCALES, isLocale } from "@/lib/i18n/config";
import { PLACEMENTS, SLOTS, isRunning, type Placement, type SponsorCampaign } from "@/lib/sponsorShared";

// Campaigns change rarely; a minute's memory keeps pages fast.
let memory: { at: number; list: SponsorCampaign[] } | null = null;
export const forgetCampaigns = () => { memory = null; };
export async function campaigns(): Promise<SponsorCampaign[]> {
  if (memory && Date.now() - memory.at < 60_000) return memory.list;
  try {
    const { data, error } = await createAdminClient().from("sponsor_campaigns").select("*").neq("status", "draft").order("starts_on", { ascending: false }).limit(200);
    if (error) throw error;
    memory = { at: Date.now(), list: (data ?? []) as SponsorCampaign[] };
  } catch { memory = { at: Date.now(), list: memory?.list ?? [] }; }
  return memory!.list;
}
export async function runningIn(placement: Placement): Promise<SponsorCampaign | null> {
  return (await campaigns()).find((c) => isRunning(c) && c.placements.includes(placement)) ?? null;
}
/** /go/<campaign> or /go/<sponsor>: the running campaign first, otherwise the latest one. */
export async function findForLink(slug: string): Promise<SponsorCampaign | null> {
  const all = await campaigns();
  return all.find((c) => c.slug === slug) ?? all.find((c) => c.sponsor_slug === slug && isRunning(c)) ?? all.find((c) => c.sponsor_slug === slug) ?? null;
}

/** Page address without language and query, plus the language. Anything unusual becomes an empty path. */
export function splitPath(raw: string | null | undefined): { path: string; locale: string } {
  const p = (raw ?? "").split(/[?#]/)[0];
  if (!/^\/[a-z0-9/-]{0,119}$/.test(p)) return { path: "", locale: "en" };
  const seg = p.split("/")[1];
  if (seg && (LOCALES as readonly string[]).includes(seg)) return { path: p.slice(seg.length + 1) || "/", locale: seg };
  return { path: p, locale: "en" };
}
/** Adds one to an anonymous daily counter. Nothing about the visitor is passed on or stored. */
export async function count(campaign: string, kind: "impression" | "click" | "open", placement: Placement, path = "", locale = "en") {
  const { error } = await createAdminClient().rpc("bump_sponsor_stat", { p_campaign: campaign, p_kind: kind, p_placement: placement, p_path: path, p_locale: isLocale(locale) ? locale : "en" });
  if (error) console.error("sponsor count:", error.message);
}

// ── Report ──
export type SponsorReport = Awaited<ReturnType<typeof sponsorReport>>;
export async function sponsorReport(c: SponsorCampaign, from: string, to: string) {
  const db = createAdminClient();
  const pages = [...new Set(c.placements.map((p) => PLACEMENTS[p].page).filter((p): p is NonNullable<typeof p> => !!p))];
  type Stat = { day: string; kind: "impression" | "click" | "open"; placement: Placement; path: string; locale: string; count: number };
  const stats: Stat[] = [];
  for (let i = 0; ; i += 1000) { // the database hands out 1000 rows at a time
    const { data, error } = await db.from("sponsor_stats_daily").select("day,kind,placement,path,locale,count").eq("campaign_id", c.id).gte("day", from).lte("day", to).order("day").order("kind").order("placement").order("path").order("locale").range(i, i + 999);
    if (error) throw error;
    stats.push(...((data ?? []) as Stat[]));
    if ((data ?? []).length < 1000) break;
  }
  const [views, consented, mails] = await Promise.all([
    // one question per page: a year of several pages would exceed the 1000 rows handed out at a time
    Promise.all(pages.map((p) => db.from("page_stats_daily").select("path,views").eq("path", p).gte("day", from).lte("day", to))).then((rs) => ({ data: rs.flatMap((r) => r.data ?? []), error: rs.find((r) => r.error)?.error ?? null })),
    pages.length ? db.rpc("consented_page_stats", { p_from: from, p_to: to, p_paths: pages }) : { data: [], error: null },
    db.from("email_campaigns").select("id,subject,recipients,sent_at").eq("sponsor_campaign_id", c.id).order("sent_at"),
  ]);
  for (const r of [views, consented, mails]) if (r.error) throw r.error;
  const sum = (f: (s: Stat) => boolean) => stats.filter(f).reduce((n, s) => n + Number(s.count), 0);
  const used = [...new Set([...c.placements, ...stats.map((s) => s.placement)])].filter((p) => p in PLACEMENTS);
  const placements = used.map((p) => {
    const slot = SLOTS.includes(p);
    const impressions = slot ? sum((s) => s.kind === "impression" && s.placement === p) : null;
    const clicks = sum((s) => s.kind === "click" && s.placement === p);
    return { id: p, label: PLACEMENTS[p].label, impressions, clicks, rate: impressions ? clicks / impressions : null };
  });
  const day = (k: string) => { const m = new Map<string, number>(); for (const s of stats) if (s.kind === k) m.set(s.day, (m.get(s.day) ?? 0) + Number(s.count)); return m; };
  const imp = day("impression"), clk = day("click");
  const days: { day: string; impressions: number; clicks: number }[] = [];
  for (let d = new Date(from + "T12:00:00Z"); d.toISOString().slice(0, 10) <= to && days.length < 400; d.setUTCDate(d.getUTCDate() + 1)) { const k = d.toISOString().slice(0, 10); days.push({ day: k, impressions: imp.get(k) ?? 0, clicks: clk.get(k) ?? 0 }); }
  const cons = (consented.data ?? []) as { path: string; views: number; visitors: number }[];
  const viewRows = (views.data ?? []) as { path: string; views: number }[];
  const newsletters = (mails.data ?? []).filter((m) => { const d = m.sent_at ? zday(m.sent_at) : ""; return d >= from && d <= to; }).map((m) => {
    const sent = m.recipients ?? 0, opens = sum((s) => s.kind === "open" && s.path === `mail:${m.id}`), clicks = sum((s) => s.kind === "click" && s.path === `mail:${m.id}`);
    return { subject: m.subject as string, sentOn: zday(m.sent_at!), sent, opens, clicks };
  });
  const locales = [...new Set(stats.map((s) => s.locale))].map((l) => ({ locale: l, impressions: sum((s) => s.locale === l && s.kind === "impression"), clicks: sum((s) => s.locale === l && s.kind === "click") })).sort((a, b) => b.impressions + b.clicks - a.impressions - a.clicks);
  const impressions = placements.reduce((n, p) => n + (p.impressions ?? 0), 0);
  const slotClicks = placements.filter((p) => p.impressions !== null).reduce((n, p) => n + p.clicks, 0);
  return {
    campaign: { id: c.id, slug: c.slug, name: c.name, sponsor: c.sponsor, starts_on: c.starts_on, ends_on: c.ends_on }, from, to, created: zday(new Date().toISOString()),
    totals: {
      impressions, clicks: placements.reduce((n, p) => n + p.clicks, 0), slotClicks, rate: impressions ? slotClicks / impressions : null,
      pageViews: viewRows.reduce((n, r) => n + Number(r.views), 0),
      visitors: Number(cons.find((r) => r.path === "*")?.visitors ?? 0), consentedViews: Number(cons.find((r) => r.path === "*")?.views ?? 0),
      sent: newsletters.reduce((n, m) => n + m.sent, 0), opens: newsletters.reduce((n, m) => n + m.opens, 0), mailClicks: newsletters.reduce((n, m) => n + m.clicks, 0),
    },
    placements, newsletters, locales, days,
    pages: pages.map((p) => ({ path: p, views: viewRows.filter((r) => r.path === p).reduce((n, r) => n + Number(r.views), 0), visitors: Number(cons.find((r) => r.path === p)?.visitors ?? 0) })),
  };
}
const zday = (iso: string) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Zurich", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso));
