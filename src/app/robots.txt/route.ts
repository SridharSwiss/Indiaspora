// robots.txt as a route (MetadataRoute.Robots cannot express Content-Signal).
// Content-Signal (contentsignals.org): search and AI answers that cite us are welcome; training is not.
const BODY = `# Indiaspora — https://www.indiaspora.ch
User-Agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /
Disallow: /gated-preview
Disallow: /admin
Disallow: /api/
Disallow: /go/
Disallow: /login
Disallow: /unsubscribe
Disallow: /account/

Sitemap: https://www.indiaspora.ch/sitemap.xml
# Agent resources: https://www.indiaspora.ch/llms.txt · MCP: https://www.indiaspora.ch/.well-known/mcp/server-card.json
`;

export function GET() {
  return new Response(BODY, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
