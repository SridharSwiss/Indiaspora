import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

// Live footer counter for 2026:
//  - Jan–Oct: estimate (~900 page views a month × 10 months), before any tracking existed
//  - 31 Oct until server counting began: browser-recorded views (page_views)
//  - from then on: server-side count of every page load and in-app navigation, known bots excluded (server_views_daily)
export const dynamic = "force-dynamic";

const ESTIMATED_BEFORE_TRACKING = 9000;

export async function GET() {
  const db = createAdminClient();
  const { data: days } = await db.from("server_views_daily").select("day, views").gte("day", "2026-01-01").lt("day", "2027-01-01").order("day");
  const server = (days ?? []).reduce((n, d) => n + Number(d.views), 0);
  const cutover = days?.[0]?.day ? `${days[0].day}T00:00:00+01:00` : "2027-01-01T00:00:00Z";
  const { count } = await db.from("page_views").select("id", { count: "exact", head: true })
    .gte("created_at", "2026-01-01T00:00:00Z").lt("created_at", cutover);
  const browser = count ?? 0;
  return NextResponse.json(
    { views: ESTIMATED_BEFORE_TRACKING + browser + server, estimated: ESTIMATED_BEFORE_TRACKING, browser, server },
    { headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60" } },
  );
}
