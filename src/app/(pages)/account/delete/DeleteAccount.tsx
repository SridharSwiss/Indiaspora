"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useTr } from "@/lib/i18n/client";

import { rich } from "@/lib/i18n/rich";
export default function DeleteAccount() {
  const { tr, href } = useTr();
  const [email, setEmail] = useState<string | null | undefined>(undefined);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => { createClient().auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null)); }, []);

  const del = async () => {
    if (!confirm(tr("Permanently delete your Indiaspora account and data? This cannot be undone."))) return;
    setBusy(true);
    const r = await fetch("/api/account/delete", { method: "POST" });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    setMsg(r.ok ? { ok: true, text: tr("Your account has been deleted.") } : { ok: false, text: j.error ?? tr("Something went wrong. Please contact us.") });
    if (r.ok) setEmail(null);
  };

  if (email === undefined) return null;
  if (msg?.ok) return <p style={{ color: "#059669", fontWeight: 700 }}>{msg.text}</p>;
  if (!email) return (
    <p style={{ color: "var(--text-2)" }}>
      {rich(tr("<link>Log in</link> to delete your account. Can't log in? Send a deletion request through the <link2>contact form</link2> from the email address on your account."), { link: (chunk) => <a href={href("/login?next=/account/delete")} style={{ color: "var(--in)", fontWeight: 700 }}>{chunk}</a>, link2: (chunk) => <a href={href("/contact")} style={{ color: "var(--in)", fontWeight: 700 }}>{chunk}</a> })}
    </p>
  );
  return (
    <div>
      <p style={{ color: "var(--text-2)", marginBottom: 12 }}>{rich(tr("Signed in as <b/>."), { b: () => <strong>{email}</strong> })}</p>
      <button id="delete-account" onClick={del} disabled={busy}
        style={{ padding: "12px 22px", borderRadius: 10, border: "none", background: "#DC2626", color: "#fff", fontWeight: 700, cursor: busy ? "default" : "pointer", opacity: busy ? 0.7 : 1 }}>
        {busy ? tr("Deleting…") : tr("Delete my account")}
      </button>
      {msg && !msg.ok && <p style={{ color: "#DC2626", marginTop: 10 }}>{msg.text}</p>}
    </div>
  );
}
