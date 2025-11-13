import { Button } from "@/components/ui/button";
import { Clock, Shield, CheckCircle } from "lucide-react";

export const HeroSection = () => {
  const scrollToPackages = () => {
    const packagesSection = document.getElementById('packages');
    packagesSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-hero overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container px-4 mx-auto relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-block bg-accent text-accent-foreground px-6 py-2 rounded-full mb-6 font-semibold">
            🇺🇦 Професійні послуги МГН
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
            Висновок про Доступність{" "}
            <span className="text-accent">Онлайн: Від 24 годин</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8">
            Без виїзду. Оплата лише по факту готовності документа!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 max-w-3xl mx-auto">
            <div className="bg-background/10 backdrop-blur-sm rounded-lg p-6 border border-primary-foreground/20">
              <Clock className="w-10 h-10 text-accent mb-3 mx-auto" />
              <h3 className="font-bold text-primary-foreground mb-2">Швидко</h3>
              <p className="text-primary-foreground/80">Від 1 дня</p>
            </div>

            <div className="bg-background/10 backdrop-blur-sm rounded-lg p-6 border border-primary-foreground/20">
              <Shield className="w-10 h-10 text-accent mb-3 mx-auto" />
              <h3 className="font-bold text-primary-foreground mb-2">Надійно</h3>
              <p className="text-primary-foreground/80">Без передоплати</p>
            </div>

            <div className="bg-background/10 backdrop-blur-sm rounded-lg p-6 border border-primary-foreground/20">
              <CheckCircle className="w-10 h-10 text-accent mb-3 mx-auto" />
              <h3 className="font-bold text-primary-foreground mb-2">Гарантія</h3>
              <p className="text-primary-foreground/80">100% результат</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="accent" 
              size="lg"
              onClick={scrollToPackages}
              className="text-lg px-8 py-6 h-auto"
            >
              Обрати пакет
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={scrollToContact}
              className="text-lg px-8 py-6 h-auto bg-background/10 backdrop-blur-sm border-primary-foreground/30 text-primary-foreground hover:bg-background/20"
            >
              Консультація
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
