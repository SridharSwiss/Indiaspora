"use client";

import { useEffect, useState } from "react";
import { Send, CheckCircle, Shield } from "lucide-react";
import Link from "next/link";
import { useTr } from "@/lib/i18n/client";

import { rich } from "@/lib/i18n/rich";
const GOLD = "#CEB07A";

const TOPICS = [
  "Pension / Retirement",
  "Education & Schools",
  "Banking & Finance",
  "Healthcare",
  "Immigration & Permits",
  "Housing",
  "Tax & Accounting",
  "Business & Startups",
  "Insurance",
  "Legal Advice",
  "Takedown request (image or logo)",
  "Other",
];

interface Props {
  defaultTopic?: string;
  accent?: string;
  accentRgb?: string;
  compact?: boolean;
}

export default function SeekAdviceForm({ defaultTopic, accent = GOLD, accentRgb = "201,169,110", compact = false }: Props) {
  const { tr, href } = useTr();
  const [form, setForm] = useState({
    name: "", email: "", phone: "", location: "", topic: defaultTopic ?? TOPICS[0], query: "",
  });
  // /advice?topic=takedown pre-selects the takedown topic (used by the Terms and Image credits pages)
  useEffect(() => {
    try {
      if (new URLSearchParams(window.location.search).get("topic") === "takedown") {
        setForm((f) => ({ ...f, topic: "Takedown request (image or logo)" }));
      }
    } catch { /* ignore */ }
  }, []);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errors, setErrors] = useState<Partial<Record<"name" | "email" | "query" | "consent", string>>>({});

  const validate = () => {
    const e: Partial<Record<"name" | "email" | "query" | "consent", string>> = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!form.email.trim()) e.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = "Please enter a valid email address, e.g. you@example.com.";
    if (!form.query.trim()) e.query = "Please describe your question.";
    if (!consent) e.consent = "Please agree to the Privacy Policy so we can reply to you.";
    return e;
  };
  const clearErr = (k: "name" | "email" | "query" | "consent") => setErrors((x) => (x[k] ? { ...x, [k]: undefined } : x));
  const errProps = (k: "name" | "email" | "query", id: string) => ({
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${id}-err` : undefined,
  });
  const ErrMsg = ({ k, id }: { k: "name" | "email" | "query" | "consent"; id: string }) =>
    errors[k] ? <p id={`${id}-err`} role="alert" style={{ margin: "6px 0 0", fontSize: 12, fontWeight: 600, color: "#DC2626", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{tr(errors[k] as string)}</p> : null;

  const field = (id: string) => {
    const bad = !!errors[({ "adv-name": "name", "adv-email": "email", "adv-query": "query" } as Record<string, "name" | "email" | "query">)[id]];
    const restBorder = bad ? "#DC2626" : "var(--border)";
    return {
    style: {
      width: "100%", padding: "11px 14px", borderRadius: 10,
      background: "var(--surface-2)", border: `1px solid ${restBorder}`,
      color: "var(--text)", fontSize: 14,
      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      outline: "none", boxSizing: "border-box" as const,
    },
    onFocus: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      e.currentTarget.style.borderColor = `rgba(${accentRgb},0.5)`;
      e.currentTarget.style.boxShadow = `0 0 0 3px rgba(${accentRgb},0.10)`;
    },
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      e.currentTarget.style.borderColor = restBorder;
      e.currentTarget.style.boxShadow = "none";
    },
    id,
  };
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    const first = (["name", "email", "query", "consent"] as const).find((k) => errs[k]);
    if (first) {
      document.getElementById({ name: "adv-name", email: "adv-email", query: "adv-query", consent: "adv-consent" }[first])?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/inquiries/advice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  const labelStyle: React.CSSProperties = { fontSize: 13, fontWeight: 600, color: "var(--text)", display: "block", marginBottom: 6, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" };

  if (status === "done") {
    return (
      <div role="status" aria-live="polite" style={{
        textAlign: "center", padding: "40px 24px",
        background: `rgba(${accentRgb},0.06)`, borderRadius: 20,
        border: `1px solid rgba(${accentRgb},0.20)`,
      }}>
        <CheckCircle size={40} aria-hidden style={{ color: "#059669", marginBottom: 12 }} />
        <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text)", marginBottom: 8, fontFamily: "'Playfair Display', Georgia, serif" }}>
          {tr("Thank you, your question was sent")}
        </div>
        <p style={{ fontSize: 14, color: "var(--text-2)", margin: 0, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
          {rich(tr("We will reply to <b/>, usually within 48 hours."), { b: () => <strong style={{ color: "var(--text)" }}>{form.email}</strong> })}
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "grid", gridTemplateColumns: compact ? "1fr" : "1fr 1fr", gap: 14 }} className="advice-form-grid">
        <div>
          <label htmlFor="adv-name" style={labelStyle}>{tr("Full name *")}</label>
          <input {...field("adv-name")} type="text" placeholder={tr("Your name")} autoComplete="name" required {...errProps("name", "adv-name")}
            value={form.name} onChange={(e) => { setForm((f) => ({ ...f, name: e.target.value })); clearErr("name"); }} />
          <ErrMsg k="name" id="adv-name" />
        </div>
        <div>
          <label htmlFor="adv-email" style={labelStyle}>{tr("Email address *")}</label>
          <input {...field("adv-email")} type="email" placeholder="you@example.com" autoComplete="email" required {...errProps("email", "adv-email")}
            value={form.email} onChange={(e) => { setForm((f) => ({ ...f, email: e.target.value })); clearErr("email"); }} />
          <ErrMsg k="email" id="adv-email" />
        </div>
        <div>
          <label htmlFor="adv-phone" style={labelStyle}>{tr("Phone (optional)")}</label>
          <input {...field("adv-phone")} type="tel" placeholder="+41 79 …" autoComplete="tel"
            value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
        </div>
        <div>
          <label htmlFor="adv-location" style={labelStyle}>{tr("City / Canton")}</label>
          <input {...field("adv-location")} type="text" placeholder={tr("e.g. Zurich, Basel…")}
            value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} />
        </div>
      </div>

      <div>
        <label htmlFor="adv-topic" style={labelStyle}>{tr("Topic")}</label>
        <select {...field("adv-topic")} value={form.topic}
          onChange={(e) => setForm((f) => ({ ...f, topic: e.target.value }))}>
          {TOPICS.map((t) => <option key={t} value={t}>{tr(t)}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="adv-query" style={labelStyle}>{tr("Your question *")}</label>
        <textarea
          {...field("adv-query") as React.TextareaHTMLAttributes<HTMLTextAreaElement>}
          rows={compact ? 3 : 5} placeholder={tr("Describe your question or situation in as much detail as you're comfortable sharing…")} required
          {...errProps("query", "adv-query")}
          value={form.query} onChange={(e) => { setForm((f) => ({ ...f, query: e.target.value })); clearErr("query"); }}
          style={{ ...field("adv-query").style, resize: "vertical", minHeight: compact ? 80 : 110 }}
        />
        <ErrMsg k="query" id="adv-query" />
      </div>

      {/* Consent & disclaimer */}
      <div style={{
        padding: "14px 16px", borderRadius: 12,
        background: "rgba(201,169,110,0.04)", border: "1px solid rgba(201,169,110,0.15)",
      }}>
        <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <input
            id="adv-consent"
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => { setConsent(e.target.checked); clearErr("consent"); }}
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "adv-consent-err adv-consent-details" : "adv-consent-details"}
            style={{ marginTop: 2, accentColor: accent, width: 18, height: 18, flexShrink: 0, cursor: "pointer" }}
          />
          <div style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.6, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
            <label htmlFor="adv-consent" style={{ cursor: "pointer", color: "var(--text)" }}>
              {rich(tr("I agree to the <link>Privacy Policy</link> and <link2>Terms of Use</link2>. *"), { link: (chunk) => <Link href={href("/privacy")} style={{ color: "var(--text)", textDecoration: "underline" }}>{chunk}</Link>, link2: (chunk) => <Link href={href("/terms")} style={{ color: "var(--text)", textDecoration: "underline" }}>{chunk}</Link> })}</label>
            <details id="adv-consent-details" style={{ marginTop: 4 }}>
              <summary style={{ cursor: "pointer", fontSize: 12, color: "var(--text-2)", textDecoration: "underline" }}>{tr("Details")}</summary>
              <p style={{ margin: "6px 0 0", fontSize: 12 }}>
                {rich(tr("Indiaspora processes your name, email, phone and location only to respond to your enquiry. Your data is not sold to third parties, and you can ask for deletion at any time by emailing <link/>. This service is operated from Switzerland and data is stored securely in the EU/EEA."), { link: () => <a href="mailto:hello@indiaspora.ch" style={{ color: "var(--text)", textDecoration: "underline" }}>hello@indiaspora.ch</a> })}
              </p>
            </details>
            <ErrMsg k="consent" id="adv-consent" />
          </div>
        </div>
      </div>

      <div style={{ padding: "10px 14px", borderRadius: 10, background: "rgba(100,100,120,0.06)", border: "1px solid var(--border)", display: "flex", gap: 10, alignItems: "flex-start" }}>
        <Shield size={14} aria-hidden style={{ color: "var(--text-2)", marginTop: 1, flexShrink: 0 }} />
        <p style={{ fontSize: 12, color: "var(--text-2)", margin: 0, lineHeight: 1.6, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
          <strong style={{ color: "var(--text)" }}>{tr("Disclaimer:")}</strong> {tr("Indiaspora provides community guidance only — not professional legal, financial, medical, or immigration advice. Always consult a licensed professional for important decisions.")}
        </p>
      </div>

      {status === "error" && (
        <div role="alert" style={{ fontSize: 13, color: "#DC2626", fontWeight: 600, padding: "10px 14px", borderRadius: 10, background: "rgba(200,120,128,0.08)", border: "1px solid rgba(200,120,128,0.24)", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
          {tr("Something went wrong and your question was not sent. Please try again, or email us at hello@indiaspora.ch.")}
        </div>
      )}

      <button type="submit" disabled={status === "sending"} className="btn btn-primary" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 8, opacity: status === "sending" ? 0.6 : 1 }}>
        {status === "sending" ? tr("Sending…") : <><Send size={14} /> {tr("Send Enquiry")}</>}
      </button>

      <style>{`@media (max-width: 600px) { .advice-form-grid { grid-template-columns: 1fr !important; } }`}</style>
    </form>
  );
}
