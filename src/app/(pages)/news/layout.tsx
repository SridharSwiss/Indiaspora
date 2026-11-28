import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "India–Switzerland News and Indian Diaspora Updates",
  description: "News for Indians in Switzerland: India–Switzerland relations, trade (TEPA), visas and permits, and Indian diaspora stories from Switzerland and Europe.",
  alternates: { canonical: "https://indiaspora.ch/news" },
};

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
