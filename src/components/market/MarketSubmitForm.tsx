"use client";

import { useState } from "react";
import Link from "next/link";
import { useTr } from "@/lib/i18n/client";
import { MARKET_CITIES, MARKET_LANGUAGES } from "@/lib/market";

export default function MarketSubmitForm({ whatsappNumber }: { whatsappNumber: string }) {
  const { tr, href } = useTr();
  const [langs, setLangs] = useState<string[]>([]);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(""); setState("sending");
    const fd = new FormData(e.currentTarget);
    fd.set("languages", langs.join(","));
    const r = await fetch("/api/market/submit", { method: "POST", body: fd }).catch(() => null);
    if (r?.ok) { setState("done"); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    setState("idle");
    setError((await r?.json().catch(() => null))?.error ?? tr("Something went wrong. Please try again."));
  };

  if (state === "done") return (
    <div className="rounded-3xl p-8 text-center" style={{ background: "var(--surface)", border: "1px solid var(--border-2)" }}>
      <p className="text-5xl" aria-hidden>🎉</p>
      <h2 className="text-2xl font-bold mt-3" style={{ color: "var(--text)" }}>{tr("Thank you! Your listing is in.")}</h2>
      <p className="mt-2" style={{ color: "var(--text-2)" }}>{tr("We check every listing by hand, usually within two days. You will hear from us if we need anything.")}</p>
      <Link href={href("/community/market")} className="inline-flex mt-5 px-5 items-center rounded-full font-bold text-white" style={{ minHeight: 46, background: "linear-gradient(135deg,#f97316,#db2777)" }}>{tr("Browse Apna Market")}</Link>
    </div>
  );

  const field = "w-full px-4 text-base rounded-2xl";
  const fs = { background: "var(--surface)", border: "1px solid var(--border-2)", color: "var(--text)", minHeight: 50 } as const;
  const label = "block text-sm font-bold mb-1.5";

  return (
    <form onSubmit={submit} className="space-y-6" noValidate>
      {whatsappNumber && (
        <p className="rounded-2xl p-4 text-sm" style={{ background: "rgba(37,211,102,0.10)", border: "1px solid rgba(37,211,102,0.35)", color: "var(--text)" }}>
          {tr("Prefer WhatsApp? Send your business name, what you offer, your city and a photo to")} <a href={`https://wa.me/${whatsappNumber}`} className="font-bold underline">+{whatsappNumber}</a>
        </p>
      )}
      <div>
        <label htmlFor="ms-name" className={label} style={{ color: "var(--text)" }}>{tr("Business or your name")} *</label>
        <input id="ms-name" name="name" required maxLength={80} className={field} style={fs} placeholder={tr("e.g. Priya's Tiffin Kitchen")} />
      </div>
      <div>
        <label htmlFor="ms-text" className={label} style={{ color: "var(--text)" }}>{tr("What do you offer? Write it in your own words")} *</label>
        <textarea id="ms-text" name="text" required minLength={30} maxLength={3000} rows={6} className={field + " py-3"} style={{ ...fs, minHeight: 150 }}
          placeholder={tr("What you make or do, where you deliver or travel, prices if you like, and anything special. Our assistant will tidy it up.")} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="ms-city" className={label} style={{ color: "var(--text)" }}>{tr("City")}</label>
          <select id="ms-city" name="city" className={field} style={fs} defaultValue="">
            <option value="">{tr("Choose…")}</option>
            {MARKET_CITIES.map((c) => <option key={c} value={c}>{c === "Other" ? tr("Other") : c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="ms-photo" className={label} style={{ color: "var(--text)" }}>{tr("Photo (optional)")}</label>
          <input id="ms-photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" className="w-full text-sm py-3" style={{ color: "var(--text-2)" }} />
        </div>
      </div>
      <fieldset>
        <legend className={label} style={{ color: "var(--text)" }}>{tr("Languages you speak")}</legend>
        <div className="flex flex-wrap gap-2">
          {MARKET_LANGUAGES.map((l) => {
            const on = langs.includes(l);
            return <button key={l} type="button" aria-pressed={on} onClick={() => setLangs((x) => (on ? x.filter((y) => y !== l) : [...x, l]))}
              className="px-3.5 rounded-full text-sm font-semibold" style={{ minHeight: 40, background: on ? "var(--text)" : "var(--surface)", color: on ? "var(--bg)" : "var(--text)", border: "1px solid var(--border-2)" }}>{tr(l)}</button>;
          })}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="ms-wa" className={label} style={{ color: "var(--text)" }}>WhatsApp</label>
          <input id="ms-wa" name="whatsapp" type="tel" inputMode="tel" className={field} style={fs} placeholder="+41 79 123 45 67" />
        </div>
        <div>
          <label htmlFor="ms-phone" className={label} style={{ color: "var(--text)" }}>{tr("Phone (optional)")}</label>
          <input id="ms-phone" name="phone" type="tel" inputMode="tel" className={field} style={fs} />
        </div>
        <div>
          <label htmlFor="ms-email" className={label} style={{ color: "var(--text)" }}>{tr("Email (optional)")}</label>
          <input id="ms-email" name="email" type="email" className={field} style={fs} />
        </div>
        <div>
          <label htmlFor="ms-web" className={label} style={{ color: "var(--text)" }}>{tr("Website (optional)")}</label>
          <input id="ms-web" name="website" type="url" className={field} style={fs} placeholder="https://" />
        </div>
      </div>
      <div aria-hidden style={{ position: "absolute", left: "-9999px" }}><input name="company_website" tabIndex={-1} autoComplete="off" /></div>
      <label className="flex gap-3 items-start text-sm" style={{ color: "var(--text-2)" }}>
        <input type="checkbox" name="consent" required className="mt-1 w-5 h-5 shrink-0" />
        <span>{tr("I agree that Indiaspora publishes this listing, including the contact details I entered, on Apna Market for six months.")} *</span>
      </label>
      <label className="flex gap-3 items-start text-sm" style={{ color: "var(--text-2)" }}>
        <input type="checkbox" name="permits" className="mt-1 w-5 h-5 shrink-0" />
        <span>{tr("I have any registration or permit my service needs (for example, food sold from home or paid passenger transport).")}</span>
      </label>
      {error && <p role="alert" className="text-sm font-semibold" style={{ color: "#b91c1c" }}>{error}</p>}
      <button type="submit" disabled={state === "sending"} className="w-full sm:w-auto px-8 rounded-full font-bold text-white text-base"
        style={{ minHeight: 52, background: "linear-gradient(135deg,#f97316,#db2777)", opacity: state === "sending" ? 0.7 : 1 }}>
        {state === "sending" ? tr("Sending… our assistant is writing your listing") : tr("Submit my listing")}
      </button>
    </form>
  );
}
