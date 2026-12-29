import { z } from "zod";
import { validateSchema } from "./validate.util.js";

/**
 * Schema kiểm tra dữ liệu thêm sản phẩm vào giỏ hàng (POST /api/cart)
 */
export const addToCartBodySchema = z.object({
  productId: z
    .string({ required_error: "Vui lòng cung cấp productId" })
    .trim()
    .min(1, "Vui lòng cung cấp productId"),
  variantId: z.string().trim().min(1).optional(),
  quantity: z
    .number({ invalid_type_error: "Số lượng phải là số hợp lệ" })
    .int("Số lượng phải là số nguyên")
    .min(1, "Số lượng tối thiểu là 1")
    .max(99, "Số lượng tối đa mỗi lần thêm là 99")
    .default(1),
});

export type AddToCartBody = z.infer<typeof addToCartBodySchema>;

/**
 * Schema kiểm tra itemId khi xóa sản phẩm khỏi giỏ hàng (DELETE /api/cart/:itemId)
 */
export const cartItemIdParamsSchema = z.object({
  itemId: z
    .string({ required_error: "Vui lòng cung cấp itemId" })
    .trim()
    .min(1, "itemId không hợp lệ"),
});

/**
 * Validate body của API thêm sản phẩm vào giỏ hàng
 */
export function validateAddToCartBody(body: unknown) {
  return validateSchema(addToCartBodySchema, body);
}

/**
 * Validate params của API xóa sản phẩm khỏi giỏ hàng
 */
export function validateCartItemId(params: unknown) {
  return validateSchema(cartItemIdParamsSchema, params);
}

/**
 * Schema kiểm tra dữ liệu cập nhật số lượng (PATCH /api/cart/:itemId)
 */
export const updateCartBodySchema = z.object({
  quantity: z
    .number({
      required_error: "Vui lòng cung cấp số lượng",
      invalid_type_error: "Số lượng phải là số hợp lệ",
    })
    .int("Số lượng phải là số nguyên")
    .min(1, "Số lượng tối thiểu là 1")
    .max(99, "Số lượng tối đa là 99"),
});

export type UpdateCartBody = z.infer<typeof updateCartBodySchema>;

/**
 * Validate body của API cập nhật số lượng trong giỏ hàng
 */
export function validateUpdateCartBody(body: unknown) {
  return validateSchema(updateCartBodySchema, body);
}
