// Serve images through Next's optimizer at the size they are shown (smaller, modern formats on phones).
// Widths must be in next.config's deviceSizes/imageSizes: 16 32 48 64 96 128 256 384 640 750 828 1080 1200 1920 2048 3840.
const OPT_HOSTS = ["vodjhxoibdxqmcphtxpv.supabase.co"];
const ok = (src: string) => src.startsWith("/") || OPT_HOSTS.some((h) => src.startsWith(`https://${h}/`));
export const opt = (src: string, w: number, q = 72) => (src && ok(src) && !src.startsWith("/_next/") && !src.endsWith(".svg") ? `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=${q}` : src);
export const optSet = (src: string, widths: number[], q = 72) => (src && ok(src) ? widths.map((w) => `${opt(src, w, q)} ${w}w`).join(", ") : undefined);
