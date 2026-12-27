import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { sponsorReport } from "@/lib/sponsors";
import { sponsorPdf } from "@/lib/sponsorPdf";
import type { SponsorCampaign } from "@/lib/sponsorShared";

export const runtime = "nodejs";
// ?id=…&from=…&to=…            → figures as JSON for the admin tab
// ?id=…&from=…&to=…&format=pdf → the branded report for the sponsor
export async function GET(req: NextRequest) {
  const { data: { user } } = await (await createClient()).auth.getUser();
  if (!user?.email || user.email !== process.env.ADMIN_EMAIL) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const q = req.nextUrl.searchParams, day = /^\d{4}-\d{2}-\d{2}$/;
  const { data } = await createAdminClient().from("sponsor_campaigns").select("*").eq("id", q.get("id") ?? "").maybeSingle();
  if (!data) return NextResponse.json({ error: "Campaign not found" }, { status: 404 });
  const c = data as SponsorCampaign;
  const from = day.test(q.get("from") ?? "") ? q.get("from")! : c.starts_on, to = day.test(q.get("to") ?? "") ? q.get("to")! : c.ends_on;
  if (to < from) return NextResponse.json({ error: "The end date is before the start date" }, { status: 400 });
  try {
    const report = await sponsorReport(c, from, to);
    if (q.get("format") !== "pdf") return NextResponse.json(report, { headers: { "Cache-Control": "no-store" } });
    const pdf = await sponsorPdf(report);
    return new NextResponse(new Uint8Array(pdf), { headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="Indiaspora-${c.slug}-report.pdf"`, "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("sponsor report:", e);
    return NextResponse.json({ error: "The report could not be created" }, { status: 500 });
  }
}
