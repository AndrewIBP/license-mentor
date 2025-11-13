import { Card } from "@/components/ui/card";
import { Search, FileEdit, CheckCircle2 } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Аналіз (Діагностика)",
    description: "Аудит на відповідність вимогам КМУ №800 (Статут, сайт, персонал).",
  },
  {
    icon: FileEdit,
    number: "02",
    title: "Підготовка (Документи)",
    description: "Розробка внутрішньої документації, формування необхідного пакета.",
  },
  {
    icon: CheckCircle2,
    number: "03",
    title: "Супровід (Результат)",
    description: "Подача документів та повний супровід до моменту внесення вашої організації в Реєстр.",
  },
];

export const StepsSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            🛠 Наше Рішення: 3 Кроки до статусу Провайдера
          </h2>
          <p className="text-muted-foreground text-lg">
            Простий та зрозумілий процес отримання статусу провайдера БПР
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={index} className="p-8 shadow-md hover:shadow-lg transition-all hover:-translate-y-1 border-t-4 border-t-primary">
                <div className="flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <span className="text-4xl font-bold text-primary/20">{step.number}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
