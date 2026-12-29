import type { CartItem } from "@/types/cart";

/** Tính tổng số lượng và tổng tiền từ danh sách sản phẩm trong giỏ */
export function calculateCartSummary(items: CartItem[] = []) {
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) =>
      sum + Number(item.variant?.price ?? item.product.price) * item.quantity,
    0,
  );
  const discount = 0;
  const shippingFee = 0;
  const total = subtotal - discount + shippingFee;

  return {
    totalQuantity,
    subtotal,
    discount,
    shippingFee,
    total,
  };
}
