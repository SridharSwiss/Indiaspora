import { NextRequest, NextResponse } from "next/server";
import { siteOrigin } from "@/lib/siteOrigin";
import { getHomeEvents } from "@/lib/homeEvents";
import sitemap from "@/app/sitemap";

// Read-only MCP server (Streamable HTTP transport, stateless JSON responses).
// Public data only: upcoming events, the list of pages, and any page as Markdown.
export const dynamic = "force-dynamic";
const SERVER = { name: "indiaspora", title: "Indiaspora", version: "1.0.0" };
const PROTOCOL = "2025-06-18";

const TOOLS = [
  {
    name: "list_upcoming_events",
    title: "Upcoming Indian community events in Switzerland",
    description: "Upcoming Indian community events in Switzerland (festivals, cultural, spiritual, networking), soonest first, with date, city, organiser and link.",
    inputSchema: { type: "object", properties: { limit: { type: "integer", minimum: 1, maximum: 30, default: 10 }, city: { type: "string", description: "Optional city filter, e.g. Zurich, Geneva, Basel, Bern, Lausanne" } } },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "list_pages",
    title: "List Indiaspora guides and directories",
    description: "All public pages of indiaspora.ch (guides for permits, health insurance, taxes, housing; directories of associations, temples, restaurants, grocery stores; city pages).",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_page",
    title: "Read an Indiaspora page as Markdown",
    description: "Returns a page of indiaspora.ch as Markdown (members-only guides return their open part and FAQ). Pass a path such as /living/permits or /food/grocery. Add a language prefix (/de, /fr, /hi, …) for translations.",
    inputSchema: { type: "object", properties: { path: { type: "string", description: "Site path starting with /" } }, required: ["path"] },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
];

type Rpc = { jsonrpc: "2.0"; id?: string | number | null; method: string; params?: Record<string, unknown> };
const ok = (id: Rpc["id"], result: unknown) => ({ jsonrpc: "2.0", id, result });
const err = (id: Rpc["id"], code: number, message: string) => ({ jsonrpc: "2.0", id, error: { code, message } });
const text = (t: string) => ({ content: [{ type: "text", text: t }] });

async function callTool(req: NextRequest, name: string, args: Record<string, unknown>) {
  const origin = siteOrigin(req);
  if (name === "list_upcoming_events") {
    const limit = Math.min(30, Math.max(1, Number(args.limit) || 10));
    const city = typeof args.city === "string" ? args.city.toLowerCase() : "";
    const events = (await getHomeEvents(60)).filter(e => !city || e.city.toLowerCase().includes(city) || e.location.toLowerCase().includes(city)).slice(0, limit);
    const rows = events.map(e => ({ title: e.title, date: e.date, city: e.city, location: e.location, organiser: e.organiser ?? null, url: e.url || `${origin}/events`, category: e.category }));
    return { ...text(JSON.stringify(rows, null, 2)), structuredContent: { events: rows } };
  }
  if (name === "list_pages") {
    const pages = sitemap().map(e => e.url);
    return { ...text(pages.join("\n")), structuredContent: { pages } };
  }
  if (name === "get_page") {
    const path = typeof args.path === "string" ? args.path : "";
    if (!/^\/[\w\-/.%]*$/.test(path)) return { ...text("Invalid path: use a site path starting with /"), isError: true };
    const r = await fetch(`${origin}/api/md?path=${encodeURIComponent(path)}`, { cache: "no-store" });
    return { ...text(await r.text()), isError: r.status >= 400 };
  }
  return null;
}

async function handle(req: NextRequest, m: Rpc) {
  switch (m.method) {
    case "initialize":
      return ok(m.id, { protocolVersion: PROTOCOL, capabilities: { tools: { listChanged: false } }, serverInfo: SERVER,
        instructions: "Indiaspora is the community hub for Indians in Switzerland. Use list_upcoming_events for events, list_pages to find guides, get_page to read one. English is authoritative for legal/official information." });
    case "ping": return ok(m.id, {});
    case "tools/list": return ok(m.id, { tools: TOOLS });
    case "tools/call": {
      const p = m.params ?? {};
      const res = await callTool(req, String(p.name), (p.arguments as Record<string, unknown>) ?? {});
      return res ? ok(m.id, res) : err(m.id, -32602, `Unknown tool: ${p.name}`);
    }
    default:
      return m.id === undefined ? null : err(m.id, -32601, `Method not found: ${m.method}`);
  }
}

export async function POST(req: NextRequest) {
  let body: Rpc | Rpc[];
  try { body = await req.json(); } catch { return NextResponse.json(err(null, -32700, "Parse error"), { status: 400 }); }
  const list = Array.isArray(body) ? body : [body];
  const out = (await Promise.all(list.map(m => handle(req, m)))).filter(Boolean);
  if (!out.length) return new Response(null, { status: 202 });
  return NextResponse.json(Array.isArray(body) ? out : out[0], { headers: { "Cache-Control": "no-store" } });
}

export function GET() {
  return new Response("This MCP endpoint uses POST (Streamable HTTP, JSON responses).\n", { status: 405, headers: { Allow: "POST" } });
}
