import { FileText, Camera, Clock, CheckCircle } from "lucide-react";

const steps = [
  {
    number: "1",
    icon: FileText,
    title: "Заповніть форму",
    description: "Надайте базову інформацію про ваш об'єкт у простій онлайн-формі"
  },
  {
    number: "2",
    icon: Camera,
    title: "Надішліть фото/відео",
    description: "Зробіть фотофіксацію приміщень за нашим чек-листом (допоможемо скласти)"
  },
  {
    number: "3",
    icon: Clock,
    title: "Очікуйте готовність",
    description: "Наші експерти опрацюють дані та підготують офіційний Висновок"
  },
  {
    number: "4",
    icon: CheckCircle,
    title: "Отримайте документ",
    description: "Отримайте готовий Висновок та оплатіть після перевірки якості"
  }
];

export const ProcessSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Як це працює?
            </h2>
            <p className="text-xl text-muted-foreground">
              Простий процес у 4 кроки до отримання офіційного документа
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="relative">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-4">
                      {step.number}
                    </div>
                    <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-accent/10 border border-accent/30 rounded-lg p-6 max-w-3xl mx-auto">
            <div className="flex items-start gap-4">
              <div className="text-4xl">💡</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Важлива порада</h3>
                <p className="text-muted-foreground">
                  Якщо у вас є час (5-7 днів) і ви на 100% впевнені, що ваш об'єкт ідеальний — обирайте ЕКОНОМ. 
                  Але якщо хочете страховку та швидкість — пакет ПРІОРИТЕТ за лише 1000 грн більше дасть вам 
                  спокій та детальний план дій.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
