import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

async function isAdmin() {
  const { data: { user } } = await (await createClient()).auth.getUser();
  return !!user?.email && user.email === process.env.ADMIN_EMAIL;
}
const no = () => NextResponse.json({ error: "Unauthorized" }, { status: 401 });

export async function GET() {
  if (!(await isAdmin())) return no();
  const { data, error } = await createAdminClient().from("chat_sessions")
    .select("id,name,email,locale,start_path,created_at,last_at,chat_messages(id,role,content,links,outcome,rating,path,model,ms,created_at)")
    .order("last_at", { ascending: false }).order("created_at", { referencedTable: "chat_messages", ascending: true }).limit(200);
  return error ? NextResponse.json({ error: error.message }, { status: 500 }) : NextResponse.json({ sessions: data });
}

// Deletes one visitor's conversations (data-deletion requests)
export async function DELETE(req: NextRequest) {
  if (!(await isAdmin())) return no();
  const email = req.nextUrl.searchParams.get("email");
  if (!email) return NextResponse.json({ error: "Missing email" }, { status: 400 });
  const { error } = await createAdminClient().from("chat_sessions").delete().eq("email", email);
  return error ? NextResponse.json({ error: error.message }, { status: 500 }) : NextResponse.json({ ok: true });
}
