// WhatsApp Business (Meta Cloud API) intake for Apna Market. Disabled until these environment variables are set:
//   WHATSAPP_VERIFY_TOKEN  (any secret you also enter in the Meta app's webhook settings)
//   WHATSAPP_APP_SECRET    (Meta app secret, used to check the X-Hub-Signature-256 header)
//   WHATSAPP_TOKEN         (permanent access token, used to download photos and send the thank-you reply)
//   WHATSAPP_PHONE_ID      (the business phone number id, for replies)
// A text message of 30+ characters becomes a PENDING listing drafted by the bot; a photo is attached to the sender's
// latest pending listing. Nothing goes live without admin approval.
import { NextRequest, NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { createAdminClient } from "@/lib/supabase/admin";
import { createPendingListing } from "@/lib/marketStore";

const GRAPH = "https://graph.facebook.com/v21.0";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const token = process.env.WHATSAPP_VERIFY_TOKEN;
  if (token && q.get("hub.mode") === "subscribe" && q.get("hub.verify_token") === token) return new NextResponse(q.get("hub.challenge") ?? "", { status: 200 });
  return new NextResponse("Forbidden", { status: 403 });
}

function validSignature(raw: string, header: string | null) {
  const secret = process.env.WHATSAPP_APP_SECRET;
  if (!secret || !header?.startsWith("sha256=")) return false;
  const expected = Buffer.from(createHmac("sha256", secret).update(raw).digest("hex"));
  const got = Buffer.from(header.slice(7));
  return expected.length === got.length && timingSafeEqual(expected, got);
}

async function reply(to: string, text: string) {
  if (!process.env.WHATSAPP_TOKEN || !process.env.WHATSAPP_PHONE_ID) return;
  await fetch(`${GRAPH}/${process.env.WHATSAPP_PHONE_ID}/messages`, {
    method: "POST", headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", to, type: "text", text: { body: text } }),
  }).catch(() => {});
}

async function storeWhatsAppImage(mediaId: string): Promise<string | null> {
  const token = process.env.WHATSAPP_TOKEN;
  if (!token) return null;
  const meta = await fetch(`${GRAPH}/${mediaId}`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()).catch(() => null);
  if (!meta?.url || !["image/jpeg", "image/png", "image/webp"].includes(meta.mime_type)) return null;
  const bin = await fetch(meta.url, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.arrayBuffer());
  if (bin.byteLength > 5 * 1024 * 1024) return null;
  const path = `market/wa-${Date.now()}-${mediaId.slice(-6)}.${meta.mime_type === "image/png" ? "png" : meta.mime_type === "image/webp" ? "webp" : "jpg"}`;
  const sb = createAdminClient();
  const { error } = await sb.storage.from("event-images").upload(path, Buffer.from(bin), { contentType: meta.mime_type });
  return error ? null : sb.storage.from("event-images").getPublicUrl(path).data.publicUrl;
}

export async function POST(req: NextRequest) {
  const raw = await req.text();
  if (!validSignature(raw, req.headers.get("x-hub-signature-256"))) return new NextResponse("Forbidden", { status: 403 });
  const body = JSON.parse(raw);
  const value = body?.entry?.[0]?.changes?.[0]?.value;
  const msg = value?.messages?.[0];
  if (!msg) return NextResponse.json({ ok: true });
  const from: string = msg.from;
  const profile: string = value?.contacts?.[0]?.profile?.name ?? "WhatsApp business";
  try {
    if (msg.type === "text" && (msg.text?.body ?? "").trim().length >= 30) {
      const text: string = msg.text.body.trim();
      const name = text.split("\n")[0].slice(0, 60) || profile;
      await createPendingListing({ name, text, whatsapp: "+" + from, consent: true, permits_confirmed: false, source: "whatsapp" });
      await reply(from, "Thank you! Your Apna Market listing on Indiaspora has been received. We will review it and let you know when it is live. Send a photo now if you would like one on your listing.");
    } else if (msg.type === "image" && msg.image?.id) {
      const url = await storeWhatsAppImage(msg.image.id);
      const sb = createAdminClient();
      const { data } = await sb.from("market_listings").select("id").eq("whatsapp", "+" + from).eq("status", "pending").order("created_at", { ascending: false }).limit(1);
      if (url && data?.[0]) { await sb.from("market_listings").update({ image_url: url }).eq("id", data[0].id); await reply(from, "Photo added to your listing. Thank you!"); }
    } else {
      await reply(from, "Hi! To list your service on Indiaspora's Apna Market for free, send one message with your business name on the first line, then what you offer, your city and the languages you speak.");
    }
  } catch (e) { console.error("whatsapp webhook", e); }
  return NextResponse.json({ ok: true });
}
