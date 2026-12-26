// Drafting bot for Apna Market (server only). Turns a business owner's own words into a structured, friendly listing.
// Provider: Anthropic (ANTHROPIC_API_KEY) or NVIDIA's OpenAI-compatible API (NVIDIA_API_KEY). Without a key, a simple
// rule-based draft is used so submissions never fail. The admin always reviews the draft before it goes live.
import { MARKET_CATEGORIES, MARKET_CITIES, isMarketCategory, type MarketCategory } from "@/lib/market";

export type MarketDraft = {
  category: MarketCategory; tagline: string; description: string; services: string[];
  city: string | null; areas: string | null; languages: string[]; price_note: string | null; model: string;
};
type Input = { name: string; text: string; city?: string | null; languages?: string[] };

const SYSTEM = `You write short, friendly, factual listings for "Apna Market", a free directory of small businesses run by people from the Indian community in Switzerland (home food, handyman, drivers, tutors, beauty, tailoring and similar).
Rules:
- Use ONLY facts in the owner's text. Never invent prices, qualifications, years of experience, reviews, permits or guarantees.
- Plain, warm English; no hype words ("best", "#1", "amazing"); no emojis; no contact details in the text.
- tagline: max 80 characters, what they offer and where.
- description: 2-3 short sentences, max 420 characters.
- services: 2-6 short items, each max 40 characters.
- category: one of ${MARKET_CATEGORIES.map((c) => c.id).join(", ")}.
- city: one of ${MARKET_CITIES.join(", ")} or null. areas: areas they serve if stated, else null.
- languages: languages they mention speaking (English names), else [].
- price_note: only if a price or "free quote" is stated, max 60 characters, else null.
Reply with JSON only: {"category":"","tagline":"","description":"","services":[],"city":null,"areas":null,"languages":[],"price_note":null}`;

function clean(d: Partial<MarketDraft>, input: Input, model: string): MarketDraft {
  const s = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");
  const arr = (v: unknown, max: number, n: number) => (Array.isArray(v) ? v.map((x) => s(x, max)).filter(Boolean).slice(0, n) : []);
  const city = s(d.city, 40);
  return {
    category: isMarketCategory(String(d.category)) ? (d.category as MarketCategory) : guessCategory(input.text),
    tagline: s(d.tagline, 80) || s(input.text, 80),
    description: s(d.description, 420) || s(input.text, 420),
    services: arr(d.services, 40, 6),
    city: (MARKET_CITIES as readonly string[]).includes(city) ? city : input.city ?? null,
    areas: s(d.areas, 120) || null,
    languages: [...new Set([...(input.languages ?? []), ...arr(d.languages, 20, 8)])],
    price_note: s(d.price_note, 60) || null,
    model,
  };
}

const KEYWORDS: [MarketCategory, RegExp][] = [
  ["home-food", /tiffin|food|cook|meal|biryani|sweets|snack|catering|dabba|thali|pickle|bakery|cake/i],
  ["handyman", /handyman|repair|plumb|electric|paint|ikea|assembl|fix|carpent|install/i],
  ["transport", /driver|taxi|airport|transfer|moving|van|transport|chauffeur|pick ?up/i],
  ["beauty", /mehndi|henna|makeup|beauty|threading|hair|nails|bridal/i],
  ["tailoring", /tailor|stitch|alteration|blouse|sewing|embroider/i],
  ["tutoring", /tutor|class|lesson|teach|coaching|math|music|dance class|language/i],
  ["home-help", /nanny|babysit|childcare|elder|care ?giver|cook at home|help at home/i],
  ["cleaning", /clean/i],
  ["events", /decor|photo|video|dj|event|wedding|party|balloon/i],
  ["tech", /computer|laptop|it support|website|phone repair|tech/i],
  ["wellness", /yoga|massage|ayurved|meditation|fitness|therapy/i],
];
const guessCategory = (t: string): MarketCategory => KEYWORDS.find(([, r]) => r.test(t))?.[0] ?? "other";

function parseJson(text: string): Partial<MarketDraft> {
  const m = text.replace(/<think>[\s\S]*?<\/think>/g, "").match(/\{[\s\S]*\}/);
  return m ? JSON.parse(m[0]) : {};
}

export async function draftListing(input: Input): Promise<MarketDraft> {
  const user = `Business name: ${input.name}\nCity given: ${input.city ?? "-"}\nLanguages given: ${(input.languages ?? []).join(", ") || "-"}\nOwner's own words:\n"""${input.text.slice(0, 3000)}"""`;
  try {
    if (process.env.ANTHROPIC_API_KEY) {
      const model = process.env.MARKET_AI_MODEL || "claude-haiku-5-5";
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "content-type": "application/json" },
        body: JSON.stringify({ model, max_tokens: 800, system: SYSTEM, messages: [{ role: "user", content: user }] }),
        signal: AbortSignal.timeout(30000),
      });
      if (r.ok) { const j = await r.json(); return clean(parseJson(j.content?.[0]?.text ?? ""), input, model); }
    }
    if (process.env.NVIDIA_API_KEY) {
      const model = process.env.MARKET_AI_MODEL || process.env.NVIDIA_CHAT_MODEL || "nvidia/nemotron-3.5-super-vl-120b-a12b";
      const r = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.NVIDIA_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ model, max_tokens: 800, temperature: 0.1, ...(/nemotron-3\.5-super/.test(model) ? { reasoning_effort: "none" } : {}), messages: [{ role: "system", content: SYSTEM }, { role: "user", content: user }] }),
        signal: AbortSignal.timeout(30000),
      });
      if (r.ok) { const j = await r.json(); return clean(parseJson(j.choices?.[0]?.message?.content ?? ""), input, model); }
    }
  } catch { /* fall through to the rule-based draft */ }
  return clean({}, input, "rule-based");
}
