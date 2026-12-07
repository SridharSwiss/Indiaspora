import { CITY_GALLERY } from "@/lib/city-gallery";
import { getTr } from "@/lib/i18n/server";

import { rich } from "@/lib/i18n/rich";
export default async function CityGallery({ slug, name }: { slug: string; name: string }) {
  const imgs = CITY_GALLERY[slug];
  if (!imgs?.length) return null;
  const tr = await getTr();
  return (
    <section style={{ marginBottom: 56, minWidth: 0, maxWidth: "100%" }} aria-label={tr("{name} signature photos", { name })}>
      <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.4rem", fontWeight: 700, color: "var(--text)", marginBottom: 16 }}>
        {tr("{name} in pictures", { name })}
      </h2>
      <div className="city-gallery">
        {imgs.map((im, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={im.src} src={im.src} alt={tr(im.alt)} loading="lazy" className={i === 0 ? "cg-big" : undefined} />
        ))}
      </div>
      <p style={{ fontSize: 12, color: "var(--text-3)", marginTop: 8 }}>
        {rich(tr("Photos: Pixabay contributors — <link>credits</link>"), { link: (chunk) => <a href={tr.href("/credits")} style={{ textDecoration: "underline" }}>{chunk}</a> })}
      </p>
      <style>{`
        .city-gallery { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; grid-auto-rows: 170px; width: 100%; max-width: 100%; min-width: 0; }
        .city-gallery img { width: 100%; max-width: 100%; min-width: 0; height: 100%; object-fit: cover; border-radius: 14px; display: block; }
        .city-gallery img.cg-big { grid-column: span 2; grid-row: span 2; }
        @media (max-width: 640px) {
          .city-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .city-gallery { grid-auto-rows: 120px; } .city-gallery img.cg-big { grid-column: span 2; grid-row: span 2; }
        }
      `}</style>
    </section>
  );
}
