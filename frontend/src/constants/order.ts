import type { OrderStatus, PaymentMethod } from "@/types/cart";

export const ORDER_STATUS_STYLE: Record<
  OrderStatus,
  { label: string; color: string }
> = {
  PENDING: {
    label: "Chờ xác nhận",
    color: "bg-amber-500/15 text-amber-500 border-amber-500/30",
  },
  CONFIRMED: {
    label: "Đã xác nhận",
    color: "bg-blue-500/15 text-blue-500 border-blue-500/30",
  },
  PROCESSING: {
    label: "Đang chuẩn bị",
    color: "bg-brandSage/15 text-brandSage border-brandSage/30",
  },
  SHIPPED: {
    label: "Đang giao hàng",
    color: "bg-brandClay/15 text-brandClay border-brandClay/30",
  },
  DELIVERED: {
    label: "Đã giao thành công",
    color: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30",
  },
  CANCELLED: {
    label: "Đã hủy",
    color: "bg-red-500/15 text-red-500 border-red-500/30",
  },
};

export const PAYMENT_METHOD_LABEL: Record<PaymentMethod, string> = {
  COD: "Thanh toán khi nhận hàng (COD)",
  BANK_TRANSFER: "Chuyển khoản ngân hàng",
  VNPAY: "Cổng thanh toán VNPay",
  MOMO: "Ví điện tử MoMo",
};

export const PAYMENT_STATUS_LABEL: Record<string, string> = {
  UNPAID: "Chưa thanh toán",
  PAID: "Đã thanh toán",
  REFUNDED: "Đã hoàn tiền",
};

export const ORDER_FILTER_TABS: { key: "ALL" | OrderStatus; label: string }[] =
  [
    { key: "ALL", label: "Tất cả" },
    { key: "PENDING", label: "Chờ xác nhận" },
    { key: "CONFIRMED", label: "Đã xác nhận" },
    { key: "SHIPPED", label: "Đang giao" },
    { key: "DELIVERED", label: "Đã giao" },
    { key: "CANCELLED", label: "Đã hủy" },
  ];

export const ORDER_PROGRESS_STEPS: { key: OrderStatus; label: string }[] = [
  { key: "PENDING", label: "Chờ xác nhận" },
  { key: "CONFIRMED", label: "Đã xác nhận" },
  { key: "PROCESSING", label: "Đang chuẩn bị" },
  { key: "SHIPPED", label: "Đang giao hàng" },
  { key: "DELIVERED", label: "Đã giao" },
];
