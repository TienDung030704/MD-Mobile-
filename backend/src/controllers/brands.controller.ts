import { Request, Response } from "express";
import * as brandService from "../services/brand.service.js";
import { validateBrandSlug } from "../utils/brand.validate.js";

/**
 * ========================================================================
 * BRAND CONTROLLER — Điều hướng và phản hồi API Thương hiệu
 * ========================================================================
 */

/**
 * 1. LẤY TẤT CẢ THƯƠNG HIỆU
 * Route: GET /api/brands
 */
export const getBrands = async (_req: Request, res: Response) => {
  try {
    const brands = await brandService.getAllBrands();

    if (brands && brands.length > 0) {
      return res.status(200).json({
        success: true,
        message: "Lấy danh sách thương hiệu thành công",
        total: brands.length,
        data: brands,
      });
    } else {
      return res.status(200).json({
        success: true,
        message: "Không có thương hiệu nào",
        total: 0,
        data: [],
      });
    }
  } catch (error) {
    console.error("Lỗi getBrands:", error);
    return res.status(500).json({
      success: false,
      message: "Lỗi hệ thống khi tải danh sách thương hiệu",
    });
  }
};

/**
 * 2. LẤY CHI TIẾT THƯƠNG HIỆU THEO SLUG
 * Route: GET /api/brands/:slug
 */
export const getBrandBySlug = async (req: Request, res: Response) => {
  try {
    const check = validateBrandSlug(req.params);
    if (!check.success) {
      return res.status(400).json({
        success: false,
        message: check.message,
      });
    }

    const brand = await brandService.getBrandBySlug(check.data.slug);

    if (brand) {
      return res.status(200).json({
        success: true,
        message: "Lấy thông tin thương hiệu thành công",
        data: brand,
      });
    } else {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy thương hiệu: ${check.data.slug}`,
      });
    }
  } catch (error) {
    console.error("Lỗi getBrandBySlug:", error);
    return res.status(500).json({
      success: false,
      message: "Lỗi hệ thống khi tải thông tin thương hiệu",
    });
  }
};
