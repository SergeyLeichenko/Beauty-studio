  
import type { Product } from "./product";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}

export interface CartSummary {
  totalItems: number;
  totalPrice: number;
}
