import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Seek Advice from the Community",
  description: "Ask a question about permits, tax, housing, healthcare or schools in Switzerland and get guidance from the Indian community.",
  alternates: { canonical: "https://indiaspora.ch/advice" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
