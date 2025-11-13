import { HeroSection } from "@/components/sections/HeroSection";
import { PainPointsSection } from "@/components/sections/PainPointsSection";
import { StepsSection } from "@/components/sections/StepsSection";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { GuaranteesSection } from "@/components/sections/GuaranteesSection";
import { CTASection } from "@/components/sections/CTASection";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <PainPointsSection />
      <StepsSection />
      <PackagesSection />
      <GuaranteesSection />
      <CTASection />
    </main>
  );
};

export default Index;
