/**
 * Global Constants & Configurations for MD Mobile
 */

export const SITE_CONFIG = {
  name: "MD Mobile",
  shortName: "MDMobile",
  description:
    "Hệ thống bán lẻ điện thoại di động, máy tính bảng và phụ kiện chính hãng hàng đầu.",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ogImage: "/og-image.jpg",
  contact: {
    hotline: "1900 1234",
    phone: "0987 654 321",
    email: "support@mdmobile.vn",
    address: "123 Đường Điện Biên Phủ, Quận 1, TP. Hồ Chí Minh",
    workingHours: "08:00 - 21:30 hàng ngày",
  },
  socials: {
    facebook: "https://facebook.com/mdmobile",
    youtube: "https://youtube.com/@mdmobile",
    tiktok: "https://tiktok.com/@mdmobile",
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Trang chủ", href: "/" },
  { label: "Điện thoại", href: "/products/dien-thoai" },
  { label: "Apple (iPhone)", href: "/products/iphone" },
  { label: "Samsung", href: "/products/samsung" },
  { label: "Phụ kiện", href: "/products/phu-kien" },
  { label: "Khuyến mãi", href: "/promotions", badge: "Hot" },
] as const;

export const STORAGE_KEYS = {
  CART: "md_mobile_cart",
  THEME: "md_mobile_theme",
  AUTH_TOKEN: "md_mobile_token",
  RECENTLY_VIEWED: "md_mobile_recent_products",
} as const;

export const DEFAULT_PAGINATION = {
  PAGE: 1,
  LIMIT: 12,
} as const;

export * from "./order";
export * from "./header";
