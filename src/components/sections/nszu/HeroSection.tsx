import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const HeroSection = () => {
  const scrollToPackages = () => {
    const packagesSection = document.getElementById('stage-one-packages');
    packagesSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[600px] flex items-center justify-center bg-gradient-hero overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>
      
      <div className="container px-4 mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
            Максимізуйте Дохід з НСЗУ: Укладення Договору та Повний Фінансово-Правовий Супровід «Під Ключ»
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
            Ми забезпечимо вам стабільне державне фінансування та захистимо ваш заклад від фінансових втрат. Оплата за результат (після готовності Договору!)
          </p>
          <Button 
            variant="accent" 
            size="lg"
            onClick={scrollToPackages}
            className="text-lg px-8 py-6 h-auto shadow-lg hover:shadow-xl transition-all"
          >
            Розрахувати Ваш Потенційний Дохід з НСЗУ
            <ArrowRight className="ml-2" />
          </Button>
          <p className="text-sm text-primary-foreground/70 mt-4">
            Пакет "СТАРТ" за 1200 грн
          </p>
        </div>
      </div>
    </section>
  );
};
