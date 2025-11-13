import { FileText, Scale, Accessibility, ExternalLink } from "lucide-react";

export const InfoSection = () => {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Про Висновок про доступність
            </h2>
            <p className="text-xl text-muted-foreground">
              Офіційна інформація та нормативна база
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-background rounded-lg p-8 shadow-sm border">
              <FileText className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-4">Що це за документ?</h3>
              <p className="text-muted-foreground leading-relaxed">
                Висновок про доступність маломобільних груп населення до приміщення є{" "}
                <span className="font-bold text-foreground">обов'язковим документом</span> для ведення бізнесу в Україні. 
                Документ підтверджує вільний доступ до будівель та приміщень для маломобільних груп населення.
              </p>
            </div>

            <div className="bg-background rounded-lg p-8 shadow-sm border">
              <Scale className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold mb-4">Законодавча база</h3>
              <p className="text-muted-foreground leading-relaxed">
                Такі зміни відбулися в результаті набрання чинності змін до Постанови кабінету міністрів України. 
                Суб'єкти господарювання, які отримали ліцензію на медичну практику раніше, зобов'язані подати 
                такий документ до органу ліцензування.
              </p>
            </div>
          </div>

          <div className="bg-background rounded-lg p-8 shadow-sm border mb-8">
            <Accessibility className="w-12 h-12 text-primary mb-4" />
            <h3 className="text-2xl font-bold mb-4">Вимоги до доступності</h3>
            <p className="text-muted-foreground mb-4">
              Будівлі повинні бути обладнаними спеціальними елементами згідно з ДБН В.2.2-40:2018:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-muted-foreground">
                  Пандуси, спеціальні підйомники для людей з порушеннями опорно-рухового апарату
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-muted-foreground">
                  Тактильна підлогова плитка, таблиці шрифтом Брайля для людей з порушеннями зору
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-muted-foreground">
                  Дублювання звукової інформації текстами для людей з порушеннями слуху
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-primary/5 rounded-lg p-8 border border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Офіційні документи та нормативи</h3>
            <div className="space-y-4">
              <a 
                href="https://zakon.rada.gov.ua/laws/show/285-2016-%D0%BF#Text"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-primary hover:underline group"
              >
                <ExternalLink className="w-5 h-5 flex-shrink-0 mt-1" />
                <span>
                  Постанова КМУ № 285 від 2 березня 2016 р. «Про затвердження Ліцензійних умов провадження 
                  господарської діяльності з медичної практики»
                </span>
              </a>
              <a 
                href="https://ips.ligazakon.net/document/view/DBN00053?an=9&ed=2018_11_30"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-primary hover:underline group"
              >
                <ExternalLink className="w-5 h-5 flex-shrink-0 mt-1" />
                <span>
                  Державні будівельні норми України В.2.2-40:2018 «Інклюзивність будівель і споруд»
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
