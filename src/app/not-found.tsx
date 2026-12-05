import type { Metadata } from "next";
import Link from "next/link";
import { getTr } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return { title: { absolute: `${tr("Page not found")} | Indiaspora` }, robots: { index: false } };
}

export default async function NotFound() {
  const tr = await getTr();
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6" style={{ paddingBlock: "140px 96px", textAlign: "center" }}>
      <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", color: "var(--in)" }}>404</p>
      <h1 className="text-3xl sm:text-4xl font-bold mt-2" style={{ color: "var(--text)" }}>{tr("Page not found")}</h1>
      <p className="mt-4 text-base" style={{ color: "var(--text-2)" }}>
        {tr("This page does not exist or has moved. Try the home page, the events calendar or the living guides.")}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href={tr.href("/")} className="px-6 py-3 rounded-full text-sm font-bold" style={{ background: "var(--in)", color: "var(--on-in)", textDecoration: "none" }}>{tr("Go to the home page")}</Link>
        <Link href={tr.href("/events")} className="px-6 py-3 rounded-full text-sm font-bold" style={{ border: "1px solid var(--border-2)", color: "var(--text)", textDecoration: "none" }}>{tr("Upcoming events")}</Link>
        <Link href={tr.href("/living")} className="px-6 py-3 rounded-full text-sm font-bold" style={{ border: "1px solid var(--border-2)", color: "var(--text)", textDecoration: "none" }}>{tr("Living in Switzerland")}</Link>
      </div>
    </div>
  );
}
