import { Video, Clock, CreditCard, FileCheck, Headphones, ShieldCheck } from "lucide-react";

const benefits = [
  {
    icon: Video,
    title: "Без виїзду на об'єкт",
    description: "Працюємо дистанційно на основі ваших фото та відео. Економте час та гроші."
  },
  {
    icon: Clock,
    title: "Швидкі терміни",
    description: "Від 24 годин до тижня в залежності від обраного пакету. Термінові замовлення приймаються."
  },
  {
    icon: CreditCard,
    title: "Оплата після готовності",
    description: "Ми єдина компанія, яка не бере передоплату. Платите лише після повної готовності документа."
  },
  {
    icon: FileCheck,
    title: "Офіційний документ",
    description: "Висновок про Доступність для НСЗУ/Ліцензії відповідає всім вимогам ДБН В.2.2-40:2018."
  },
  {
    icon: Headphones,
    title: "Консультаційна підтримка",
    description: "Безкоштовна консультація по нормам ДБН та супровід при ліцензуванні (залежно від пакету)."
  },
  {
    icon: ShieldCheck,
    title: "Гарантія якості",
    description: "Гарантуємо прийняття документа або безкоштовно усунемо зауваження. До 100% повернення коштів."
  }
];

export const BenefitsSection = () => {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Чому обирають нас?
            </h2>
            <p className="text-xl text-muted-foreground">
              Максимальна зручність, швидкість та надійність у кожному пакеті
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="bg-background rounded-lg p-6 shadow-sm border">
                  <Icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
