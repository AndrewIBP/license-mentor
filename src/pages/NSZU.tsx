import { HeroSection } from "@/components/sections/nszu/HeroSection";
import { PainPointsSection } from "@/components/sections/nszu/PainPointsSection";
import { StageOnePackagesSection } from "@/components/sections/nszu/StageOnePackagesSection";
import { StageTwoPackagesSection } from "@/components/sections/nszu/StageTwoPackagesSection";
import { GuaranteesSection } from "@/components/sections/nszu/GuaranteesSection";
import { CTASection } from "@/components/sections/nszu/CTASection";

const NSZU = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <PainPointsSection />
      <StageOnePackagesSection />
      <StageTwoPackagesSection />
      <GuaranteesSection />
      <CTASection />
    </main>
  );
};

export default NSZU;
