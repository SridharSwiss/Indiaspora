import type { Metadata } from "next";
import { PanchangBody, panchangMetadata } from "./body";

export const generateMetadata = (): Promise<Metadata> => panchangMetadata("today");

export default function PanchangPage() {
  return <PanchangBody tab="today" />;
}
