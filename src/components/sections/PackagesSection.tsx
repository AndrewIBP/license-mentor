import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star } from "lucide-react";
import { ContactFormDialog } from "@/components/ContactFormDialog";

const packages = [
  {
    name: "СТАРТ",
    price: "2 000",
    stars: 1,
    ideal: "Тих, хто хоче оцінити свої шанси та має власного юриста для подальшої роботи.",
    benefit: "Швидкий старт і чітке розуміння шляху.",
    features: [
      "Аудит документів: Статут, Виписка на відповідність вимогам",
      "Консультація з покроковим планом дій",
    ],
    guarantee: null,
    variant: "outline" as const,
  },
  {
    name: "ЛІЦЕНЗУВАННЯ",
    price: "9 000",
    stars: 2,
    ideal: "Тих, хто на 100% впевнений у своїх документах та готовий до подачі.",
    benefit: "Швидке оформлення.",
    features: [
      "Юридична підготовка пакета документів",
      "Подача та супровід уповноваженого органу",
    ],
    guarantee: "Гарантія правильності підготовки документів",
    variant: "outline" as const,
  },
  {
    name: "ПІД КЛЮЧ",
    price: "10 000",
    stars: 3,
    recommended: true,
    ideal: "Кращий вибір: Повна юридична гарантія відповідності.",
    benefit: "Економія 1000 грн (2000+9000=11000). Гарантія результату.",
    features: [
      "ВСЕ ВКЛЮЧЕНО: Аудит + Повний супровід",
      "Юридична підготовка пакета документів",
      "Подача та супровід уповноваженого органу",
      "Повна гарантія успіху",
    ],
    guarantee: "100% успішне внесення в Реєстр",
    variant: "accent" as const,
  },
];

export const PackagesSection = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string>("");

  const handleSelectPackage = (packageValue: string) => {
    setSelectedPackage(packageValue);
    setDialogOpen(true);
  };

  return (
    <section id="packages" className="py-20 bg-gradient-light">
      <ContactFormDialog 
        open={dialogOpen} 
        onOpenChange={setDialogOpen}
        defaultPackage={selectedPackage}
      />
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            💰 Пакетні пропозиції
          </h2>
          <p className="text-muted-foreground text-lg">
            Оберіть пакет, який найкраще підходить для вашої ситуації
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
              
              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">Ідеально для:</p>
                  <p className="text-sm text-muted-foreground">{pkg.ideal}</p>
                </div>
                
                <div>
                  <p className="text-sm font-semibold text-foreground mb-1">Ваша вигода:</p>
                  <p className="text-sm text-muted-foreground">{pkg.benefit}</p>
                </div>
                
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Що входить:</p>
                  <ul className="space-y-2">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check className="w-5 h-5 text-success shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {pkg.guarantee && (
                  <div className="p-3 bg-success/10 rounded-lg">
                    <p className="text-sm font-semibold text-success">{pkg.guarantee}</p>
                  </div>
                )}
              </div>
              
              <Button 
                variant="accent"
                className="w-full mt-auto"
                size="lg"
                onClick={() => handleSelectPackage(index === 0 ? 'start' : index === 1 ? 'licensing' : 'turnkey')}
              >
                Обрати пакет
              </Button>
            </Card>
          ))}
        </div>
        
        <div className="max-w-3xl mx-auto mt-12 text-center">
          <p className="text-muted-foreground">
            <span className="font-semibold text-foreground">Порада:</span> Окремо Аналіз коштує 2000 грн. Окремо Реєстрація — 9000 грн. 
            Разом — 11000 грн. Обираючи "Під Ключ", ви економите 1000 грн та отримуєте повну гарантію успіху.
          </p>
        </div>
      </div>
    </section>
  );
};
