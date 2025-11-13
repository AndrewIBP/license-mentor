import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Star } from "lucide-react";
import { ContactFormDialog } from "@/components/ContactFormDialog";

const packages = [
  {
    id: "mgn-econom",
    name: "ЕКОНОМ",
    price: "8 000 грн",
    timeframe: "5-7 робочих днів",
    stars: 1,
    badge: null,
    features: [
      "Офіційний Висновок для ліцензування",
      "На основі наданих даних та фото",
      "Констатація факту невідповідності ДБН",
      "План усунення порушень",
      "Консультація по ДБН",
      "Супровід при ліцензуванні"
    ]
  },
  {
    id: "mgn-priority",
    name: "ПРІОРИТЕТ",
    price: "9 000 грн",
    timeframe: "2-3 робочих дні",
    stars: 2,
    badge: "Найкраще співвідношення",
    features: [
      "Офіційний Висновок для ліцензування",
      "На основі наданих даних та фото",
      "Детальний План Усунення порушень",
      "Креслення та рекомендації",
      "БЕЗКОШТОВНА консультація по ДБН В.2.2-40:2018",
      "Підтримка при ліцензуванні (email/телефон)"
    ]
  },
  {
    id: "mgn-maximum",
    name: "МАКСИМУМ",
    price: "12 000 грн",
    timeframe: "1-2 робочих дні",
    stars: 3,
    badge: "Терміново!",
    features: [
      "Офіційний Висновок для ліцензування",
      "Детальний План Усунення порушень",
      "Креслення та рекомендації",
      "Розширена консультація по ДБН",
      "Персональний менеджер",
      "Повний супровід до прийняття документа",
      "100% повернення коштів при нашій помилці"
    ]
  }
];

export const PackagesSection = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("");

  const handlePackageSelect = (packageName: string) => {
    setSelectedPackage(packageName);
    setIsDialogOpen(true);
  };

  return (
    <section id="packages" className="py-20 bg-background">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Оберіть свій пакет
            </h2>
            <p className="text-xl text-muted-foreground mb-2">
              Всі пакети включають офіційний Висновок про Доступність.
            </p>
            <p className="text-lg font-semibold text-primary">
              Оплата після готовності документа!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {packages.map((pkg) => (
              <Card key={pkg.id} className={`relative ${pkg.badge ? 'border-primary shadow-lg' : ''}`}>
                {pkg.badge && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground">
                    {pkg.badge}
                  </Badge>
                )}
                
                <CardHeader>
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: pkg.stars }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                  <div className="mt-4">
                    <div className="text-3xl font-bold text-primary mb-1">{pkg.price}</div>
                    <CardDescription className="text-base">{pkg.timeframe}</CardDescription>
                  </div>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-3">
                    {pkg.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Button 
                    className="w-full" 
                    variant={pkg.badge ? "default" : "outline"}
                    onClick={() => handlePackageSelect(pkg.name)}
                  >
                    Обрати {pkg.name}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="bg-muted rounded-lg p-6 text-center max-w-3xl mx-auto">
            <p className="text-lg">
              Різниця лише <span className="font-bold text-primary">1000 грн</span> між ЕКОНОМ та ПРІОРИТЕТ,{" "}
              <span className="font-semibold">але ви виграєте 3-5 днів</span> та отримаєте{" "}
              <span className="font-semibold">безкоштовну консультацію!</span>
            </p>
          </div>
        </div>
      </div>

      <ContactFormDialog 
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        defaultPackage={selectedPackage}
      />
    </section>
  );
};
