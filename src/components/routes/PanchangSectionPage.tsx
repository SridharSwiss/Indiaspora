import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PanchangBody, SECTION_TAB, panchangMetadata } from "@/app/(pages)/panchang/body";

type Props = { params: Promise<{ section: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tab = SECTION_TAB[(await params).section];
  return tab ? panchangMetadata(tab) : {};
}

export default async function PanchangSectionPage({ params }: Props) {
  const tab = SECTION_TAB[(await params).section];
  if (!tab) notFound();
  return <PanchangBody tab={tab} />;
}
