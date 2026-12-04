import type { Metadata } from "next";
import { getTr, seoAlternates } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const tr = await getTr();
  return {
    title: tr("School System in Zurich: A Guide for Indian Families"),
    description: tr("How the Zurich school system works for Indian families: Kindergarten, primary and secondary school, Gymnasium, apprenticeships, German support and international schools."),
    alternates: await seoAlternates("/living/education/zurich"),
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
