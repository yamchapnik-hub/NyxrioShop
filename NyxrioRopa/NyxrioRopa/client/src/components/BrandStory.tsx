import { Button } from "@/components/ui/button";

export default function BrandStory() {
  return (
    <section id="nosotros" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text" data-testid="text-brand-story-title">
              Nuestra Historia
            </h2>
            <p className="text-lg text-muted-foreground mb-6" data-testid="text-brand-story-p1">
              Nyxrio nació de la pasión por crear piezas únicas que representen la esencia del streetwear moderno. 
              Cada diseño cuenta una historia, cada prenda es una declaración de identidad.
            </p>
            <p className="text-lg text-muted-foreground mb-8" data-testid="text-brand-story-p2">
              Inspirados en la cultura urbana y el arte contemporáneo, desarrollamos colecciones que fusionan 
              comodidad, calidad y estilo vanguardista para quienes buscan destacar en cada momento.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="text-stat-year">2025</div>
                <div className="text-sm text-muted-foreground">Fundación</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2" data-testid="text-stat-colors">4</div>
                <div className="text-sm text-muted-foreground">Colores Disponibles</div>
              </div>
            </div>

            <Button 
              size="lg" 
              className="hover-lift"
              data-testid="button-learn-more"
            >
              Conocer Más
            </Button>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Equipo Nyxrio trabajando en nuevos diseños" 
              className="rounded-xl shadow-2xl"
              data-testid="img-brand-story"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
