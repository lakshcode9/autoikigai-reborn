import type { Metadata } from "next";
import CaseStudiesSection from "@/components/sections/CaseStudiesSection";

export const metadata: Metadata = {
  title: "Work We've Shipped",
  description: "Lead-generation pipelines and systems we've built for real clients, mostly outside SaaS. Names withheld.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <main>
      <CaseStudiesSection />
    </main>
  );
}
