import type { Product, Category, Order, OrderItem } from "@prisma/client";

// Re-exportar tipos de Prisma
export type { Product, Category, Order, OrderItem };

// Tipo de producto con images como string (compatible SQLite/PostgreSQL)
export type ProductRaw = Omit<Product, "images"> & { images: string };

// Tipos derivados y extendidos

export type ProductWithCategory = Product & {
  category: Category;
};

export type OrderWithItems = Order & {
  items: (OrderItem & {
    product: Product;
  })[];
};

// Tipos para el carrito (cliente)

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
}

// Tipos para formularios

export interface CheckoutFormData {
  email: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  notes?: string;
}

// Tipos para respuestas de acciones

export interface ActionResult<T = void> {
  success: boolean;
  data?: T;
  error?: string;
}

