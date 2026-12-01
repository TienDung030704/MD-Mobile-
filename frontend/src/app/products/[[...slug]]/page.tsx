import { ProductList, type ProductListProps } from "@/components/products/product-list";
import { ProductDetail } from "@/components/products/product-detail";

// Bảng ánh xạ các slug danh mục/hãng/dòng máy -> điều kiện lọc sản phẩm
const SLUG_FILTERS: Record<string, ProductListProps> = {
  // Điện thoại
  "dien-thoai": { category: "smartphones", title: "Điện Thoại" },
  samsung: { category: "smartphones", brand: "samsung", title: "Samsung Galaxy" },
  oppo: { category: "smartphones", brand: "oppo", title: "OPPO" },
  honor: { category: "smartphones", brand: "honor", title: "Honor" },
  xiaomi: { category: "smartphones", brand: "xiaomi", title: "Xiaomi" },

  // iPhone
  iphone: { category: "smartphones", brand: "apple", title: "iPhone" },
  "iphone-18": { category: "smartphones", brand: "apple", series: "iphone-18", title: "iPhone 18 Series" },
  "iphone-17": { category: "smartphones", brand: "apple", series: "iphone-17", title: "iPhone 17 Series" },
  "iphone-16": { category: "smartphones", brand: "apple", series: "iphone-16", title: "iPhone 16 Series" },
  "iphone-cu": { category: "smartphones", brand: "apple", title: "iPhone Đã Qua Sử Dụng" },

  // iPad
  ipad: { category: "tablets", title: "iPad" },
  "ipad-pro": { category: "tablets", series: "ipad-pro", title: "iPad Pro" },
  "ipad-air": { category: "tablets", series: "ipad-air", title: "iPad Air" },
  "ipad-mini": { category: "tablets", series: "ipad-mini", title: "iPad mini" },
  "ipad-a16": { category: "tablets", series: "ipad-a16", title: "iPad (A16)" },

  // Watch
  watch: { category: "smartwatches", title: "Apple Watch" },
  "apple-watch-ultra": { category: "smartwatches", series: "ultra", title: "Apple Watch Ultra" },
  "apple-watch-series-12": { category: "smartwatches", series: "series-12", title: "Apple Watch Series 12" },
  "apple-watch-series-11": { category: "smartwatches", series: "series-11", title: "Apple Watch Series 11" },
  "apple-watch-se-3": { category: "smartwatches", series: "se-3", title: "Apple Watch SE 3" },

  // Mac
  mac: { category: "laptops", title: "Mac & Laptop" },
  "macbook-pro": { category: "laptops", series: "macbook-pro", title: "MacBook Pro" },
  "macbook-air": { category: "laptops", series: "macbook-air", title: "MacBook Air" },
  "macbook-neo": { category: "laptops", series: "macbook-neo", title: "MacBook Neo" },
  "mac-mini": { category: "laptops", series: "mac-mini", title: "Mac mini" },

  // AirPods & Âm thanh
  airpods: { category: "audio", title: "AirPods" },
  "airpods-pro": { category: "audio", series: "airpods-pro", title: "AirPods Pro" },
  "airpods-4": { category: "audio", series: "airpods-4", title: "AirPods 4" },
  "airpods-max": { category: "audio", series: "airpods-max", title: "AirPods Max" },
  "loa-tai-nghe": { category: "audio", title: "Loa & Tai nghe" },

  // Phụ kiện
  "phu-kien": { category: "accessories", title: "Phụ Kiện" },
  "coc-cap-sac": { category: "accessories", title: "Cốc & Cáp sạc" },
  "pin-sac-du-phong": { category: "accessories", title: "Pin sạc dự phòng" },
  "op-lung-bao-da": { category: "accessories", title: "Ốp lưng & Bao da" },
  "mieng-dan-man-hinh": { category: "accessories", title: "Miếng dán màn hình" },
};

export default async function ProductsDynamicPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug = [] } = await params;

  // Lấy từ khóa trên URL (VD: /products/xiaomi -> currentSlug = "xiaomi")
  const currentSlug = slug[0];

  // 1. Vào "/products" (không có slug) -> Hiện tất cả sản phẩm
  if (!currentSlug) {
    return <ProductList title="Tất Cả Sản Phẩm" />;
  }

  // 2. Slug nằm trong bảng danh mục -> Hiện danh sách sản phẩm đã lọc
  const categoryFilter = SLUG_FILTERS[currentSlug];
  if (categoryFilter) {
    return <ProductList {...categoryFilter} />;
  }

  // 3. Không phải danh mục -> Hiện trang chi tiết máy (/products/iphone-16-pro-max-256gb)
  return <ProductDetail slug={currentSlug} />;
}
