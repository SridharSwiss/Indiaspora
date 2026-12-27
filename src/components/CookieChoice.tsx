"use client";
import { useTr } from "@/lib/i18n/client";

/** Lets visitors change or withdraw their cookie choice at any time. */
export default function CookieChoice() {
  const { tr } = useTr();
  return <button type="button" onClick={() => window.dispatchEvent(new Event("indiaspora:consent-open"))} style={{ marginTop: 12, minHeight: 44, padding: "9px 18px", borderRadius: 999, border: "1px solid var(--border-2)", background: "var(--surface)", color: "var(--text)", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>{tr("Change my cookie choice")}</button>;
}
