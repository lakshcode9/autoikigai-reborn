import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "See How It Works",
  description:
    "A look at how Autoikigai runs outbound for B2B SaaS and tech teams.",
  alternates: { canonical: "https://autoikigai.space/demo" },
  openGraph: { url: "https://autoikigai.space/demo" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
