import NyxrioLogo from "./NyxrioLogo";
import { Instagram, Twitter } from "lucide-react";
import { SiTiktok } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-4 mb-4">
              <NyxrioLogo size="md" />
              <span className="text-2xl font-bold gradient-text">NYXRIO</span>
            </div>
            <p className="text-muted-foreground mb-4 max-w-md" data-testid="text-footer-description">
              Ropa urbana premium que define tu estilo. Únete a la revolución del streetwear con Nyxrio.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-footer-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-footer-twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-footer-tiktok"
              >
                <SiTiktok className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-shop-title">Compra</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-footer-tshirts">Camisetas</a></li>
              <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-footer-hoodies">Sudaderas</a></li>
              <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-footer-accessories">Accesorios</a></li>
              <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-footer-limited">Edición Limitada</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-support-title">Soporte</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-footer-size-guide">Guía de Tallas</a></li>
              <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-footer-shipping">Envíos y Devoluciones</a></li>
              <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-footer-faq">FAQ</a></li>
              <li><a href="#" className="hover:text-primary transition-colors" data-testid="link-footer-contact">Contacto</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm" data-testid="text-footer-copyright">
            © 2024 Nyxrio. Todos los derechos reservados.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors" data-testid="link-footer-terms">
              Términos
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors" data-testid="link-footer-privacy">
              Privacidad
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors" data-testid="link-footer-cookies">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
