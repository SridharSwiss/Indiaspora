import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

// Server configuration check for the admin only: shows which keys are set (never their values)
// and whether the server can actually reach Supabase with the service-role key.
const VARS = [
  "NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY", "SUPABASE_SERVICE_ROLE_KEY",
  "RESEND_API_KEY", "ADMIN_EMAIL", "NEXT_PUBLIC_ADMIN_EMAIL", "NEXT_PUBLIC_SITE_URL",
  "STRIPE_SECRET_KEY", "FIREBASE_SERVICE_ACCOUNT", "ANDROID_SHA256_CERT_FINGERPRINTS", "ANDROID_PACKAGE_NAME", "CAMPAIGN_TEST_EMAILS",
];

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.email || user.email !== process.env.ADMIN_EMAIL) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const set = Object.fromEntries(VARS.map((v) => [v, Boolean(process.env[v] && process.env[v] !== "placeholder")]));
  const { error } = await createAdminClient().from("user_logins").select("id", { head: true, count: "exact" });
  return NextResponse.json({ env: set, service_role_database_access: !error });
}
