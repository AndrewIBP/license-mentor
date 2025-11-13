import { HeroSection } from "@/components/sections/mgn/HeroSection";
import { TrustSection } from "@/components/sections/mgn/TrustSection";
import { PackagesSection } from "@/components/sections/mgn/PackagesSection";
import { BenefitsSection } from "@/components/sections/mgn/BenefitsSection";
import { ProcessSection } from "@/components/sections/mgn/ProcessSection";
import { InfoSection } from "@/components/sections/mgn/InfoSection";
import { ContactSection } from "@/components/sections/mgn/ContactSection";

const MGN = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <TrustSection />
      <PackagesSection />
      <BenefitsSection />
      <ProcessSection />
      <InfoSection />
      <ContactSection />
    </main>
  );
};

export default MGN;
