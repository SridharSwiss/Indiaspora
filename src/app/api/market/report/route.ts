// Visitors report a listing (wrong details, closed, inappropriate). Three reports hide it for admin review.
import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

const seen = new Set<string>(); // one report per visitor (IP) and listing

export async function POST(req: NextRequest) {
  const { id } = await req.json().catch(() => ({}));
  if (typeof id !== "string" || !/^[0-9a-f-]{36}$/.test(id)) return NextResponse.json({ error: "Bad request" }, { status: 400 });
  const key = (req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "x") + id;
  if (seen.has(key)) return NextResponse.json({ ok: true });
  seen.add(key);
  const sb = createAdminClient();
  const { data } = await sb.from("market_listings").select("flag_count,status").eq("id", id).single();
  if (!data) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const flag_count = (data.flag_count ?? 0) + 1;
  await sb.from("market_listings").update({ flag_count, ...(flag_count >= 3 && data.status === "live" ? { status: "pending" } : {}) }).eq("id", id);
  return NextResponse.json({ ok: true });
}
