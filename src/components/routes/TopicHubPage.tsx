import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";
import FaqSection from "@/components/ui/FaqSection";
import { getTr, seoAlternates } from "@/lib/i18n/server";
import { TOPICS, getTopic } from "@/lib/topics";
import { GUIDES } from "@/lib/guides";

// Open hub page for one guide section (Settle In, Money & Legal, Family, India Services).
export function generateStaticParams() {
  return TOPICS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTopic(slug);
  if (!t) return {};
  const tr = await getTr();
  return {
    title: tr(t.metaTitle),
    description: tr(t.metaDescription),
    alternates: await seoAlternates(`/guides/${t.slug}`),
    openGraph: { title: tr(t.metaTitle), description: tr(t.metaDescription), images: [{ url: t.hero, width: 1920, height: 1080 }] },
  };
}

export default async function TopicHub({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTopic(slug);
  if (!t) notFound();
  const tr = await getTr();
  const blurb = (p: string) => GUIDES.find((g) => g.path === p)?.blurb;

  return (
    <div>
      <PageHeader width="6xl"
        title={tr(t.title)}
        subtitle={tr(t.subtitle)}
        badge={tr(t.menu)}
        gradient={t.gradient}
        heroImage={t.hero}
        heroImageAlt={tr(t.heroAlt)}
        heroImagePosition="center 45%"
        breadcrumbs={[{ label: tr(t.menu) }]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        <p className="text-lg max-w-3xl" style={{ color: "var(--text)" }}>{tr(t.intro)}</p>

        <section aria-labelledby="start-h">
          <h2 id="start-h" className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("Where to start")}</h2>
          <ol className="grid gap-4 md:grid-cols-3">
            {t.start.map((s, i) => (
              <li key={s.path} className="rounded-2xl p-5 border" style={{ borderColor: "var(--border)", background: "var(--glass-bg)" }}>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold mb-3" style={{ background: "var(--gold)", color: "#fff" }}>{i + 1}</span>
                <h3 className="font-bold mb-1" style={{ color: "var(--text)" }}>
                  <Link href={tr.href(s.path)} style={{ color: "var(--text)" }}>{tr(s.title)}</Link>
                </h3>
                <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(s.text)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="all-h">
          <h2 id="all-h" className="text-2xl font-bold mb-6" style={{ color: "var(--text)" }}>{tr("All guides in this section")}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.guides.map((g) => {
              const b = blurb(g.path);
              return (
                <Link key={g.path} href={tr.href(g.path)} className="group block overflow-hidden rounded-2xl border" style={{ borderColor: "var(--border)", background: "var(--glass-bg)", textDecoration: "none" }}>
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={g.img} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" style={{ filter: "saturate(1.1) brightness(1.05)" }} />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-lg mb-1" style={{ color: "var(--text)" }}>{tr(g.label)}</h3>
                    {b && <p className="text-sm" style={{ color: "var(--text-2)" }}>{tr(b)}</p>}
                    <span className="mt-3 inline-block text-sm font-semibold" style={{ color: "var(--gold)" }}>{tr("Read the guide")} →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      <FaqSection faqs={t.faqs.map((f) => ({ ...f, q: tr(f.q), a: tr(f.a), links: f.links?.map((l) => ({ ...l, label: tr(l.label), href: tr.href(l.href) })) }))} />
    </div>
  );
}
