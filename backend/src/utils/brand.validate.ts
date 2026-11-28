import { createSlugParamsSchema, validateSchema } from "./validate.util.js";

/**
 * Schema kiểm tra slug khi lấy chi tiết thương hiệu (GET /api/brands/:slug)
 */
export const brandSlugParamsSchema = createSlugParamsSchema("thương hiệu", 120);

/**
 * Validate params của API chi tiết thương hiệu
 */
export function validateBrandSlug(params: unknown) {
  return validateSchema(brandSlugParamsSchema, params);
}
