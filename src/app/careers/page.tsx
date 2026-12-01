import type { Metadata } from "next";
import CareersPage from "@/components/careers/CareersPage";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Less theory. More things that work. Join Autoikigai: applied AI, automation and intelligent systems. Open roles and the optional 14-Day Build Lab.",
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Careers at Autoikigai",
    description: "Less theory. More things that work.",
    url: "/careers",
  },
};

export default function Page() {
  return <CareersPage />;
}
