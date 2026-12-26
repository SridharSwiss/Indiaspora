import "server-only"; // the build fails if this file is ever pulled into browser code
// Streaming client for NVIDIA's hosted models (OpenAI-compatible chat completions). Server only; needs NVIDIA_API_KEY.
// Which hosted model is quick, busy or withdrawn changes often, so the client remembers how each one behaved: the default
// is asked first, a stand-in joins after a short head start (or at once if one fails), and the first to write is used.
// Default: Nemotron 3.5 Super. NVIDIA_CHAT_MODEL, if set, replaces it.
const MODELS = ["nvidia/nemotron-3.5-super-vl-120b-a12b", "qwen/qwen4-35b-a3b", "z-ai/glm-5.3-flash", "minimaxai/minimax-m3.1-flash"];
// Reasoning models answer directly: with reasoning on, the answer starts late or the allowance is used up before it
const DIRECT = /^(qwen|nvidia\/nemotron|z-ai)\//;
// Nemotron Super has a switch of its own; with the general one it kept reasoning for seconds before each answer
const SUPER = /nemotron-3\.5-super/;
const API = process.env.NVIDIA_BASE_URL || "https://integrate.api.nvidia.com/v1";

export class ModelError extends Error { constructor(public status: number, message: string) { super(message); } }
export type Msg = { role: "system" | "user" | "assistant"; content: string };
export type Started = { model: string; first: string; next: () => Promise<string | null>; stop: () => void };
export type Opts = { maxTokens: number; temperature: number; headStartMs: number; startMs: number; totalMs: number; deadlineMs?: number };

