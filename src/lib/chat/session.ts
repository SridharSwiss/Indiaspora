import type { NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const COOKIE = "is_chat";
export const KEEP_DAYS = 7;       // how long a visitor can pick the conversation up again
const RETENTION_DAYS = 365;       // stated in the privacy policy

export type ChatSession = { id: string; name: string; email: string };
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** The session id is a random secret kept in an httpOnly cookie. */
export async function readSession(req: NextRequest): Promise<ChatSession | null> {
  const id = req.cookies.get(COOKIE)?.value ?? "";
  if (!UUID.test(id)) return null;
  const { data } = await createAdminClient().from("chat_sessions").select("id,name,email").eq("id", id).gte("last_at", new Date(Date.now() - KEEP_DAYS * 864e5).toISOString()).maybeSingle();
  return (data as ChatSession | null) ?? null;
}

let cleaned = 0;
export async function dropOldSessions() {
  if (Date.now() - cleaned < 864e5) return;
  cleaned = Date.now();
  await createAdminClient().from("chat_sessions").delete().lt("last_at", new Date(Date.now() - RETENTION_DAYS * 864e5).toISOString());
}

// Best-effort limits per server instance
const seen = new Map<string, number[]>();
export function allowed(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const hits = (seen.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) return false;
  hits.push(now); seen.set(key, hits);
  if (seen.size > 5000) for (const [k, v] of seen) if (now - v[v.length - 1] > 864e5) seen.delete(k);
  return true;
}
export const ipOf = (req: NextRequest) => (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
