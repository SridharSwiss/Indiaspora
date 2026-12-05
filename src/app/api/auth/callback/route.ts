import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { parseUA } from "@/lib/ua";
import { siteOrigin } from "@/lib/siteOrigin";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const origin = siteOrigin(request);
  const code = searchParams.get("code");
  const rawNext = searchParams.get("next") ?? "/";
  // Only same-site paths (blocks open redirects such as next=//evil.com)
  const next = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { device, browser, os } = parseUA(request.headers.get("user-agent"));
          await createAdminClient().from("user_logins").insert({
            user_id: user.id, email: user.email ?? null,
            provider: (user.app_metadata?.provider as string | undefined) ?? null,
            country: request.headers.get("x-vercel-ip-country"), device, browser, os,
          });
        }
      } catch { /* logging must never block login */ }
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
}
