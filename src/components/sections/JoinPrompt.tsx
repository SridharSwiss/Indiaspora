"use client";

import { useState } from "react";
import Link from "next/link";
import { useTr } from "@/lib/i18n/client";
import { ArrowRight, CalendarDays, ShoppingBasket, Compass, BookOpen, CheckCircle2 } from "lucide-react";

import { rich } from "@/lib/i18n/rich";
const TOP_LINKS = [
  { href: "/events", label: "Upcoming events", desc: "Festivals, cultural evenings and meetups", icon: CalendarDays },
  { href: "/food/grocery", label: "Indian grocery stores", desc: "Shops by city, plus online delivery", icon: ShoppingBasket },
  { href: "/living", label: "Living in Switzerland", desc: "Permits, insurance, taxes, housing", icon: Compass },
  { href: "/living/indian-passport-renewal-switzerland", label: "Passport renewal", desc: "Documents, fees and where to apply", icon: BookOpen },
];

const BENEFITS = [
  "A weekly email digest of what's new",
  "Upcoming Indian community events near you",
  "New and updated practical guides",
];

export default function JoinPrompt() {
  const { tr, href: lhref } = useTr();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!consent) {
      setError(tr("Please tick the box to agree to receive the newsletter."));
      return;
    }
    setState("loading");
    setError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || tr("Something went wrong"));
      }
      setState("done");
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : tr("Something went wrong. Please try again."));
    }
  }

  return (
    <section aria-labelledby="join-prompt-title" style={{ padding: "clamp(40px,5vw,72px) 0", background: "var(--bg)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2" style={{ alignItems: "start" }}>
          {/* Newsletter */}
          <div className="card" style={{ padding: "clamp(24px,4vw,40px)", borderColor: "rgba(201,169,110,0.25)" }}>
            <h2 id="join-prompt-title" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(1.6rem,3vw,2.1rem)", fontWeight: 700, color: "var(--text)", margin: "0 0 10px" }}>
              {tr("Get the weekly digest")}
            </h2>
            <p style={{ color: "var(--text-2)", fontSize: 15, lineHeight: 1.7, margin: "0 0 16px" }}>
              {tr("Free, one email a week. Unsubscribe any time.")}
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 22px", display: "grid", gap: 8 }}>
              {BENEFITS.map((b) => (
                <li key={b} style={{ display: "flex", gap: 10, alignItems: "flex-start", color: "var(--text)", fontSize: 14 }}>
                  <CheckCircle2 aria-hidden style={{ width: 18, height: 18, color: "var(--sf)", flexShrink: 0, marginTop: 1 }} />
                  {tr(b)}
                </li>
              ))}
            </ul>

            {state === "done" ? (
              <p role="status" style={{ color: "var(--text)", fontWeight: 600, fontSize: 15 }}>
                {tr("Thanks, you're subscribed. Look out for the next digest in your inbox.")}
              </p>
            ) : (
              <form onSubmit={submit} noValidate>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <label htmlFor="home-newsletter-email" className="sr-only">{tr("Email address")}</label>
                  <input
                    id="home-newsletter-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      flex: "1 1 220px", minWidth: 0, padding: "12px 14px", borderRadius: 10,
                      border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text)", fontSize: 15,
                    }}
                  />
                  <button type="submit" className="btn btn-primary" disabled={state === "loading"}>
                    {state === "loading" ? tr("Subscribing…") : tr("Subscribe")}
                  </button>
                </div>
                <label style={{ display: "flex", gap: 8, alignItems: "flex-start", marginTop: 12, fontSize: 13, color: "var(--text-2)", cursor: "pointer" }}>
                  <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} style={{ marginTop: 3 }} />
                  {tr("I agree to receive the weekly Indiaspora newsletter. It may contain clearly marked advertising. I can unsubscribe at any time.")}
                </label>
                {error && <p role="alert" style={{ color: "#c0392b", fontSize: 13, marginTop: 8 }}>{error}</p>}
              </form>
            )}
            <p style={{ fontSize: 13, color: "var(--text-2)", marginTop: 18 }}>
              {rich(tr("Want a free account too? <link>Join free</link>"), { link: (chunk) => <Link href={lhref("/join")} style={{ color: "var(--text)", fontWeight: 600, textDecoration: "underline" }}>{chunk}</Link> })}
            </p>
          </div>

          {/* Top content */}
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(1.4rem,2.6vw,1.8rem)", fontWeight: 700, color: "var(--text)", margin: "0 0 16px" }}>
              {tr("Most-used pages")}
            </h2>
            <div style={{ display: "grid", gap: 12 }}>
              {TOP_LINKS.map(({ href, label, desc, icon: Icon }) => (
                <Link
                  key={href}
                  href={lhref(href)}
                  className="card"
                  style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 18px", textDecoration: "none" }}
                >
                  <Icon aria-hidden style={{ width: 22, height: 22, color: "var(--sf)", flexShrink: 0 }} />
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ display: "block", color: "var(--text)", fontWeight: 700, fontSize: 15 }}>{tr(label)}</span>
                    <span style={{ display: "block", color: "var(--text-2)", fontSize: 13 }}>{tr(desc)}</span>
                  </span>
                  <ArrowRight aria-hidden style={{ width: 16, height: 16, color: "var(--text-2)" }} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
