import type { NextRequest } from "next/server";

/**
 * Public origin of the site for redirects. Behind Hostinger's proxy request.url is the internal
 * address (http://0.0.0.0:3000), so never build redirect URLs from it: use the forwarded host,
 * falling back to the canonical domain.
 */
export function siteOrigin(req: NextRequest | Request): string {
  const h = req.headers;
  const host = (h.get("x-forwarded-host") || h.get("host") || "").split(",")[0].trim();
  if (host && !/^(0\.0\.0\.0|127\.0\.0\.1|localhost)(:\d+)?$/.test(host)) {
    return `https://${host}`;
  }
  return process.env.NEXT_PUBLIC_SITE_URL || "https://www.indiaspora.ch";
}
