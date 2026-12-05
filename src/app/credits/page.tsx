import type { Metadata } from "next";
import { IMAGE_CREDITS } from "@/lib/image-credits";
import { getTr, seoAlternates } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    alternates: await seoAlternates("/credits"), title: tr("Image credits"), description: tr("Image credits for Indiaspora: the photographers, licences and sources behind the photos used across our guides for Indians in Switzerland.") };
}

export default async function CreditsPage() {
  const tr = await getTr();
  return (
    <main className="max-w-3xl mx-auto px-4 py-16" style={{ color: "var(--text)" }}>
      <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "2rem", fontWeight: 700, marginBottom: 12 }}>{tr("Image credits")}</h1>
      <p style={{ color: "var(--text-2)", marginBottom: 28 }}>
        {tr("Photos are royalty-free images from Pixabay (Pixabay Content License) and public-domain CC0 libraries. Thank you to the photographers.")}
      </p>
      <p style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.7, marginBottom: 24, padding: "12px 14px", border: "1px solid var(--border)", borderRadius: 12, background: "var(--surface-2)" }}>
        {rich(tr("<b>Disclaimer.</b> Photos are illustrative and do not imply endorsement by, or any connection with, anyone or anything shown. Pixabay does not guarantee model or property releases. Logos belong to their owners and are used only to identify them. If you are pictured in, or own rights in, any image or logo here, submit a <link>takedown request</link> and we will remove it promptly. See our <link2>Terms</link2> (section 5A)."), { b: (chunk) => <strong>{chunk}</strong>, link: (chunk) => <a href={tr.href("/advice?topic=takedown#ask")} style={{ textDecoration: "underline" }}>{chunk}</a>, link2: (chunk) => <a href={tr.href("/terms")} style={{ textDecoration: "underline" }}>{chunk}</a> })}
      </p>
      <ul style={{ display: "grid", gap: 12, padding: 0, listStyle: "none" }}>
        {IMAGE_CREDITS.map((c) => (
          <li key={c.file} style={{ display: "flex", gap: 14, alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.file} alt="" width={96} height={64} loading="lazy" style={{ width: 96, height: 64, objectFit: "cover", borderRadius: 8 }} />
            <span>
              {rich(tr("<b/><br/><link>Photo by {name} on {site}</link>", { name: c.photographer, site: "site" in c ? c.site : "Pixabay" }), { b: () => <strong>{c.event}</strong>, br: () => <br />, link: (chunk) => <a href={c.source} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-2)", textDecoration: "underline" }}>{chunk}</a> })}
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
