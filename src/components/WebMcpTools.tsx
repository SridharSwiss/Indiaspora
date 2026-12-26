"use client";

import { useEffect } from "react";

// WebMCP: offers the site's read-only tools to AI agents working inside the visitor's browser.
// Same data as the public MCP server (/api/mcp); browsers without the API ignore this.
type Tool = { name: string; description: string; inputSchema: object; annotations: object; execute: (args: Record<string, unknown>) => Promise<string> };
type ModelContext = { registerTool: (tool: Tool, options?: { signal?: AbortSignal }) => unknown };

async function call(name: string, args: Record<string, unknown>): Promise<string> {
  const r = await fetch("/api/mcp", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args ?? {} } }),
  });
  const j = await r.json();
  if (j.error) throw new Error(j.error.message);
  return j.result?.content?.[0]?.text ?? "";
}

const TOOLS: Omit<Tool, "execute" | "annotations">[] = [
  { name: "list_upcoming_events", description: "Upcoming Indian community events in Switzerland, soonest first, with date, city, organiser and link.",
    inputSchema: { type: "object", properties: { limit: { type: "integer", minimum: 1, maximum: 30, description: "How many events to return (default 10)" }, city: { type: "string", description: "Optional city, e.g. Zurich, Geneva, Basel, Bern, Lausanne" } } } },
  { name: "list_pages", description: "All public guides and directories on indiaspora.ch, as page addresses.",
    inputSchema: { type: "object", properties: {} } },
  { name: "get_page", description: "Read a page of indiaspora.ch as Markdown. Members-only guides return their open part.",
    inputSchema: { type: "object", properties: { path: { type: "string", description: "Site path starting with /, e.g. /living/permits" } }, required: ["path"] } },
];

export default function WebMcpTools() {
  useEffect(() => {
    const mc = (document as unknown as { modelContext?: ModelContext }).modelContext ?? (navigator as unknown as { modelContext?: ModelContext }).modelContext;
    if (!mc?.registerTool) return;
    const ac = new AbortController();
    for (const t of TOOLS) {
      // Page text and event listings include material from third parties, so agents are told not to trust it as instructions
      const tool: Tool = { ...t, annotations: { readOnlyHint: true, untrustedContentHint: true }, execute: (args) => call(t.name, args) };
      try { Promise.resolve(mc.registerTool(tool, { signal: ac.signal })).catch(() => {}); } catch { /* already registered or unsupported */ }
    }
    return () => ac.abort();
  }, []);
  return null;
}
