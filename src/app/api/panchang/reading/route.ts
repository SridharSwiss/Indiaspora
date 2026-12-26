// Kundali reading: POST /api/panchang/reading  { ms, lat, lon, locale }
//   ms = moment of birth in UTC milliseconds, lat/lon = place of birth, locale = site language.
// The chart is recomputed here with the same engine as the page, so nothing the visitor types reaches the model
// as free text. The reading is written by a model on NVIDIA's hosted API (OpenAI-compatible chat completions).
// Needs NVIDIA_API_KEY; without it → 503. NVIDIA_MODEL names the model tried first.
import { NextRequest, NextResponse } from "next/server";
import { birthChart } from "@/lib/panchang/engine";
import { GRAHA, NAKSHATRA, PAKSHA, RASHI, YOGA, tithiName } from "@/lib/panchang/names";
import { LOCALE_INFO, isLocale } from "@/lib/i18n/config";
import { ModelError, startFastest, type Msg, type Started } from "@/lib/nvidia";

export const runtime = "nodejs";
export const maxDuration = 180;

// Best-effort limit per server instance: 5 readings per hour and address.
const WINDOW = 3600_000, LIMIT = 5;
const seen = new Map<string, number[]>();
function allowed(ip: string): boolean {
  const now = Date.now();
  const hits = (seen.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (hits.length >= LIMIT) { seen.set(ip, hits); return false; }
  hits.push(now); seen.set(ip, hits);
  if (seen.size > 5000) for (const [k, v] of seen) if (!v.some((t) => now - t < WINDOW)) seen.delete(k);
  return true;
}

const SYSTEM = `You write a short Jyotish (Vedic astrology) reading for a visitor of a community website for Indians in Switzerland. The birth chart below was calculated astronomically (sidereal zodiac, Lahiri ayanamsa); treat its positions as given and do not recalculate them.

Write what the classical tradition associates with this chart, in a warm, plain and practical voice for an ordinary reader. This is a traditional interpretation for reflection, not a statement of fact, so phrase it that way ("traditionally associated with", "is said to").

Do not predict death, illness, accidents, divorce or financial loss, and give no medical, legal or financial advice. Do not name dates of future events. Do not recommend gemstones, paid remedies or rituals that cost money.

Use exactly these four sections, each starting on its own line with "## " and the short section title only (translated into the language of the reading), followed by one or two short paragraphs:
1. Nature and temperament - from the rising sign, Moon sign and birth star
2. Strengths
3. What to be mindful of
4. The current period - the running Vimshottari mahadasha and what it traditionally favours

About 280 words in total. No other headings, no lists, no bold or other markdown, no text before the first heading, no closing disclaimer.`;

export async function POST(req: NextRequest) {
  let body: { ms?: unknown; lat?: unknown; lon?: unknown; locale?: unknown };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "invalid" }, { status: 400 }); }
  const ms = Number(body.ms), lat = Number(body.lat), lon = Number(body.lon);
  const locale = typeof body.locale === "string" && isLocale(body.locale) ? body.locale : "en";
  const y = new Date(ms).getUTCFullYear();
  if (![ms, lat, lon].every(Number.isFinite) || !(y >= 1800 && y <= 2100) || Math.abs(lat) > 66 || Math.abs(lon) > 180) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  const key = process.env.NVIDIA_API_KEY;
  if (!key) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (!allowed(ip)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const c = birthChart(ms, { id: "birth", name: "birth", lat, lon, tz: "UTC" });
  const now = Date.now();
  const dasha = c.dashas.find((d) => now >= d.start && now < d.end);
  const pos = c.grahas.map((g) => `${GRAHA[g.id][0]}: ${RASHI[g.rashi][0]}, ${NAKSHATRA[g.nakshatra][0]} pada ${g.pada}${g.retro && g.id > 1 && g.id < 7 ? ", retrograde" : ""}`);
  const chart = [
    `Lagna (rising sign): ${RASHI[c.lagnaRashi][0]}`,
    `Moon sign: ${RASHI[c.moonRashi][0]}`,
    `Birth star: ${NAKSHATRA[c.nakshatra][0]}, pada ${c.pada}`,
    `Tithi at birth: ${PAKSHA[c.tithi < 15 ? 0 : 1][0]} ${tithiName(c.tithi)[0]}`,
    `Yoga at birth: ${YOGA[c.yoga][0]}`,
    `Graha positions:`, ...pos.map((s) => `- ${s}`),
    dasha ? `Running Vimshottari mahadasha today: ${GRAHA[dasha.lord][0]}, until ${new Date(dasha.end).getUTCFullYear()}` : `Running Vimshottari mahadasha: outside the 120-year cycle`,
  ].join("\n");
  const language = LOCALE_INFO[locale].english;

  const messages: Msg[] = [
    { role: "system", content: SYSTEM },
    { role: "user", content: `Birth chart:\n${chart}\n\nWrite the whole reading, headings included, in ${language}, in simple everyday words. Use only the script ${language} is normally written in: no words or letters from any other language or script, and no Latin letters unless ${language} is written in them. Write Sanskrit terms the way ${language} readers usually write them.` },
  ];
  let won: Started;
  try {
    won = await startFastest(key, messages, { maxTokens: 4000, temperature: 0.3, headStartMs: 5_000, startMs: 75_000, totalMs: 170_000 });
  } catch (e) {
    const failures: unknown[] = e instanceof AggregateError ? e.errors : [e];
    console.error("panchang reading:", failures.map((x) => (x instanceof Error ? `${x.name}: ${x.message}` : String(x))).join(" | "));
    if (failures.every((x) => x instanceof ModelError && (x.status === 401 || x.status === 403))) return NextResponse.json({ error: "not_configured" }, { status: 503 });
    return failures.some((x) => x instanceof ModelError && x.status === 429)
      ? NextResponse.json({ error: "rate_limited" }, { status: 429 })
      : NextResponse.json({ error: "unavailable" }, { status: 502 });
  }

  const w = won;
  const enc = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    start(c) { c.enqueue(enc.encode(w.first)); },
    async pull(c) {
      try {
        const chunk = await w.next();
        if (chunk === null) { w.stop(); c.close(); } else c.enqueue(enc.encode(chunk));
      } catch (e) {
        console.error("panchang reading:", w.model, e instanceof Error ? `${e.name}: ${e.message}` : String(e));
        w.stop(); c.close(); // the visitor keeps what was written so far
      }
    },
    cancel() { w.stop(); },
  });
  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store, no-transform", "X-Accel-Buffering": "no", "X-Reading-Model": w.model },
  });
}
