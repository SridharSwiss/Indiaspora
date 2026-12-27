import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { storeMarketImage } from "@/lib/marketStore";
import { forgetCampaigns } from "@/lib/sponsors";
import { isPlacement, type AdText } from "@/lib/sponsorShared";
import { LOCALES } from "@/lib/i18n/config";

async function isAdmin() {
  const { data: { user } } = await (await createClient()).auth.getUser();
  return !!user?.email && user.email === process.env.ADMIN_EMAIL;
}
const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });
const slugOf = (s: string) => s.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

export async function GET() {
  if (!(await isAdmin())) return bad("Unauthorized", 401);
  const { data, error } = await createAdminClient().from("sponsor_campaigns").select("*").order("starts_on", { ascending: false });
  return error ? bad(error.message, 500) : NextResponse.json({ campaigns: data });
}

// Create or change a campaign
export async function POST(req: NextRequest) {
  if (!(await isAdmin())) return bad("Unauthorized", 401);
  if (req.headers.get("content-type")?.includes("multipart/form-data")) {
    const f = (await req.formData()).get("photo");
    if (!(f instanceof File)) return bad("No picture received");
    try { return NextResponse.json({ url: await storeMarketImage(f) }); } catch (e) { return bad((e as Error).message); }
  }
  const b = await req.json().catch(() => null);
  if (!b) return bad("Bad request");
  const text = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
  const sponsor = text(b.sponsor, 80), name = text(b.name, 120), slug = slugOf(text(b.slug, 60) || name);
  if (sponsor.length < 2 || name.length < 2 || slug.length < 2) return bad("Please fill in the sponsor and the campaign name.");
  let url: URL;
  try { url = new URL(text(b.destination_url, 600)); } catch { return bad("The sponsor's web address is not valid."); }
  if (url.protocol !== "https:") return bad("The sponsor's web address must start with https://");
  const day = /^\d{4}-\d{2}-\d{2}$/;
  if (!day.test(b.starts_on) || !day.test(b.ends_on) || b.ends_on < b.starts_on) return bad("Please check the start and end dates.");
  const placements = (Array.isArray(b.placements) ? b.placements : []).filter(isPlacement);
  if (!placements.length) return bad("Choose at least one placement.");
  const texts: Record<string, AdText> = {};
  for (const l of LOCALES) { const t = b.texts?.[l]; if (t?.headline?.trim()) texts[l] = { headline: text(t.headline, 120), text: text(t.text, 400), cta: text(t.cta, 40) }; }
  if (b.status === "active" && !texts.en) return bad("An English headline is needed before the campaign can run.");
  // Pictures from other servers would hand visitors' IP addresses to them, so only our own are accepted
  const image = text(b.image_url, 600) || null;
  if (image && !image.startsWith("/") && !image.startsWith(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/`)) return bad("Please upload the picture instead of linking to another website.");
  const row = { slug, sponsor, sponsor_slug: slugOf(sponsor).slice(0, 40), name, destination_url: url.toString(), image_url: image, texts, placements, starts_on: b.starts_on, ends_on: b.ends_on, status: ["draft", "active", "paused"].includes(b.status) ? b.status : "draft", updated_at: new Date().toISOString() };
  const db = createAdminClient();
  const { data, error } = b.id ? await db.from("sponsor_campaigns").update(row).eq("id", b.id).select("*").single() : await db.from("sponsor_campaigns").insert(row).select("*").single();
  forgetCampaigns();
  if (error) return bad(error.code === "23505" ? "This short name is already used by another campaign." : error.message, error.code === "23505" ? 409 : 500);
  return NextResponse.json({ campaign: data });
}
