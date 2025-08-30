import { Button } from "@/components/ui/button";
import NyxrioLogo from "./NyxrioLogo";
import { useEffect, useState } from "react";

export default function HeroSection() {
  const [shouldAnimateLogo, setShouldAnimateLogo] = useState(false);

  useEffect(() => {
    // Trigger logo animation on component mount
    setShouldAnimateLogo(true);
  }, []);

  const scrollToProducts = () => {
    const element = document.getElementById('productos');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 parallax opacity-30"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <NyxrioLogo size="xl" animate={shouldAnimateLogo} className="mx-auto mb-6" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black mb-6 gradient-text" data-testid="text-hero-title">
          NYXRIO
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-4" data-testid="text-hero-subtitle">
          Ropa Urbana Premium
        </p>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto" data-testid="text-hero-description">
          Descubre nuestra colección exclusiva de streetwear que combina estilo urbano con calidad premium. 
          Cada pieza está diseñada para quienes no temen destacar.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="hover-lift"
            onClick={scrollToProducts}
            data-testid="button-explore-collection"
          >
            Explorar Colección
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            data-testid="button-view-lookbook"
          >
            Ver Lookbook
          </Button>
        </div>
      </div>
    </section>
  );
}
