import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [60, 70, 72, 75],
    formats: ["image/webp"],
    minimumCacheTTL: 2678400,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "vodjhxoibdxqmcphtxpv.supabase.co" },
    ],
  },
  async redirects() {
    // Stotras moved from the Panchang to the Temples page (Dec 2026); query (?text=) is kept
    return [
      { source: "/panchang/stotras", destination: "/community/spiritual?tab=stotras", permanent: true },
      { source: "/:locale(de|fr|it|rm|hi|ta|te|ml|bn|gu|mr|kn|pa)/panchang/stotras", destination: "/:locale/community/spiritual?tab=stotras", permanent: true },
    ];
  },
  async rewrites() {
    // Android App Links verification file is generated from env vars (see /api/assetlinks)
    return [
      { source: "/.well-known/assetlinks.json", destination: "/api/assetlinks" },
      { source: "/.well-known/mcp/server-card.json", destination: "/api/mcp-card" },
      { source: "/.well-known/mcp.json", destination: "/api/mcp-card" },
    ];
  },
};

export default nextConfig;
