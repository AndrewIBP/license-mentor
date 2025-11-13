import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail, Phone } from "lucide-react";
import { ContactFormDialog } from "@/components/ContactFormDialog";

export const ContactSection = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Замовити консультацію
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Зв'яжіться з нами зручним способом
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="default" 
              size="lg"
              onClick={() => setIsDialogOpen(true)}
              className="text-lg px-8 py-6 h-auto"
            >
              <Mail className="mr-2" />
              Надіслати заявку
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              asChild
              className="text-lg px-8 py-6 h-auto"
            >
              <a href="tel:+380000000000">
                <Phone className="mr-2" />
                Подзвонити
              </a>
            </Button>
          </div>
        </div>
      </div>

      <ContactFormDialog 
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />
    </section>
  );
};