// Opens a streamed completion and resolves once the model has produced its first visible text.
async function start(model: string, key: string, messages: Msg[], o: Opts): Promise<Started> {
  const ctl = new AbortController();
  const startTimer = setTimeout(() => ctl.abort(new ModelError(504, `${model}: did not start in time`)), o.startMs);
  const totalTimer = setTimeout(() => ctl.abort(new ModelError(504, `${model}: took too long`)), o.totalMs);
  const stop = () => { clearTimeout(startTimer); clearTimeout(totalTimer); ctl.abort(); };
  try {
    const r = await fetch(`${API}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "text/event-stream", Authorization: `Bearer ${key}` },
      body: JSON.stringify({ model, messages, max_tokens: o.maxTokens, temperature: o.temperature, stream: true, ...(SUPER.test(model) ? { reasoning_effort: "none" } : DIRECT.test(model) ? { chat_template_kwargs: { enable_thinking: false } } : {}) }),
      signal: ctl.signal,
    });
    if (!r.ok || !r.body) throw new ModelError(r.status, `${model}: ${r.status} ${(await r.text()).slice(0, 200)}`);
    const reader = r.body.getReader();
    const dec = new TextDecoder();
    let pending = "", raw = "", notes = "", sample = "", sent = 0, ended = false;
    // Reasoning models may wrap their notes in <think> tags; only the answer is passed on.
    const visible = () => {
      let t = raw.replace(/<think>[\s\S]*?<\/think>/g, "");
      const open = t.indexOf("<think>");
      if (open >= 0) t = t.slice(0, open);
      const lt = t.lastIndexOf("<");
      if (lt >= 0 && "<think>".startsWith(t.slice(lt))) t = t.slice(0, lt);
      return t.trimStart();
    };
    const next = async (): Promise<string | null> => {
      for (;;) {
        const t = visible();
        if (t.length > sent) { const out = t.slice(sent); sent = t.length; return out; }
        // Asked to answer directly, some servers still file the answer under "reasoning"
        if (ended && !raw && notes && DIRECT.test(model)) { raw = notes; notes = ""; continue; }
        if (ended) return null;
        const { done, value } = await reader.read();
        if (done) { ended = true; if (!pending.trim()) continue; }
        if (done) pending += "\n"; else pending += dec.decode(value, { stream: true });
        if (sample.length < 300) sample += pending.slice(0, 300);
        const lines = pending.split("\n");
        pending = lines.pop() ?? "";
        for (const line of lines) {
          const l = line.trim();
          if (!l.startsWith("data:")) continue;
          const d = l.slice(5).trim();
          if (d === "[DONE]") { ended = true; continue; }
          try {
            const delta = (JSON.parse(d) as { choices?: { delta?: { content?: string | null; reasoning_content?: string | null; reasoning?: string | null } }[] }).choices?.[0]?.delta;
            raw += delta?.content ?? "";
            notes += delta?.reasoning_content ?? delta?.reasoning ?? "";
          } catch { /* partial keep-alive line */ }
        }
      }
    };
    const first = await next();
    if (first === null) throw new ModelError(502, `${model}: empty answer, received: ${sample.replace(/\s+/g, " ").slice(0, 300)}`);
    clearTimeout(startTimer);
    if (notes) console.info(`nvidia: ${model} wrote ${notes.length} characters of reasoning first`);
    return { model, first, next, stop };
  } catch (e) {
    const reason = ctl.signal.aborted && ctl.signal.reason instanceof ModelError ? ctl.signal.reason : e;
    stop();
    throw reason;
  }
}

const seen = new Map<string, { ms: number; downUntil: number; okAt?: number }>();
// While the service as a whole is down, visitors wait only briefly; the first model to answer again ends this
let failedAt = 0;
export const struggling = () => Date.now() - failedAt < 180_000 && ![...seen.values()].some((v) => v.okAt && Date.now() - v.okAt < 300_000 && v.downUntil < Date.now());
function note(model: string, ms: number | null, status = 0) {
  const old = seen.get(model);
  if (ms !== null) { failedAt = 0; seen.set(model, { ms: old?.ms ? old.ms * 0.6 + ms * 0.4 : ms, downUntil: 0, okAt: Date.now() }); return; }
  // A model that worked minutes ago is not rested because one request got stuck
  if (!status || status === 504 || status === 502) { if (old?.okAt && Date.now() - old.okAt < 600_000) { seen.set(model, { ...old, ms: old.ms * 1.8 + 400 }); return; } }
  const pause = status === 404 || status === 410 || status === 400 ? 6 * 3600_000 : status === 429 ? 20_000 : 120_000;
  seen.set(model, { ms: Math.max(old?.ms ?? 0, 6000), downUntil: Date.now() + pause });
}
function order(): string[] {
  const preferred = process.env.NVIDIA_CHAT_MODEL?.trim();
  const all = [...new Set([...(preferred ? [preferred] : []), ...MODELS, ...RESERVES.filter((m) => seen.get(m)?.okAt)])];
  const now = Date.now();
  const up = all.filter((m) => (seen.get(m)?.downUntil ?? 0) < now);
  // The default model always comes first; the others only stand in while it is down, quickest first
  const rank = (m: string) => (m === (preferred || MODELS[0]) ? 0 : 1);
  // Models without a measurement keep their place in the list
  return (up.length ? up : all).map((m, i) => ({ m, k: seen.get(m)?.ms ?? 900 + i * 150 })).sort((a, b) => rank(a.m) - rank(b.m) || a.k - b.k).map((x) => x.m);
}

// While nothing answers, a one-word question to every candidate finds out which hosted model works at the moment.
const RESERVES = ["moonshotai/kimi-k3.1-pro", "nvidia/nemotron-3.5-bolt-e4b"];
let probedAt = 0;
/** Finds out which models are awake; also called when a chat starts, so the first question goes to a quick one. */
export async function probe(key: string, every = 120_000) {
  if (Date.now() - probedAt < every) return;
  probedAt = Date.now();
  const report = await Promise.all([...MODELS, ...RESERVES].map(async (m) => {
    const t = Date.now();
    try {
      const s = await start(m, key, [{ role: "user", content: "Reply with the word yes." }], { maxTokens: 60, temperature: 0, headStartMs: 0, startMs: 20_000, totalMs: 22_000 });
      s.stop(); note(m, Date.now() - t);
      return `${m} ${Date.now() - t} ms`;
    } catch (e) { note(m, null, e instanceof ModelError ? e.status : 0); return `${m} ${e instanceof Error ? e.message.replace(m, "").slice(0, 160) : "failed"}`; }
  }));
  console.info(`nvidia check: ${report.join(" | ")}`);
}

/** Resolves with the first model to start writing. A new model joins every `headStartMs`, or at once when one fails. */
export function startFastest(key: string, messages: Msg[], o: Opts): Promise<Started> {
  // Single requests sometimes get stuck, so the quickest model is asked again before slower ones are tried.
  // Right after a restart nothing is measured yet: then the usual first choice is the one that is repeated.
  const [best, ...others] = order();
  const main = seen.get(best)?.okAt || !order().includes(MODELS[0]) ? best : MODELS[0];
  const queue = [...(best === main ? [] : [best]), main, main, ...others.filter((m) => m !== main).slice(0, 1), main];
  return new Promise((resolve, reject) => {
    const errors: unknown[] = [];
    const began = Date.now();
    let running = 0, done = false, timer: ReturnType<typeof setTimeout> | undefined;
    const launch = () => {
      clearTimeout(timer);
      const model = queue.shift();
      if (!model || done) return;
      const t = Date.now();
      running++;
      start(model, key, messages, o).then((s) => {
        note(model, Date.now() - t);
        if (done) { s.stop(); return; }
        done = true; clearTimeout(timer);
        console.info(`nvidia: ${model} started in ${Date.now() - t} ms (${Date.now() - began} ms in all)`);
        resolve(s);
      }, (e) => {
        note(model, null, e instanceof ModelError ? e.status : 0);
        errors.push(e); running--;
        if (done) return;
        if (queue.length) launch();
        else if (!running) { done = true; failedAt = Date.now(); reject(new AggregateError(errors)); }
      });
      if (queue.length) timer = setTimeout(launch, o.headStartMs);
    };
    if (o.deadlineMs) setTimeout(() => { if (!done) { done = true; clearTimeout(timer); failedAt = Date.now(); void probe(key); errors.push(new ModelError(504, "no model started in time")); reject(new AggregateError(errors)); } }, o.deadlineMs);
    launch();
  });
}
