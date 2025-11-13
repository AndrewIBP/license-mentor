import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export const HeroSection = () => {
  const scrollToPackages = () => {
    const packagesSection = document.getElementById('packages');
    packagesSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/80" />
      </div>
      
      <div className="container relative z-10 px-4 py-20 mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="mb-6 text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight">
            Статус Провайдера БПР: Отримайте Дозвіл для освітніх послуг за 7 днів та легально заробляйте на підвищенні кваліфікації!
          </h1>
          <p className="mb-8 text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Юридичний супровід "під ключ": від аналізу документів до внесення вашої компанії в Реєстр провайдерів БПР.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="accent" 
              size="lg"
              onClick={scrollToPackages}
              className="text-lg px-8 py-6 h-auto"
            >
              Замовити аналіз документів за 2000 грн
              <ArrowRight className="ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
