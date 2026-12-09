// Loads the Supabase browser client on demand, so its ~250 KB of JavaScript is not part of every page's first load.
import type { SupabaseClient } from "@supabase/supabase-js";

let p: Promise<SupabaseClient> | null = null;
export function getSupabase(): Promise<SupabaseClient> {
  if (!p) p = import("./client").then((m) => m.createClient() as unknown as SupabaseClient);
  return p;
}
