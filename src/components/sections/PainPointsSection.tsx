import { Card } from "@/components/ui/card";
import { AlertCircle, Clock, FileX } from "lucide-react";

const painPoints = [
  {
    icon: FileX,
    title: "Без статусу БПР",
    description: "Ваші сертифікати не мають юридичної сили для вчителів, лікарів, держслужбовців. Ви втрачаєте цільову аудиторію!",
  },
  {
    icon: Clock,
    title: "Складність процесу",
    description: "Самостійне оформлення займає місяці через необхідність приведення у відповідність Статуту, сайту та штату.",
  },
  {
    icon: AlertCircle,
    title: "Штрафи та ризики",
    description: "Ризик отримати відмову та необхідність починати все спочатку. Втрачений час = втрачені гроші.",
  },
];

export const PainPointsSection = () => {
  return (
    <section className="py-20 bg-gradient-light">
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            🛑 Навіщо це Вам?
          </h2>
          <p className="text-muted-foreground text-lg">
            Зрозумійте, чому статус провайдера БПР критично важливий для вашого бізнесу
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {painPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <Card key={index} className="p-6 shadow-md hover:shadow-lg transition-shadow border-l-4 border-l-destructive">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-destructive" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{point.title}</h3>
                  <p className="text-muted-foreground">{point.description}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
