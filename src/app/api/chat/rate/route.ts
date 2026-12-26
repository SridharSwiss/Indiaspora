import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { readSession } from "@/lib/chat/session";

// Thumbs up / down on an answer of the visitor's own conversation.
export async function POST(req: NextRequest) {
  const s = await readSession(req);
  const { id, rating } = await req.json().catch(() => ({}));
  if (!s || typeof id !== "string" || (rating !== 1 && rating !== -1)) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const { error } = await createAdminClient().from("chat_messages").update({ rating }).eq("id", id).eq("session_id", s.id).eq("role", "assistant");
  return NextResponse.json({ ok: !error }, { status: error ? 500 : 200 });
}
