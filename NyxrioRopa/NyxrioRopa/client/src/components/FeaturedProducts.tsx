import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Star } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { type Product } from "@shared/schema";
import nyxrioShirt from "@assets/camiseta nyxrio_1756547059209.png";

export default function FeaturedProducts() {
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const { addToCart } = useCart();
  const { toast } = useToast();

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const handleAddToCart = async (product: Product) => {
    const selectedColor = selectedColors[product.id];
    const selectedSize = selectedSizes[product.id];

    if (!selectedColor) {
      toast({
        title: "Selecciona un color",
        description: "Por favor selecciona un color antes de agregar al carrito",
        variant: "destructive",
      });
      return;
    }

    if (!selectedSize) {
      toast({
        title: "Selecciona una talla",
        description: "Por favor selecciona una talla antes de agregar al carrito",
        variant: "destructive",
      });
      return;
    }

    try {
      await addToCart({
        productId: product.id,
        quantity: 1,
        color: selectedColor,
        size: selectedSize,
      });

      toast({
        title: "¡Agregado al carrito!",
        description: `${product.name} - ${selectedColor.charAt(0).toUpperCase() + selectedColor.slice(1)} - Talla ${selectedSize}`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "No se pudo agregar el producto al carrito",
        variant: "destructive",
      });
    }
  };

  const colorMap: Record<string, string> = {
    purple: "bg-purple-500",
    black: "bg-black",
    white: "bg-white border-2 border-gray-300",
    gray: "bg-gray-800",
  };

  const colorNames: Record<string, string> = {
    purple: "Morado",
    black: "Negro", 
    white: "Blanco",
    gray: "Gris"
  };

  if (isLoading) {
    return (
      <section id="productos" className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded w-64 mx-auto mb-4"></div>
              <div className="h-4 bg-muted rounded w-96 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="productos" className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text" data-testid="text-products-title">
            Nuestra Colección
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-products-subtitle">
            Camiseta Nyxrio Original disponible en múltiples colores
          </p>
        </div>

        <div className="flex justify-center">
          {products.map((product) => (
            <Card key={product.id} className="product-card bg-background border-border hover-lift max-w-md w-full">
              <CardContent className="p-6">
                <div className="relative mb-6">
                  <img 
                    src={nyxrioShirt} 
                    alt={product.name}
                    className="w-full h-64 object-cover rounded-lg"
                    data-testid={`img-product-${product.id}`}
                  />
                  <Badge 
                    variant="default" 
                    className="absolute top-4 right-4"
                    data-testid={`badge-product-${product.id}`}
                  >
                    Disponible
                  </Badge>
                </div>
                
                <h3 className="text-xl font-bold mb-2" data-testid={`text-product-name-${product.id}`}>
                  {product.name}
                </h3>
                <p className="text-muted-foreground mb-4" data-testid={`text-product-description-${product.id}`}>
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-primary" data-testid={`text-product-price-${product.id}`}>
                      €{product.price}
                    </span>
                  </div>
                </div>
                
                {/* Color Selection */}
                <div className="mb-4">
                  <label className="text-sm font-medium mb-2 block">Color:</label>
                  <div className="flex gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColors(prev => ({ ...prev, [product.id]: color }))}
                        className={`w-8 h-8 rounded-full border-2 ${colorMap[color]} ${
                          selectedColors[product.id] === color ? 'border-primary border-4' : 'border-border hover:border-primary'
                        } ${color === 'white' ? 'shadow-md' : ''}`}
                        data-testid={`button-color-${product.id}-${color}`}
                        title={colorNames[color]}
                      />
                    ))}
                  </div>
                  {selectedColors[product.id] && (
                    <p className="text-sm text-muted-foreground mt-1" data-testid={`text-selected-color-${product.id}`}>
                      Seleccionado: {colorNames[selectedColors[product.id]]}
                    </p>
                  )}
                </div>

                {/* Size Selection */}
                <div className="mb-4">
                  <label className="text-sm font-medium mb-2 block">Talla:</label>
                  <Select
                    value={selectedSizes[product.id] || ""}
                    onValueChange={(value) => setSelectedSizes(prev => ({ ...prev, [product.id]: value }))}
                  >
                    <SelectTrigger data-testid={`select-size-${product.id}`}>
                      <SelectValue placeholder="Selecciona una talla" />
                    </SelectTrigger>
                    <SelectContent>
                      {product.sizes.map((size) => (
                        <SelectItem key={size} value={size}>
                          {size}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <Button 
                  className="w-full"
                  onClick={() => handleAddToCart(product)}
                  data-testid={`button-add-to-cart-${product.id}`}
                >
                  Agregar al Carrito
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="secondary" 
            size="lg"
            data-testid="button-view-all-colors"
          >
            Ver Todos los Colores
          </Button>
        </div>
      </div>
    </section>
  );
}
