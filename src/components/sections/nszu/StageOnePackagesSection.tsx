import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star } from "lucide-react";
import { ContactFormDialog } from "@/components/ContactFormDialog";

const packages = [
  {
    name: "СТАРТ",
    price: "1 200",
    stars: 1,
    volume: "Аналіз документів + 60-хв консультація",
    benefit: "Чіткий план дій та оцінка готовності",
    guarantee: "Звіт з рекомендаціями",
  },
  {
    name: "ФІНАНСУВАННЯ",
    price: "5 600",
    stars: 2,
    volume: "Підготовка та подача заяви",
    benefit: "Гарантія правильності подачі документів",
    guarantee: "Гарантія відповідності поданих документів вимогам НСЗУ",
  },
  {
    name: "ПІД КЛЮЧ",
    price: "9 500",
    stars: 3,
    recommended: true,
    volume: "Аудит готовності (E-Health, документи) + Повний супровід",
    benefit: "Економія коштів (у порівнянні з окремими послугами)",
    guarantee: "100% Успішне укладення Договору",
  },
];

export const StageOnePackagesSection = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string>("");

  const handleSelectPackage = (packageValue: string) => {
    setSelectedPackage(packageValue);
    setDialogOpen(true);
  };

  return (
    <section id="stage-one-packages" className="py-20 bg-gradient-light">
      <ContactFormDialog 
        open={dialogOpen} 
        onOpenChange={setDialogOpen}
        defaultPackage={selectedPackage}
      />
      
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Етап I: Швидкий Старт та Безпечне Укладення Договору
          </h2>
          <p className="text-muted-foreground text-lg">
            Ми гарантуємо правильне та швидке укладення Договору. Ваша інвестиція в наші послуги забезпечить вам стабільний потік державного фінансування.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {packages.map((pkg, index) => (
            <Card 
              key={index} 
              className={`p-8 shadow-md hover:shadow-xl transition-all relative flex flex-col ${
                pkg.recommended ? 'border-2 border-accent scale-105' : ''
              }`}
            >
              {pkg.recommended && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-4 py-1">
                  Рекомендовано
                </Badge>
              )}
              
              <div className="flex items-center gap-1 mb-2">
                {Array.from({ length: pkg.stars }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Пакет "{pkg.name}"
              </h3>
              
              <div className="mb-6">
                <span className="text-4xl font-bold text-primary">{pkg.price}</span>
                <span className="text-muted-foreground"> грн</span>
              </div>
              
              <div className="space-y-4 mb-6 flex-grow">
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">Обсяг робіт:</p>
                  <p className="text-sm text-muted-foreground">{pkg.volume}</p>
                </div>
                
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">Ключова вигода:</p>
                  <p className="text-sm text-muted-foreground">{pkg.benefit}</p>
                </div>
                
                <div className="p-3 bg-success/10 rounded-lg">
                  <p className="text-sm font-semibold text-success">{pkg.guarantee}</p>
                </div>
              </div>
              
              <Button 
                variant="accent"
                className="w-full mt-auto"
                size="lg"
                onClick={() => handleSelectPackage(`nszu-stage1-${index === 0 ? 'start' : index === 1 ? 'financing' : 'turnkey'}`)}
              >
                Замовити
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
