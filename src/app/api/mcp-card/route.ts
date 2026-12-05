// MCP Server Card (SEP-1649), served at /.well-known/mcp/server-card.json (rewrite in next.config.ts)
export function GET() {
  const card = {
    $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
    name: "ch.indiaspora/indiaspora",
    title: "Indiaspora",
    version: "1.0.0",
    description: "Read-only access to Indiaspora, the community hub for Indians in Switzerland: upcoming events, guides and directories as Markdown.",
    websiteUrl: "https://www.indiaspora.ch",
    serverInfo: { name: "indiaspora", version: "1.0.0" },
    protocolVersion: "2025-06-18",
    transport: { type: "streamable-http", url: "https://www.indiaspora.ch/api/mcp" },
    remotes: [{ type: "streamable-http", url: "https://www.indiaspora.ch/api/mcp" }],
    capabilities: { tools: { listChanged: false } },
    authentication: { required: false },
    tools: [
      { name: "list_upcoming_events", description: "Upcoming Indian community events in Switzerland" },
      { name: "list_pages", description: "All public guides and directories" },
      { name: "get_page", description: "Any page of indiaspora.ch as Markdown" },
    ],
    contact: { email: "hello@indiaspora.ch" },
  };
  return Response.json(card, { headers: { "Cache-Control": "public, max-age=3600", "Access-Control-Allow-Origin": "*" } });
}
