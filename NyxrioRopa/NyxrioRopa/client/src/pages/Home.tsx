import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import BrandStory from "@/components/BrandStory";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <FeaturedProducts />
      <BrandStory />
      <Testimonials />
      <Contact />
      <Footer />
      
      {/* Floating Cart Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <CartDrawer>
          <Button 
            size="icon" 
            className="w-14 h-14 rounded-full shadow-lg hover:shadow-xl hover-lift"
            data-testid="button-floating-cart"
          >
            <ShoppingCart className="w-6 h-6" />
          </Button>
        </CartDrawer>
      </div>
    </div>
  );
}
