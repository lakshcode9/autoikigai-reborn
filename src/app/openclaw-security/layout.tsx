import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OpenClaw Security",
  description:
    "Security notes on running OpenClaw agents safely.",
  alternates: { canonical: "https://autoikigai.space/openclaw-security" },
  openGraph: { url: "https://autoikigai.space/openclaw-security" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
