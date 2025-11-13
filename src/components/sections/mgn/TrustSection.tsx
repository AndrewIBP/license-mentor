import { Shield, CheckCircle } from "lucide-react";

export const TrustSection = () => {
  return (
    <section className="py-12 bg-muted/50">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">
            100% Довіра!
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <Shield className="w-12 h-12 text-primary flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold mb-2">Без передоплати</h3>
                <p className="text-muted-foreground">
                  Оплата після готовності
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <CheckCircle className="w-12 h-12 text-primary flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold mb-2">Ви платите лише за результат</h3>
                <p className="text-muted-foreground">
                  Гарантуємо якість та прийняття документа
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
