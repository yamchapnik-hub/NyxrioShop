import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, Clock, Instagram, Twitter, MessageCircle } from "lucide-react";
import { SiTiktok, SiDiscord } from "react-icons/si";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement newsletter subscription
  };

  return (
    <section id="contacto" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Newsletter Section */}
          <Card className="bg-card border-border">
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold mb-4 gradient-text" data-testid="text-newsletter-title">
                Mantente al Día
              </h3>
              <p className="text-muted-foreground mb-6" data-testid="text-newsletter-description">
                Suscríbete para recibir noticias sobre nuevas colecciones, ofertas exclusivas y eventos especiales.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input 
                  type="email" 
                  placeholder="Tu correo electrónico"
                  className="bg-input border-border"
                  required
                  data-testid="input-newsletter-email"
                />
                <Button 
                  type="submit" 
                  className="w-full"
                  data-testid="button-newsletter-subscribe"
                >
                  Suscribirse
                </Button>
              </form>
              
              <div className="flex space-x-4 mt-8">
                <a 
                  href="#" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-instagram"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a 
                  href="#" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-twitter"
                >
                  <Twitter className="w-6 h-6" />
                </a>
                <a 
                  href="#" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-tiktok"
                >
                  <SiTiktok className="w-6 h-6" />
                </a>
                <a 
                  href="#" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-discord"
                >
                  <SiDiscord className="w-6 h-6" />
                </a>
              </div>
            </CardContent>
          </Card>

          {/* Customer Service */}
          <Card className="bg-card border-border">
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold mb-4 gradient-text" data-testid="text-customer-service-title">
                Atención al Cliente
              </h3>
              <p className="text-muted-foreground mb-6" data-testid="text-customer-service-description">
                ¿Tienes preguntas? Nuestro equipo está aquí para ayudarte con cualquier consulta sobre productos, pedidos o devoluciones.
              </p>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center space-x-4">
                  <Mail className="text-primary w-5 h-5" />
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-muted-foreground" data-testid="text-support-email">
                      support@nyxrio.com
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Phone className="text-primary w-5 h-5" />
                  <div>
                    <div className="font-semibold">Teléfono</div>
                    <div className="text-muted-foreground" data-testid="text-support-phone">
                      +34 900 123 456
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Clock className="text-primary w-5 h-5" />
                  <div>
                    <div className="font-semibold">Horario</div>
                    <div className="text-muted-foreground" data-testid="text-support-hours">
                      Lun - Vie: 9:00 - 18:00
                    </div>
                  </div>
                </div>
              </div>

              <Button 
                variant="secondary" 
                className="w-full"
                data-testid="button-live-chat"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Iniciar Chat en Vivo
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
