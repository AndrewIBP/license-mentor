import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star } from "lucide-react";
import { ContactFormDialog } from "@/components/ContactFormDialog";

const packages = [
  {
    name: "1 МІСЯЦЬ: АУДИТ",
    price: "6 000",
    pricePerMonth: "6 000 грн",
    stars: 1,
    benefit: "Швидке виявлення та усунення фінансових ризиків",
    features: [
      "Щотижневий аудит медзаписів (МІС) - 4 рази",
      "1 онлайн-тренінг (Базовий)",
      "Консультація по процедурі перевірок",
    ],
  },
  {
    name: "3 МІСЯЦІ: БАЗОВИЙ",
    price: "15 000",
    pricePerMonth: "5 000 грн/міс",
    stars: 2,
    benefit: "Стабільність фінансування та оперативна підтримка",
    features: [
      "Щомісячний глибокий аудит МІС",
      "1 онлайн-тренінг (Тематичний)",
      "Покрокова інструкція готовності до перевірок",
    ],
  },
  {
    name: "6 МІСЯЦІВ: PRO",
    price: "24 000",
    pricePerMonth: "4 000 грн/міс",
    stars: 3,
    benefit: "Комплексний захист та зниження місячної вартості",
    features: [
      "Щотижневий аудит + Аудит e-Health",
      "2 онлайн/офлайн тренінги",
      "Супровід підготовки пояснень до перевірок",
    ],
  },
  {
    name: "1 РІК: ПРЕМІУМ",
    price: "36 000",
    pricePerMonth: "3 000 грн/міс",
    stars: 4,
    recommended: true,
    benefit: "Максимальна економія та повний спокій на рік",
    features: [
      "Щотижневий, щомісячний + Реакція на зміни ПМГ",
      "Необмежений доступ до всіх навчальних матеріалів",
      "Повний Юридичний Супровід при перевірках",
    ],
    savings: "Економія до 36 000 грн порівняно з помісячною оплатою",
  },
];

export const StageTwoPackagesSection = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string>("");

  const handleSelectPackage = (packageValue: string) => {
    setSelectedPackage(packageValue);
    setDialogOpen(true);
  };

  return (
    <section className="py-20 bg-background">
      <ContactFormDialog 
        open={dialogOpen} 
        onOpenChange={setDialogOpen}
        defaultPackage={selectedPackage}
      />
      
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Етап II: Абонентське Обслуговування
          </h2>
          <p className="text-muted-foreground text-lg">
            Наші пакети супроводу захищають ваш дохід. Ми контролюємо, щоб кожна надана послуга була оплачена НСЗУ, а ваш персонал працював без помилок.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {packages.map((pkg, index) => (
            <Card 
              key={index} 
              className={`p-6 shadow-md hover:shadow-xl transition-all relative flex flex-col ${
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
              
              <h3 className="text-lg font-bold text-foreground mb-2">
                {pkg.name}
              </h3>
              
              <div className="mb-4">
                <span className="text-3xl font-bold text-primary">{pkg.price}</span>
                <span className="text-muted-foreground text-sm"> грн</span>
                <p className="text-sm text-muted-foreground mt-1">{pkg.pricePerMonth}</p>
              </div>
              
              <div className="space-y-4 mb-6 flex-grow">
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">Ключова вигода:</p>
                  <p className="text-xs text-muted-foreground">{pkg.benefit}</p>
                </div>
                
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Що входить:</p>
                  <ul className="space-y-2">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <Check className="w-4 h-4 text-success shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {pkg.savings && (
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <p className="text-xs font-semibold text-accent">{pkg.savings}</p>
                  </div>
                )}
              </div>
              
              <Button 
                variant="accent"
                className="w-full mt-auto"
                size="lg"
                onClick={() => handleSelectPackage(`nszu-stage2-${index === 0 ? '1month' : index === 1 ? '3months' : index === 2 ? '6months' : '1year'}`)}
              >
                {pkg.recommended ? 'ОБРАТИ ПРЕМІУМ' : 'Замовити'}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
