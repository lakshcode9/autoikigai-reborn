import type { Metadata } from "next";
import CaseStudiesSection from "@/components/sections/CaseStudiesSection";

export const metadata: Metadata = {
  title: "What We've Done",
  description: "Lead generation pipelines and systems we've built for real clients. Names withheld.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <main>
      <CaseStudiesSection />
    </main>
  );
}
