import { Request, Response } from "express";
import prisma from "../config/prisma.js";
import { validateBannerQuery } from "../utils/banner.validate.js";

/**
 * Route: GET /api/banners (Dùng Prisma ORM)
 */
export const getBanners = async (req: Request, res: Response) => {
  try {
    const check = validateBannerQuery(req.query);
    if (!check.success) {
      return res.status(400).json({
        success: false,
        message: check.message,
      });
    }

    const banners = await prisma.banner.findMany({
      where: {
        isActive: true,
        ...(check.data.position ? { position: check.data.position } : {}),
      },
      orderBy: { sortOrder: "asc" },
    });

    if (banners && banners.length > 0) {
      return res.status(200).json({
        success: true,
        message: "Lấy danh sách banner thành công",
        total: banners.length,
        data: banners,
      });
    } else {
      return res.status(200).json({
        success: true,
        message: "Không có banner nào",
        total: 0,
        data: [],
      });
    }
  } catch (error) {
    console.error("Lỗi getBanners:", error);
    return res.status(500).json({
      success: false,
      message: "Lỗi hệ thống khi tải danh sách banner",
    });
  }
};
