import { MetadataRoute } from "next";

// Single source for robots.txt (public/robots.txt removed so the two never disagree).
// AI crawlers are welcome on public pages; see /llms.txt.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/gated-preview", "/admin", "/api/", "/login", "/unsubscribe", "/account/"],
      },
    ],
    sitemap: "https://indiaspora.ch/sitemap.xml",
    host: "https://indiaspora.ch",
  };
}
