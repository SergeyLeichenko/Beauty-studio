export type PaymentMethod = "card" | "cash";

export interface CheckoutForm {
  name: string;
  phone: string;
  email: string;
  city: string;
  street: string;
  building: string;
  apartment: string;
  comment: string;
  paymentMethod: PaymentMethod;
}

export interface CheckoutOrder extends CheckoutForm {
  id: string;
  items: {
    productId: number;
    name: string;
    price: number;
    quantity: number;
  }[];
  totalPrice: number;
  createdAt: string;
}
