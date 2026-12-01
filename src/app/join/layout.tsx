import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Join free",
  description: "Create a free Indiaspora account to save listings, post community events and get the weekly events email for Indians in Switzerland.",
  alternates: { canonical: "https://indiaspora.ch/join" },
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
