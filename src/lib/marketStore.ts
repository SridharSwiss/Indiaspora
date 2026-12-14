// Server-only helpers for Apna Market: image storage and creating a pending listing with a bot draft.
import { createAdminClient } from "@/lib/supabase/admin";
import { draftListing } from "@/lib/marketBot";

const MAX_BYTES = 5 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp"];

/** Stores an uploaded photo in the public "event-images" bucket under market/ and returns its URL. */
export async function storeMarketImage(file: File): Promise<string> {
  if (!TYPES.includes(file.type)) throw new Error("Only JPG, PNG or WebP photos are accepted.");
  if (file.size > MAX_BYTES) throw new Error("The photo must be under 5 MB.");
  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const path = `market/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const sb = createAdminClient();
  const { error } = await sb.storage.from("event-images").upload(path, Buffer.from(await file.arrayBuffer()), { contentType: file.type });
  if (error) throw error;
  return sb.storage.from("event-images").getPublicUrl(path).data.publicUrl;
}

export type NewListing = {
  name: string; text: string; city?: string | null; languages?: string[];
  whatsapp?: string | null; phone?: string | null; email?: string | null; website?: string | null;
  image_url?: string | null; submitter_email?: string | null; consent: boolean; permits_confirmed: boolean;
  source: "form" | "whatsapp" | "admin";
};

/** Creates a pending listing: the owner's own words are kept as raw_input, the bot writes the public text. */
export async function createPendingListing(n: NewListing) {
  const d = await draftListing({ name: n.name, text: n.text, city: n.city, languages: n.languages });
  const { data, error } = await createAdminClient().from("market_listings").insert({
    status: "pending", name: n.name.slice(0, 80), category: d.category, tagline: d.tagline, description: d.description,
    services: d.services, city: d.city, areas: d.areas, languages: d.languages, price_note: d.price_note,
    whatsapp: n.whatsapp || null, phone: n.phone || null, email: n.email || null, website: n.website || null,
    image_url: n.image_url || null, raw_input: n.text.slice(0, 4000), submitter_email: n.submitter_email || n.email || null,
    consent: n.consent, permits_confirmed: n.permits_confirmed, source: n.source, ai_model: d.model,
  }).select("id").single();
  if (error) throw error;
  return data.id as string;
}
