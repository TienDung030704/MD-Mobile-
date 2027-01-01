import type React from "react";
import {
  Smartphone,
  Tablet,
  Watch,
  Laptop,
  Headphones,
  Cable,
  Newspaper,
} from "lucide-react";
import type { DropdownItem } from "@/components/ui/dropdowns";

export interface NavCategoryItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  children?: DropdownItem[];
}

// Danh mục menu hàng 2 trên Header (Dropdown từ Điện Thoại đến Phụ kiện)
export const NAV_CATEGORIES: NavCategoryItem[] = [
  {
    label: "Điện Thoại",
    href: "/products/dien-thoai",
    icon: Smartphone,
    children: [
      { label: "Samsung Galaxy", href: "/products/samsung" },
      { label: "OPPO", href: "/products/oppo" },
      { label: "Honor", href: "/products/honor" },
      { label: "Xiaomi", href: "/products/xiaomi" },
    ],
  },
  {
    label: "iPhone",
    href: "/products/iphone",
    icon: Smartphone,
    children: [
      { label: "iPhone 18 Series", href: "/products/iphone-18" },
      { label: "iPhone 17 Series", href: "/products/iphone-17" },
      { label: "iPhone 16 Series", href: "/products/iphone-16" },
      { label: "iPhone Đã Qua Sử Dụng", href: "/products/iphone-cu" },
    ],
  },
  {
    label: "iPad",
    href: "/products/ipad",
    icon: Tablet,
    children: [
      { label: "iPad Pro", href: "/products/ipad-pro" },
      { label: "iPad Air", href: "/products/ipad-air" },
      { label: "iPad mini", href: "/products/ipad-mini" },
      { label: "iPad (A16)", href: "/products/ipad-a16" },
    ],
  },
  {
    label: "Watch",
    href: "/products/watch",
    icon: Watch,
    children: [
      { label: "Apple Watch Ultra", href: "/products/apple-watch-ultra" },
      {
        label: "Apple Watch Series 12",
        href: "/products/apple-watch-series-12",
      },
      {
        label: "Apple Watch Series 11",
        href: "/products/apple-watch-series-11",
      },
      { label: "Apple Watch SE 3", href: "/products/apple-watch-se-3" },
    ],
  },
  {
    label: "Mac",
    href: "/products/mac",
    icon: Laptop,
    children: [
      { label: "MacBook Pro", href: "/products/macbook-pro" },
      { label: "MacBook Air", href: "/products/macbook-air" },
      { label: "MacBook Neo", href: "/products/macbook-neo" },
      { label: "Mac mini", href: "/products/mac-mini" },
    ],
  },
  {
    label: "AirPods",
    href: "/products/airpods",
    icon: Headphones,
    children: [
      { label: "AirPods Pro", href: "/products/airpods-pro" },
      { label: "AirPods 4", href: "/products/airpods-4" },
      { label: "AirPods Max", href: "/products/airpods-max" },
      { label: "Loa & Tai nghe", href: "/products/loa-tai-nghe" },
    ],
  },
  {
    label: "Phụ kiện",
    href: "/products/phu-kien",
    icon: Cable,
    children: [
      { label: "Cốc & Cáp sạc", href: "/products/coc-cap-sac" },
      { label: "Pin sạc dự phòng", href: "/products/pin-sac-du-phong" },
     
    ],
  },
  {
    label: "Tin Tức",
    href: "/news",
    icon: Newspaper,
  },
];
