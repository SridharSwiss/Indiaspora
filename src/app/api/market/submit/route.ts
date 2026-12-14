// Public submission for Apna Market. Creates a PENDING listing; nothing is published until an admin approves it.
import { NextRequest, NextResponse } from "next/server";
import { createPendingListing, storeMarketImage } from "@/lib/marketStore";

const recent = new Map<string, number[]>(); // simple per-IP rate limit: 5 submissions per hour
const str = (v: FormDataEntryValue | null, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 3600_000);
  if (hits.length >= 5) return NextResponse.json({ error: "Too many submissions. Please try again later." }, { status: 429 });

  const f = await req.formData();
  if (str(f.get("company_website"), 200)) return NextResponse.json({ ok: true }); // honeypot: bots fill hidden fields
  const name = str(f.get("name"), 80), text = str(f.get("text"), 3000);
  const whatsapp = str(f.get("whatsapp"), 30), phone = str(f.get("phone"), 30), email = str(f.get("email"), 120), website = str(f.get("website"), 200);
  if (name.length < 2 || text.length < 30) return NextResponse.json({ error: "Please add your business name and at least a few sentences about what you offer." }, { status: 400 });
  if (!whatsapp && !phone && !email) return NextResponse.json({ error: "Please add at least one way for customers to contact you." }, { status: 400 });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Please check the email address." }, { status: 400 });
  if (website && !/^https?:\/\//.test(website)) return NextResponse.json({ error: "The website must start with https://" }, { status: 400 });
  if (f.get("consent") !== "on") return NextResponse.json({ error: "Please agree to publish your contact details." }, { status: 400 });

  let image_url: string | null = null;
  const photo = f.get("photo");
  if (photo instanceof File && photo.size > 0) {
    try { image_url = await storeMarketImage(photo); } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 400 }); }
  }
  try {
    await createPendingListing({
      name, text, city: str(f.get("city"), 40) || null,
      languages: str(f.get("languages"), 200).split(",").map((s) => s.trim()).filter(Boolean),
      whatsapp, phone, email, website, image_url, consent: true, permits_confirmed: f.get("permits") === "on", source: "form",
    });
  } catch (e) {
    console.error("market submit", e);
    return NextResponse.json({ error: "Your listing could not be saved. Please try again." }, { status: 500 });
  }
  recent.set(ip, [...hits, now]);
  return NextResponse.json({ ok: true });
}
