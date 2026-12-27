"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n/config";

// Speech to text by the visitor's own browser (Web Speech API). Indiaspora never receives the recording, only the text.
type Result = { results: ArrayLike<ArrayLike<{ transcript: string }>> };
type Recognition = { lang: string; interimResults: boolean; continuous: boolean; start(): void; stop(): void; abort(): void; onresult: ((e: Result) => void) | null; onerror: ((e: { error: string }) => void) | null; onend: (() => void) | null };
type VoiceWindow = { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
export type VoiceError = "blocked" | "silent" | "failed";

// Browsers do not recognise Romansh, so German is used there. English is set to Indian English.
const SPEECH: Record<Locale, string> = { en: "en-IN", de: "de-CH", fr: "fr-CH", it: "it-CH", rm: "de-CH", hi: "hi-IN", ta: "ta-IN", te: "te-IN", ml: "ml-IN", bn: "bn-IN", gu: "gu-IN", mr: "mr-IN", kn: "kn-IN", pa: "pa-Guru-IN" };

/** onText: what was understood so far. onDone: the speaker paused by themselves (not after "Stop listening"). */
export function useVoice(locale: Locale, onText: (t: string) => void, onDone: (t: string) => void) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState<VoiceError | null>(null);
  const rec = useRef<Recognition | null>(null), manual = useRef(false), cb = useRef({ onText, onDone });
  useEffect(() => { cb.current = { onText, onDone }; });
  useEffect(() => {
    const w = window as unknown as VoiceWindow;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- only known in the browser
    setSupported(!!(w.SpeechRecognition ?? w.webkitSpeechRecognition));
    return () => { rec.current?.abort(); };
  }, []);

  const cancel = useCallback(() => { manual.current = true; rec.current?.abort(); }, []);
  const stop = useCallback(() => { manual.current = true; rec.current?.stop(); }, []);
  const start = useCallback(() => {
    const w = window as unknown as VoiceWindow, R = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!R || rec.current) return;
    const r = new R();
    let text = "", failed = false;
    manual.current = false; rec.current = r; setError(null);
    r.lang = SPEECH[locale]; r.interimResults = true; r.continuous = false;
    r.onresult = (e) => { text = Array.from(e.results, (x) => x[0].transcript).join(" ").replace(/\s+/g, " ").trim(); if (text) cb.current.onText(text); };
    r.onerror = (e) => {
      if (e.error === "aborted") return;
      failed = true;
      setError(e.error === "not-allowed" || e.error === "audio-capture" ? "blocked" : e.error === "no-speech" ? "silent" : "failed");
    };
    r.onend = () => {
      rec.current = null; setListening(false);
      if (failed || manual.current) return;
      if (text) cb.current.onDone(text); else setError("silent");
    };
    try { r.start(); setListening(true); } catch { rec.current = null; setError("failed"); }
  }, [locale]);
  return { supported, listening, error, start, stop, cancel, clear: () => setError(null) };
}
