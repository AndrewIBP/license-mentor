import { Card } from "@/components/ui/card";
import { Shield, Award, Target } from "lucide-react";

const guarantees = [
  {
    icon: Shield,
    title: "Гарантія успіху",
    description: "100% успішне внесення в Реєстр або повернення коштів. Ми впевнені в результаті.",
  },
  {
    icon: Award,
    title: "Досвід та експертиза",
    description: "Успішно зареєстровані десятки провайдерів БПР. Знаємо всі нюанси процесу.",
  },
  {
    icon: Target,
    title: "Спеціалізація",
    description: "Працюємо виключно з освітнім ліцензуванням та знаємо всі підводні камені КМУ №800.",
  },
];

export const GuaranteesSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            🤝 Наші Гарантії та Переваги
          </h2>
          <p className="text-muted-foreground text-lg">
            Чому варто обрати саме нас
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {guarantees.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card key={index} className="p-6 shadow-md hover:shadow-lg transition-shadow bg-card">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-success" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
