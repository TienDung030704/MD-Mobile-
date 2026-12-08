import prisma from "../config/prisma.js";
import type { ProductFilterQuery } from "../types/index.js";

/**
 * ========================================================================
 * PRODUCT SERVICE — Tầng xử lý truy vấn dữ liệu Sản phẩm dùng PRISMA ORM
 * Code ngắn gọn, cú pháp chuẩn ORM, dễ hiểu và dễ bảo trì
 * ========================================================================
 */

/**
 * 1. Lấy danh sách sản phẩm đang mở bán (hỗ trợ lọc theo danh mục, hãng, dòng máy)
 */
export async function getAllProducts(filters: ProductFilterQuery = {}) {
  const where: {
    status: "PUBLISHED";
    category?: { slug: string };
    brand?: { slug: string };
    name?: { contains: string };
  } = { status: "PUBLISHED" };

  if (filters.category) {
    where.category = { slug: filters.category };
  }
  if (filters.brand) {
    where.brand = { slug: filters.brand };
  }
  if (filters.series) {
    where.name = { contains: filters.series.replaceAll("-", " ") };
  } else if (filters.search) {
    where.name = { contains: filters.search };
  }

  const products = await prisma.product.findMany({
    where,
    include: {
      brand: {
        select: { id: true, name: true, slug: true, logoUrl: true },
      },
      category: {
        select: { id: true, name: true, slug: true },
      },
      variants: true,
    },
    orderBy: { createdAt: "desc" },
  });

  // Gắn thêm brand_name và category_name để tương thích với Frontend
  if (products && products.length > 0) {
    return products.map((p) => ({
      ...p,
      brand_name: p.brand?.name,
      category_name: p.category?.name,
    }));
  } else {
    return [];
  }
}

/**
 * 2. Lấy danh sách sản phẩm nổi bật cho trang chủ (isFeatured = true)
 */
export async function getFeaturedProducts() {
  const products = await prisma.product.findMany({
    where: {
      status: "PUBLISHED",
      isFeatured: true,
    },
    include: {
      brand: {
        select: { id: true, name: true, slug: true, logoUrl: true },
      },
      category: {
        select: { id: true, name: true, slug: true },
      },
    },
    orderBy: [{ rating: "desc" }, { createdAt: "desc" }],
  });

  if (products && products.length > 0) {
    return products.map((p) => ({
      ...p,
      brand_name: p.brand?.name,
      category_name: p.category?.name,
    }));
  } else {
    return [];
  }
}

/**
 * 3. Lấy chi tiết 1 sản phẩm theo slug
 */
export async function getProductBySlug(slug: string) {
  const product = await prisma.product.findFirst({
    where: {
      slug,
      status: "PUBLISHED",
    },
    include: {
      brand: true,
      category: true,
      images: true,
      variants: true,
    },
  });

  if (product) {
    return {
      ...product,
      brand_name: product.brand?.name,
      category_name: product.category?.name,
    };
  } else {
    return null;
  }
}
