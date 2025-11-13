import { Card } from "@/components/ui/card";
import { DollarSign, Shield, ClipboardCheck } from "lucide-react";

const guarantees = [
  {
    icon: DollarSign,
    title: "Фінансова Економія",
    description: "Економія до 36 000 грн на рік при виборі річного супроводу.",
    color: "text-success",
  },
  {
    icon: Shield,
    title: "Безпека Оплати",
    description: "Оплата лише після успішного оформлення Договору (Етап I). Ми беремо ризики на себе.",
    color: "text-primary",
  },
  {
    icon: ClipboardCheck,
    title: "Контроль МІС",
    description: "Наша система аудиту МІС (електронних записів) забезпечує оплату кожної вашої послуги.",
    color: "text-accent",
  },
];

export const GuaranteesSection = () => {
  return (
    <section className="py-20 bg-gradient-light">
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            🛡️ Ваші Гарантії та Фінансова Безпека
          </h2>
          <p className="text-muted-foreground text-lg">
            Наша робота — це не витрати, а інвестиція у гарантований дохід від НСЗУ
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {guarantees.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card key={index} className="p-8 hover:shadow-lg transition-shadow text-center">
                <Icon className={`w-16 h-16 mx-auto mb-4 ${item.color}`} />
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Перевага №{index + 1}: {item.title}
                </h3>
                <p className="text-muted-foreground">
                  {item.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
