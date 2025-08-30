import { type Product, type CartItem, type InsertCartItem } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  // Cart operations
  getCartItems(): Promise<CartItem[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: string, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: string): Promise<boolean>;
  clearCart(): Promise<void>;
  
  // Product operations
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
}

export class MemStorage implements IStorage {
  private cartItems: Map<string, CartItem>;
  private products: Map<string, Product>;

  constructor() {
    this.cartItems = new Map();
    this.products = new Map();
    
    // Initialize with your Nyxrio t-shirt in different colors
    const baseProduct: Product = {
      id: "nyxrio-tshirt",
      name: "Camiseta Nyxrio Original",
      description: "Camiseta premium con impresión térmica de alta calidad del logo y diseño exclusivo en la espalda",
      price: "25.99",
      originalPrice: null,
      category: "Camisetas",
      imageUrl: "/assets/camiseta nyxrio_1756547059209.png",
      colors: ["purple", "black", "white", "gray"],
      sizes: ["S", "M", "L", "XL"],
      featured: true,
      inStock: true,
      rating: "0",
      reviewCount: 0,
    };
    
    this.products.set(baseProduct.id, baseProduct);
  }

  async getCartItems(): Promise<CartItem[]> {
    return Array.from(this.cartItems.values());
  }

  async addToCart(insertItem: InsertCartItem): Promise<CartItem> {
    // Check if item with same product, size, and color already exists
    const existingItem = Array.from(this.cartItems.values()).find(
      item => item.productId === insertItem.productId && 
               item.size === insertItem.size && 
               item.color === insertItem.color
    );

    const quantity = insertItem.quantity || 1;

    if (existingItem) {
      // Update quantity if item already exists
      existingItem.quantity += quantity;
      this.cartItems.set(existingItem.id, existingItem);
      return existingItem;
    } else {
      // Create new cart item
      const id = randomUUID();
      const cartItem: CartItem = {
        id,
        productId: insertItem.productId,
        quantity,
        size: insertItem.size || null,
        color: insertItem.color || null,
      };
      this.cartItems.set(id, cartItem);
      return cartItem;
    }
  }

  async updateCartItem(id: string, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (item) {
      item.quantity = quantity;
      this.cartItems.set(id, item);
      return item;
    }
    return undefined;
  }

  async removeFromCart(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(): Promise<void> {
    this.cartItems.clear();
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }
}

export const storage = new MemStorage();
