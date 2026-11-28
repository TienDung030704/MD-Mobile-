import { z } from "zod";
import { validateSchema } from "./validate.util.js";

/**
 * Schema kiểm tra query khi lấy danh sách banner (GET /api/banners)
 */
export const bannerQuerySchema = z.object({
  position: z.preprocess(
    (val) => (val === "" || val === null ? undefined : val),
    z
      .string()
      .trim()
      .min(1, "Vị trí banner không được để trống")
      .max(50, "Vị trí banner tối đa 50 ký tự")
      .regex(
        /^[a-z0-9_-]+$/,
        "Vị trí banner chỉ được chứa chữ thường, số, gạch dưới hoặc gạch ngang",
      )
      .optional(),
  ),
});

/**
 * Validate query params của API danh sách banner
 */
export function validateBannerQuery(query: unknown) {
  return validateSchema(bannerQuerySchema, query);
}
