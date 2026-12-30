import { z } from "zod";
import { phoneSchema } from "./auth-validation";

/**
 * Schema kiểm tra dữ liệu form thanh toán (Checkout)
 */
export const checkoutSchema = z.object({
  recipientName: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập họ và tên người nhận.")
    .min(2, "Họ và tên cần tối thiểu 2 ký tự.")
    .max(100, "Họ và tên tối đa 100 ký tự."),
  recipientPhone: phoneSchema,
  shippingProvince: z
    .string()
    .trim()
    .min(1, "Vui lòng chọn Tỉnh / Thành phố."),
  shippingDistrict: z
    .string()
    .trim()
    .min(1, "Vui lòng chọn Quận / Huyện."),
  shippingWard: z
    .string()
    .trim()
    .min(1, "Vui lòng chọn Phường / Xã."),
  shippingAddress: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập địa chỉ cụ thể.")
    .min(5, "Địa chỉ cụ thể cần tối thiểu 5 ký tự.")
    .max(255, "Địa chỉ tối đa 255 ký tự."),
  notes: z
    .string()
    .trim()
    .max(300, "Ghi chú tối đa 300 ký tự.")
    .optional(),
  paymentMethod: z.enum(["COD", "BANK_TRANSFER", "VNPAY", "MOMO"], {
    message: "Vui lòng chọn phương thức thanh toán hợp lệ.",
  }),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;
