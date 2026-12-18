import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Offer",
  description:
    "How Autoikigai builds and runs outbound for B2B SaaS and tech teams: what you get, how it works and what it costs.",
  alternates: { canonical: "https://autoikigai.space/offer" },
  openGraph: { url: "https://autoikigai.space/offer" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
