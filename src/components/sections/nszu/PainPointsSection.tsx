import { Card } from "@/components/ui/card";
import { DollarSign, Shield, Clock, AlertTriangle } from "lucide-react";

const painPoints = [
  {
    icon: DollarSign,
    title: "Додатковий Прибуток",
    description: "Неукладений Договір = Пряма втрата гарантованого державного фінансування.",
    color: "text-success",
  },
  {
    icon: Shield,
    title: "Фінансова Безпека",
    description: "Неправильне оформлення медичних записів (МІС) = НСЗУ не платить за послуги. Наш супровід це усуває.",
    color: "text-primary",
  },
  {
    icon: Clock,
    title: "Час — Гроші",
    description: "Кожен день очікування — це недоотриманий дохід. Ми забезпечимо максимально швидкий старт.",
    color: "text-accent",
  },
  {
    icon: AlertTriangle,
    title: "Юридичний Щит",
    description: "Захист від штрафів та відмов НСЗУ.",
    color: "text-destructive",
  },
];

export const PainPointsSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            ⚠️ Чому відкладати не можна?
          </h2>
          <p className="text-muted-foreground text-lg">
            Нові точки вигоди та ризики для вашого медичного закладу
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {painPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <Icon className={`w-12 h-12 mb-4 ${point.color}`} />
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {point.title}
                </h3>
                <p className="text-muted-foreground">
                  {point.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
