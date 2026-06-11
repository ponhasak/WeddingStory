import { HeroSection } from "@/components/landing/hero-section";
import { TemplateShowcase } from "@/components/landing/template-showcase";
import { FeaturesSection } from "@/components/landing/features-section";
import { DemoPreview } from "@/components/landing/demo-preview";
import { PricingSection } from "@/components/landing/pricing-section";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { FAQSection } from "@/components/landing/faq-section";
import { CTASection } from "@/components/landing/cta-section";

export default function MarketingPage() {
  return (
    <>
      <HeroSection />
      <TemplateShowcase />
      <FeaturesSection />
      <DemoPreview />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
