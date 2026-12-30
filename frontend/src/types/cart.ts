/**
 * Cart & Order Types
 */
import type { Product, ProductVariant } from "./product";

export interface CartItem {
  id: string; // unique item id in cart (combination of productId and variantId)
  productId: string;
  product: Pick<Product, "id" | "name" | "slug" | "thumbnail" | "price" | "originalPrice">;
  variant?: ProductVariant;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  totalQuantity: number;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
}

export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

export type PaymentMethod = "COD" | "VNPAY" | "MOMO" | "BANK_TRANSFER";

export interface ShippingAddress {
  fullName: string;
  phoneNumber: string;
  province: string;
  district: string;
  ward: string;
  streetAddress: string;
  notes?: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  variantId?: string | null;
  productName: string;
  variantName?: string | null;
  sku?: string | null;
  thumbnail?: string | null;
  price: number | string;
  quantity: number;
  totalPrice: number | string;
  createdAt?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string | null;
  recipientName: string;
  recipientPhone: string;
  shippingProvince: string;
  shippingDistrict: string;
  shippingWard: string;
  shippingAddress: string;
  paymentMethod: PaymentMethod;
  paymentStatus: "UNPAID" | "PAID" | "REFUNDED";
  status: OrderStatus;
  subtotal: number | string;
  shippingFee: number | string;
  discountAmount: number | string;
  total: number | string;
  notes?: string | null;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}
