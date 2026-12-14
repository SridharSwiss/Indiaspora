// Admin API for Apna Market (human in the loop): list, edit, approve/reject, re-draft with the bot, add, upload photos.
import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { draftListing } from "@/lib/marketBot";
import { createPendingListing, storeMarketImage } from "@/lib/marketStore";
import { isMarketCategory } from "@/lib/market";

async function isAdmin() {
  const { data: { user } } = await (await createClient()).auth.getUser();
  return !!user?.email && user.email === process.env.ADMIN_EMAIL;
}
const unauthorized = () => NextResponse.json({ error: "Unauthorized" }, { status: 401 });
const EDITABLE = ["name", "category", "tagline", "description", "services", "city", "areas", "languages", "price_note", "whatsapp", "phone", "email", "website", "image_url"] as const;
const LIVE_DAYS = 180;

export async function GET() {
  if (!(await isAdmin())) return unauthorized();
  const sb = createAdminClient();
  // Expire listings past their date (keeps the public page fresh without a cron job)
  await sb.from("market_listings").update({ status: "expired" }).eq("status", "live").lt("expires_at", new Date().toISOString());
  const { data, error } = await sb.from("market_listings").select("*").order("created_at", { ascending: false }).limit(500);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ listings: data });
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdmin())) return unauthorized();
  const body = await req.json().catch(() => null);
  if (!body?.id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  const sb = createAdminClient();
  const upd: Record<string, unknown> = { updated_at: new Date().toISOString() };
  for (const k of EDITABLE) if (k in body) upd[k] = body[k];
  if ("category" in upd && !isMarketCategory(String(upd.category))) return NextResponse.json({ error: "Unknown category" }, { status: 400 });
  if (body.action === "approve" || body.action === "renew") {
    upd.status = "live"; upd.approved_at = new Date().toISOString();
    upd.expires_at = new Date(Date.now() + LIVE_DAYS * 864e5).toISOString(); upd.flag_count = 0;
  } else if (body.action === "reject") upd.status = "rejected";
  else if (body.action === "unpublish") upd.status = "pending";
  else if (body.action === "redraft") {
    const { data: row } = await sb.from("market_listings").select("name,raw_input,city,languages").eq("id", body.id).single();
    if (!row?.raw_input) return NextResponse.json({ error: "No original text to re-draft from" }, { status: 400 });
    const d = await draftListing({ name: row.name, text: row.raw_input, city: row.city, languages: row.languages });
    Object.assign(upd, { category: d.category, tagline: d.tagline, description: d.description, services: d.services, areas: d.areas, languages: d.languages, price_note: d.price_note, ai_model: d.model });
    if (!row.city && d.city) upd.city = d.city;
  }
  const { data, error } = await sb.from("market_listings").update(upd).eq("id", body.id).select("*").single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ listing: data });
}

/** multipart: action=upload (file) → { url } ; action=create (name, text, contact…) → new pending listing drafted by the bot */
export async function POST(req: NextRequest) {
  if (!(await isAdmin())) return unauthorized();
  const f = await req.formData();
  const s = (k: string, max = 300) => String(f.get(k) ?? "").trim().slice(0, max);
  try {
    if (s("action") === "upload") {
      const file = f.get("file") ?? f.get("photo");
      if (!(file instanceof File)) return NextResponse.json({ error: "No file" }, { status: 400 });
      return NextResponse.json({ url: await storeMarketImage(file) });
    }
    if (s("action") === "create") {
      if (!s("name") || s("text", 3000).length < 10) return NextResponse.json({ error: "Name and description are required" }, { status: 400 });
      const photo = f.get("photo");
      const uploaded = photo instanceof File && photo.size > 0 ? await storeMarketImage(photo) : null;
      const id = await createPendingListing({
        name: s("name", 80), text: s("text", 3000), city: s("city") || null, languages: s("languages").split(",").map((x) => x.trim()).filter(Boolean),
        whatsapp: s("whatsapp", 30) || null, phone: s("phone", 30) || null, email: s("email", 120) || null, website: s("website", 200) || null,
        image_url: uploaded || s("image_url", 500) || null, consent: true, permits_confirmed: false, source: s("source") === "whatsapp" ? "whatsapp" : "admin",
      });
      return NextResponse.json({ id });
    }
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
