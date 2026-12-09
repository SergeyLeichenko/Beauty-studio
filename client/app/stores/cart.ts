import { defineStore } from "pinia";
import type { Product } from "@/types/product";

export interface CartItem {
  product: Product;
  quantity: number;
}

export const useCartStore = defineStore("cart", {
  state: () => ({
    items: [] as CartItem[],
  }),

  getters: {
    // Total number of product units in the cart
    totalItems(): number {
      return this.items.reduce((total, item) => total + item.quantity, 0);
    },

    // Total price of all products
    totalPrice(): number {
      return this.items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0,
      );
    },

    // Check whether the cart is empty
    isEmpty(): boolean {
      return this.items.length === 0;
    },
  },

  actions: {
    // Add a product to the cart
    addToCart(product: Product) {
      if (!product.inStock) return;

      const existingItem = this.items.find(
        (item) => item.product.id === product.id,
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        this.items.push({
          product,
          quantity: 1,
        });
      }
    },

    // Increase product quantity
    increaseQuantity(productId: number) {
      const item = this.items.find((item) => item.product.id === productId);

      if (item) {
        item.quantity += 1;
      }
    },

    // Decrease product quantity
    decreaseQuantity(productId: number) {
      const item = this.items.find((item) => item.product.id === productId);

      if (!item) return;

      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        this.removeFromCart(productId);
      }
    },

    // Remove a product from the cart
    removeFromCart(productId: number) {
      this.items = this.items.filter((item) => item.product.id !== productId);
    },

    // Clear the entire cart
    clearCart() {
      this.items = [];
    },
  },
});
