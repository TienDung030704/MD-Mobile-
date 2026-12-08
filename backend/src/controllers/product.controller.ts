import { Request, Response, NextFunction } from "express";
import * as productService from "../services/product.service.js";
import {
  validateProductQuery,
  validateProductSlug,
} from "../utils/product.validate.js";

/**
 * ========================================================================
 * PRODUCT CONTROLLER — Điều hướng và phản hồi API Sản phẩm
 * Chuẩn luồng: Nhận Request -> Validate -> Gọi Service truy vấn -> Trả JSON
 * Nếu có lỗi -> Đẩy sang error.middleware.ts qua hàm next(error)
 * ========================================================================
 */

/**
 * 1. LẤY TẤT CẢ SẢN PHẨM
 * Route: GET /api/products
 */
export const getProducts = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const check = validateProductQuery(req.query);
    if (!check.success) {
      return res.status(400).json({
        success: false,
        message: check.message,
      });
    }

    const products = await productService.getAllProducts(check.data);

    if (products && products.length > 0) {
      return res.status(200).json({
        success: true,
        message: "Lấy danh sách sản phẩm thành công",
        total: products.length,
        data: products,
      });
    } else {
      return res.status(200).json({
        success: true,
        message: "Không có sản phẩm phù hợp",
        total: 0,
        data: [],
      });
    }
  } catch (error) {
    next(error);
  }
};

/**
 * 2. LẤY SẢN PHẨM NỔI BẬT (FEATURED)
 * Route: GET /api/products/featured
 */
export const getFeaturedProducts = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const products = await productService.getFeaturedProducts();

    if (products && products.length > 0) {
      return res.status(200).json({
        success: true,
        message: "Lấy danh sách sản phẩm nổi bật thành công",
        total: products.length,
        data: products,
      });
    } else {
      return res.status(200).json({
        success: true,
        message: "Không có sản phẩm nổi bật nào",
        total: 0,
        data: [],
      });
    }
  } catch (error) {
    next(error);
  }
};

/**
 * 3. LẤY CHI TIẾT SẢN PHẨM THEO SLUG
 * Route: GET /api/products/:slug
 */
export const getProductBySlug = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const check = validateProductSlug(req.params);
    if (!check.success) {
      return res.status(400).json({
        success: false,
        message: check.message,
      });
    }

    const product = await productService.getProductBySlug(check.data.slug);

    if (product) {
      return res.status(200).json({
        success: true,
        message: "Lấy chi tiết sản phẩm thành công",
        data: product,
      });
    } else {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy sản phẩm với slug: ${check.data.slug}`,
      });
    }
  } catch (error) {
    next(error);
  }
};
