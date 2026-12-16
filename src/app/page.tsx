import HeroSection from "@/components/sections/HeroSection";
import ProblemSection from "@/components/sections/ProblemSection";
import PipelineStackSection from "@/components/ui/syntra-hero";
import CaseStudiesSection from "@/components/sections/CaseStudiesSection";
import WhySection from "@/components/sections/WhySection";
import PricingSection from "@/components/sections/PricingSection";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";


export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProblemSection />
      <PipelineStackSection />
      <CaseStudiesSection leadGenOnly />
      <WhySection />
      <PricingSection />
      <FAQSection />
      <CTASection />
    </main>
  );
}
