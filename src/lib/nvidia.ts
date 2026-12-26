// Streaming client for NVIDIA's hosted models (OpenAI-compatible chat completions). Server only; needs NVIDIA_API_KEY.
// The preferred model (NVIDIA_MODEL, or the first in the list) gets a head start; if it has not started writing by then,
// more models are asked as well and the first one to start writing is used.
const MODELS = ["nvidia/nemotron-3.5-lightning-30b-a3b", "z-ai/glm-5.3-flash", "minimaxai/minimax-m3.1-flash", "mistralai/mistral-large-4-1t-a52b"];
const API = process.env.NVIDIA_BASE_URL || "https://integrate.api.nvidia.com/v1";

export class ModelError extends Error { constructor(public status: number, message: string) { super(message); } }
export type Msg = { role: "system" | "user" | "assistant"; content: string };
export type Started = { model: string; first: string; next: () => Promise<string | null>; stop: () => void };
export type Opts = { maxTokens: number; temperature: number; headStartMs: number; startMs: number; totalMs: number };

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
      body: JSON.stringify({ model, messages, max_tokens: o.maxTokens, temperature: o.temperature, stream: true }),
      signal: ctl.signal,
    });
    if (!r.ok || !r.body) throw new ModelError(r.status, `${model}: ${r.status} ${(await r.text()).slice(0, 200)}`);
    const reader = r.body.getReader();
    const dec = new TextDecoder();
    let pending = "", raw = "", sent = 0, ended = false;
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
        if (ended) return null;
        const { done, value } = await reader.read();
        if (done) { ended = true; continue; }
        pending += dec.decode(value, { stream: true });
        const lines = pending.split("\n");
        pending = lines.pop() ?? "";
        for (const line of lines) {
          const l = line.trim();
          if (!l.startsWith("data:")) continue;
          const d = l.slice(5).trim();
          if (d === "[DONE]") { ended = true; continue; }
          try { raw += (JSON.parse(d) as { choices?: { delta?: { content?: string | null } }[] }).choices?.[0]?.delta?.content ?? ""; } catch { /* partial keep-alive line */ }
        }
      }
    };
    const first = await next();
    if (first === null) throw new ModelError(502, `${model}: empty answer`);
    clearTimeout(startTimer);
    return { model, first, next, stop };
  } catch (e) {
    const reason = ctl.signal.aborted && ctl.signal.reason instanceof ModelError ? ctl.signal.reason : e;
    stop();
    throw reason;
  }
}

/** Asks the preferred model, then the others if it is slow; resolves with the first one to start writing. */
export async function startFastest(key: string, messages: Msg[], o: Opts): Promise<Started> {
  const first = process.env.NVIDIA_MODEL?.trim() || MODELS[0];
  const tries: Promise<Started>[] = [start(first, key, messages, o)];
  const headStart = await Promise.race([tries[0].then(() => true, () => false), new Promise<false>((r) => setTimeout(() => r(false), o.headStartMs))]);
  if (!headStart) for (const m of MODELS.filter((x) => x !== first).slice(0, 3)) tries.push(start(m, key, messages, o));
  const won = await Promise.any(tries);
  for (const t of tries) t.then((x) => { if (x !== won) x.stop(); }, () => {});
  return won;
}
