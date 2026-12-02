"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Mail, Lock, Loader2, Eye, EyeOff } from "lucide-react";
import { useTr } from "@/lib/i18n/client";
import { rich } from "@/lib/i18n/rich";
const LockIcon = Lock;

function LoginForm() {
  const { tr, href } = useTr();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";
  const isGated = !!searchParams.get("redirect") && searchParams.get("redirect") !== "/";
  const [mode, setMode] = useState<"login" | "magic">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const errs: { email?: string; password?: string } = {};
    if (!email.trim()) errs.email = tr("Please enter your email.");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = tr("Please enter a valid email address, e.g. you@example.com.");
    if (mode === "login" && !password) errs.password = tr("Please enter your password.");
    return errs;
  };

  const supabase = createClient();

  const labelStyle: React.CSSProperties = { fontSize: 13, fontWeight: 600, color: "var(--text)" };
  const iconStyle: React.CSSProperties = { position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-2)", pointerEvents: "none" };
  const errStyle: React.CSSProperties = { margin: 0, fontSize: 12, fontWeight: 600, color: "#DC2626" };
  const inputBase: React.CSSProperties = {
    width: "100%", borderRadius: 12, border: "1px solid var(--border-2)", background: "var(--surface-2)",
    color: "var(--text)", fontSize: 14, boxSizing: "border-box",
  };
  const errBorder: React.CSSProperties = { border: "1.5px solid #DC2626" };

  const signInWithGoogle = async () => {
    setError(""); setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${location.origin}/api/auth/callback?next=${redirect}` },
      });
      if (error) throw error;
    } catch (e: unknown) {
      setError((e as { message?: string })?.message || tr("Google sign-in failed"));
      setLoading(false);
    }
  };

  const handle = async () => {
    setError(""); setSuccess("");
    const errs = validate();
    setFieldErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(errs.email ? "login-email" : "login-password")?.focus();
      return;
    }
    setLoading(true);
    try {
      if (mode === "magic") {
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: `${location.origin}/api/auth/callback?next=${redirect}` },
        });
        if (error) throw error;
        setSuccess(tr("Check your inbox. We sent a sign-in link to {email}. It may take a minute to arrive.", { email }));
        return;
      }
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      router.push(redirect);
      router.refresh();
    } catch (e: unknown) {
      const msg = (e as { message?: string })?.message || String(e);
      console.error("Auth error:", e);
      if (msg.includes("fetch") || msg.includes("network") || msg.includes("Failed")) {
        setError(tr("Cannot connect to authentication service. Please check that Supabase env vars are set in Vercel and redeploy."));
      } else {
        setError(msg || tr("Something went wrong"));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "var(--base)",
      // Clear the sticky header (top) and the mobile bottom nav (bottom)
      padding: "96px 16px calc(96px + env(safe-area-inset-bottom, 0px))",
    }}>
      <div style={{
        width: "100%", maxWidth: 420,
        background: "var(--surface)", borderRadius: 24,
        boxShadow: "0 8px 40px rgba(0,0,0,0.08)",
        overflow: "hidden",
      }}>
        {/* Header */}
        <div style={{
          background: "linear-gradient(135deg,var(--sf),var(--in))",
          padding: "36px 36px 28px", textAlign: "center",
        }}>
          <Link href={href("/")} aria-label={tr("Indiaspora home")} style={{ fontSize: 32, textDecoration: "none" }}>🪔</Link>
          <h1 style={{ margin: "12px 0 4px", color: "#1A1410", fontSize: 22, fontWeight: 800, fontFamily: "'Playfair Display',Georgia,serif" }}>
            {isGated ? tr("Members only") : mode === "login" ? tr("Welcome back") : tr("Magic link")}
          </h1>
          <p style={{ margin: "0 0 20px", color: "rgba(26,20,16,0.85)", fontSize: 13 }}>
            {isGated ? tr("Sign in to access the full Indiaspora platform") : tr("Indiaspora · Switzerland's Indian Community Hub")}
          </p>
          {!isGated && (
            <Link href={href("/join")} style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              padding: "9px 22px", borderRadius: 999,
              background: "rgba(255,255,255,0.35)", backdropFilter: "blur(8px)",
              border: "1px solid rgba(26,20,16,0.25)",
              color: "#1A1410", fontSize: 13, fontWeight: 700, textDecoration: "none",
              transition: "background 0.2s",
            }}>
              {tr("New here? Join free →")}
            </Link>
          )}
        </div>

        {/* Gated prompt */}
        {isGated && (
          <div style={{ margin: "20px 24px 0", padding: "12px 16px", borderRadius: 12, background: "rgba(249,115,22,0.07)", border: "1px solid rgba(249,115,22,0.2)", display: "flex", alignItems: "center", gap: 10 }}>
            <LockIcon size={14} aria-hidden style={{ color: "var(--text-2)", flexShrink: 0 }} />
            <p style={{ margin: 0, fontSize: 13, color: "var(--text-2)", lineHeight: 1.5 }}>
              {rich(tr("This page is available to Indiaspora members. Sign in or use a magic link to continue. Don't have an account? <link>Join free →</link>"), { link: (chunk) => <Link href={href("/join")} style={{ color: "var(--text)", fontWeight: 600, textDecoration: "underline" }}>{chunk}</Link> })}
            </p>
          </div>
        )}

        <div style={{ padding: "32px 32px 28px" }}>
          {/* Google Sign-In */}
          <button
            onClick={signInWithGoogle}
            disabled={loading}
            style={{
              width: "100%", padding: "12px 16px", borderRadius: 12, marginBottom: 20,
              border: "1px solid var(--border-2)", background: "var(--surface-2)",
              color: "var(--text)", fontSize: 14, fontWeight: 600, cursor: loading ? "default" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
              transition: "border-color 0.2s",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
              <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
            </svg>
            {tr("Continue with Google")}
          </button>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <div style={{ flex: 1, height: 1, background: "var(--border-2)" }} />
            <span style={{ fontSize: 12, color: "var(--text-2)", whiteSpace: "nowrap" }}>{tr("or sign in with email")}</span>
            <div style={{ flex: 1, height: 1, background: "var(--border-2)" }} />
          </div>

          {/* Mode switcher */}
          <div style={{ display: "flex", gap: 4, background: "var(--surface-2)", borderRadius: 12, padding: 4, marginBottom: 24 }}>
            {(["login", "magic"] as const).map(m => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => { setMode(m); setError(""); setSuccess(""); setFieldErrors({}); }}
                style={{
                  flex: 1, padding: "8px 4px", borderRadius: 9, border: "none", cursor: "pointer",
                  fontSize: 12, fontWeight: 700, transition: "all 0.2s",
                  background: mode === m ? "var(--surface)" : "transparent",
                  color: mode === m ? "var(--text)" : "var(--text-2)",
                  boxShadow: mode === m ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
                }}
              >
                {m === "login" ? tr("Sign In") : tr("Magic Link")}
              </button>
            ))}
          </div>

          <form noValidate onSubmit={e => { e.preventDefault(); handle(); }} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {/* Email */}
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label htmlFor="login-email" style={labelStyle}>{tr("Email")}</label>
              <div style={{ position: "relative" }}>
                <Mail size={15} aria-hidden style={iconStyle} />
                <input
                  id="login-email" type="email" autoComplete="email" value={email}
                  onChange={e => { setEmail(e.target.value); if (fieldErrors.email) setFieldErrors(f => ({ ...f, email: undefined })); }}
                  aria-invalid={!!fieldErrors.email} aria-describedby={fieldErrors.email ? "login-email-err" : undefined}
                  placeholder="you@example.com"
                  style={{ ...inputBase, padding: "12px 14px 12px 40px", ...(fieldErrors.email ? errBorder : {}) }}
                />
              </div>
              {fieldErrors.email && <p id="login-email-err" role="alert" style={errStyle}>{fieldErrors.email}</p>}
            </div>

            {/* Password (not for magic link) */}
            {mode !== "magic" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label htmlFor="login-password" style={labelStyle}>{tr("Password")}</label>
                <div style={{ position: "relative" }}>
                  <Lock size={15} aria-hidden style={iconStyle} />
                  <input
                    id="login-password" type={showPw ? "text" : "password"} autoComplete="current-password" value={password}
                    onChange={e => { setPassword(e.target.value); if (fieldErrors.password) setFieldErrors(f => ({ ...f, password: undefined })); }}
                    aria-invalid={!!fieldErrors.password} aria-describedby={fieldErrors.password ? "login-password-err" : undefined}
                    placeholder={tr("Your password")}
                    style={{ ...inputBase, padding: "12px 40px 12px 40px", ...(fieldErrors.password ? errBorder : {}) }}
                  />
                  <button
                    type="button" onClick={() => setShowPw(v => !v)} aria-label={showPw ? tr("Hide password") : tr("Show password")}
                    style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-2)" }}
                  >
                    {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {fieldErrors.password && <p id="login-password-err" role="alert" style={errStyle}>{fieldErrors.password}</p>}
              </div>
            )}

            {error && (
              <div role="alert" style={{ padding: "10px 14px", borderRadius: 10, background: "rgba(220,38,38,0.08)", border: "1px solid rgba(220,38,38,0.25)", fontSize: 13, color: "#DC2626" }}>
                {error}
              </div>
            )}
            {success && (
              <div role="status" aria-live="polite" style={{ padding: "10px 14px", borderRadius: 10, background: "rgba(5,150,105,0.08)", border: "1px solid rgba(5,150,105,0.3)", fontSize: 13, color: "#047857", fontWeight: 600 }}>
                {success}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                padding: "13px", borderRadius: 12, border: "none", cursor: loading ? "default" : "pointer",
                background: loading ? "var(--surface-2)" : "linear-gradient(135deg,var(--sf),var(--in))",
                color: loading ? "var(--text-2)" : "#1A1410",
                fontSize: 15, fontWeight: 700,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              }}
            >
              {loading && <Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} />}
              {loading ? tr("Please wait…") : mode === "login" ? tr("Sign in") : tr("Send magic link")}
            </button>
          </form>
        </div>

        <div style={{ padding: "0 32px 28px", textAlign: "center", display: "flex", flexDirection: "column", gap: 10 }}>
          <p style={{ margin: 0, fontSize: 13, color: "var(--text-2)" }}>
            {rich(tr("Don't have an account? <link>Join free</link>"), { link: (chunk) => <Link href={href("/join")} style={{ color: "var(--text)", fontWeight: 700, textDecoration: "underline" }}>{chunk}</Link> })}
          </p>
          <Link href={href("/")} style={{ fontSize: 13, color: "var(--text-2)", textDecoration: "underline" }}>
            {tr("← Back to Indiaspora")}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--base)" }} />}>
      <LoginForm />
    </Suspense>
  );
}
