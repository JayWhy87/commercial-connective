import { HeroSection } from "@/components/home/HeroSection";
import { FeatureGrid } from "@/components/home/FeatureGrid";
import { LeadMagnetCTA } from "@/components/home/LeadMagnetCTA";
import { AboutSection } from "@/components/home/AboutSection";
import { CTABanner } from "@/components/home/CTABanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeatureGrid />
      <LeadMagnetCTA />
      <AboutSection />
      <CTABanner />
    </>
  );
}
