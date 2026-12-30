import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";
import { BecomeInstructorSection } from "@/components/home/BecomeInstructorSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { InstructorPreviewSection } from "@/components/home/InstructorPreviewSection";
import { SkillsSection } from "@/components/home/SkillsSection";
import { TrustSection } from "@/components/home/TrustSection";

export default function HomePage() {
  return (
    <>
      <OrganizationJsonLd />
      <HeroSection />
      <TrustSection />
      <SkillsSection />
      <HowItWorksSection />
      <InstructorPreviewSection />
      <BecomeInstructorSection />
      <FinalCtaSection />
    </>
  );
}