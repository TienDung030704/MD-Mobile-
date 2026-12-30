import { z } from "zod";
import { validateSchema } from "./validate.util.js";

const vnPhoneRegex = /^(0|\+84)[0-9]{9,10}$/;

/**
 * Schema kiểm tra dữ liệu tạo đơn hàng (POST /api/orders)
 */
export const createOrderBodySchema = z.object({
  recipientName: z
    .string({ required_error: "Vui lòng nhập họ và tên người nhận" })
    .trim()
    .min(2, "Họ và tên cần tối thiểu 2 ký tự")
    .max(100, "Họ và tên tối đa 100 ký tự"),
  recipientPhone: z
    .string({ required_error: "Vui lòng nhập số điện thoại" })
    .trim()
    .transform((val) => val.replace(/\s+/g, ""))
    .refine(
      (val) => vnPhoneRegex.test(val),
      "Số điện thoại không hợp lệ (cần 10 chữ số)",
    ),
  shippingProvince: z
    .string({ required_error: "Vui lòng chọn Tỉnh / Thành phố" })
    .trim()
    .min(1, "Vui lòng chọn Tỉnh / Thành phố")
    .max(100),
  shippingDistrict: z
    .string({ required_error: "Vui lòng chọn Quận / Huyện" })
    .trim()
    .min(1, "Vui lòng chọn Quận / Huyện")
    .max(100),
  shippingWard: z
    .string({ required_error: "Vui lòng chọn Phường / Xã" })
    .trim()
    .min(1, "Vui lòng chọn Phường / Xã")
    .max(100),
  shippingAddress: z
    .string({ required_error: "Vui lòng nhập địa chỉ cụ thể" })
    .trim()
    .min(5, "Địa chỉ cụ thể cần tối thiểu 5 ký tự")
    .max(255),
  paymentMethod: z
    .enum(["COD", "BANK_TRANSFER", "VNPAY", "MOMO"], {
      errorMap: () => ({ message: "Phương thức thanh toán không hợp lệ" }),
    })
    .default("COD"),
  notes: z.string().trim().max(300, "Ghi chú tối đa 300 ký tự").optional(),
  itemIds: z.array(z.string().min(1)).optional(),
});

export type CreateOrderBody = z.infer<typeof createOrderBodySchema>;

/**
 * Validate body của API tạo đơn hàng
 */
export function validateCreateOrderBody(body: unknown) {
  return validateSchema(createOrderBodySchema, body);
}
