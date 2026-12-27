import { NextRequest } from "next/server";
import { campaigns, count } from "@/lib/sponsors";
import { createAdminClient } from "@/lib/supabase/admin";

// Counts how often a newsletter with a sponsor block was opened. Every recipient of a mailing gets the same picture address,
// so it shows a total for the mailing, never who opened it.
const GIF = Buffer.from("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", "base64");
const known = new Map<string, string>(); // mailing → campaign
export async function GET(req: NextRequest) {
  const e = req.nextUrl.searchParams.get("e") ?? "";
  if (/^[0-9a-f]{8}-[0-9a-f-]{27}$/.test(e)) {
    try {
      let id = known.get(e);
      if (!id) {
        const { data } = await createAdminClient().from("email_campaigns").select("sponsor_campaign_id").eq("id", e).maybeSingle();
        id = data?.sponsor_campaign_id ?? undefined;
        if (id) known.set(e, id);
      }
      if (id && (await campaigns()).some((c) => c.id === id)) await count(id, "open", "newsletter", `mail:${e}`);
    } catch { /* the picture is always delivered */ }
  }
  return new Response(new Uint8Array(GIF), { headers: { "Content-Type": "image/gif", "Cache-Control": "no-store, private" } });
}
