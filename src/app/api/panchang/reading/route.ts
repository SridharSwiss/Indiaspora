// Kundali reading: POST /api/panchang/reading  { ms, lat, lon, locale }
//   ms = moment of birth in UTC milliseconds, lat/lon = place of birth, locale = site language.
// The chart is recomputed here with the same engine as the page, so nothing the visitor types reaches the model
// as free text. The reading is written by Claude (Anthropic API). Needs ANTHROPIC_API_KEY; without it → 503.
import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { birthChart } from "@/lib/panchang/engine";
import { GRAHA, NAKSHATRA, PAKSHA, RASHI, YOGA, tithiName } from "@/lib/panchang/names";
import { LOCALE_INFO, isLocale } from "@/lib/i18n/config";

export const runtime = "nodejs";
export const maxDuration = 60;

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

Use exactly these four sections, each starting on its own line with "## " and the section title, followed by one or two short paragraphs:
1. Nature and temperament (rising sign, Moon sign and birth star)
2. Strengths
3. What to be mindful of
4. The current period (the running Vimshottari mahadasha and what it traditionally favours)

About 350 words in total. No other headings, no lists, no bold, no closing disclaimer.`;

export async function POST(req: NextRequest) {
  let body: { ms?: unknown; lat?: unknown; lon?: unknown; locale?: unknown };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "invalid" }, { status: 400 }); }
  const ms = Number(body.ms), lat = Number(body.lat), lon = Number(body.lon);
  const locale = typeof body.locale === "string" && isLocale(body.locale) ? body.locale : "en";
  const y = new Date(ms).getUTCFullYear();
  if (![ms, lat, lon].every(Number.isFinite) || !(y >= 1800 && y <= 2100) || Math.abs(lat) > 66 || Math.abs(lon) > 180) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  if (!process.env.ANTHROPIC_API_KEY) return NextResponse.json({ error: "not_configured" }, { status: 503 });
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

  try {
    const client = new Anthropic();
    const response = await client.beta.messages.stream({
      model: "claude-opus-5-5",
      max_tokens: 8000,
      betas: ["server-side-fallback-2026-07-01"],
      // On a safety decline the API re-runs the request on a fallback model inside the same call.
      ...({ fallbacks: "default" } as object),
      output_config: { effort: "low" },
      system: SYSTEM,
      messages: [{ role: "user", content: `Birth chart:\n${chart}\n\nWrite the reading in ${language}. Write Sanskrit terms the way ${language} readers usually write them.` }],
    }).finalMessage();
    if (response.stop_reason === "refusal") return NextResponse.json({ error: "unavailable" }, { status: 502 });
    const text = response.content.map((b) => (b.type === "text" ? b.text : "")).join("").trim();
    if (!text) return NextResponse.json({ error: "unavailable" }, { status: 502 });
    return NextResponse.json({ reading: text, model: response.model }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
    if (e instanceof Anthropic.AuthenticationError) return NextResponse.json({ error: "not_configured" }, { status: 503 });
    if (e instanceof Anthropic.APIError) { console.error("panchang reading:", e.status, e.message); return NextResponse.json({ error: "unavailable" }, { status: 502 }); }
    console.error("panchang reading:", e);
    return NextResponse.json({ error: "unavailable" }, { status: 502 });
  }
}
