import prisma from "../config/prisma.js";

/**
 * 1. Lấy tất cả thương hiệu đang hoạt động (isActive = true)
 */
export async function getAllBrands() {
  const brands = await prisma.brand.findMany({
    where: { isActive: true },
    orderBy: { name: "asc" },
  });

  if (brands && brands.length > 0) {
    return brands;
  } else {
    return [];
  }
}

/**
 * 2. Lấy thông tin chi tiết một thương hiệu theo slug
 */
export async function getBrandBySlug(slug: string) {
  const brand = await prisma.brand.findUnique({
    where: { slug },
  });

  if (brand) {
    return brand;
  } else {
    return null;
  }
}
