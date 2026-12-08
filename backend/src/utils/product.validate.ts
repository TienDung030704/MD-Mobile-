import { z } from "zod";
import {
  createOptionalPositiveIntSchema,
  createSlugParamsSchema,
  validateSchema,
} from "./validate.util.js";

/**
 * Schema kiểm tra slug khi lấy chi tiết sản phẩm (GET /api/products/:slug)
 */
export const productSlugParamsSchema = createSlugParamsSchema("sản phẩm", 255);

/**
 * Schema kiểm tra query params khi lấy danh sách sản phẩm (GET /api/products)
 */
export const productListQuerySchema = z.object({
  category: z.string().trim().max(120, "Danh mục tối đa 120 ký tự").optional(),
  brand: z.string().trim().max(120, "Thương hiệu tối đa 120 ký tự").optional(),
  series: z.string().trim().max(120, "Dòng máy tối đa 120 ký tự").optional(),
  search: z.string().trim().max(200, "Từ khóa tìm kiếm tối đa 200 ký tự").optional(),
  page: createOptionalPositiveIntSchema("Số trang"),
  limit: createOptionalPositiveIntSchema("Giới hạn sản phẩm", 100),
});

/**
 * Validate params của API chi tiết sản phẩm
 */
export function validateProductSlug(params: unknown) {
  return validateSchema(productSlugParamsSchema, params);
}

/**
 * Validate query params của API danh sách sản phẩm
 */
export function validateProductQuery(query: unknown) {
  return validateSchema(productListQuerySchema, query);
}
