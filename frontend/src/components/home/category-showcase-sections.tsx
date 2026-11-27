import Link from "next/link";
import {
  ChevronRight,
  Smartphone,
  Tablet,
  Laptop,
  Headphones,
} from "lucide-react";

const HOME_SHOWCASE_CATEGORIES = [
  {
    id: "iphone",
    title: "iPhone",
    href: "/products?category=iphone",
    icon: Smartphone,
  },
  {
    id: "ipad",
    title: "iPad",
    href: "/products?category=ipad",
    icon: Tablet,
  },
  {
    id: "laptop",
    title: "Laptop",
    href: "/products?category=laptop",
    icon: Laptop,
  },
  {
    id: "accessories",
    title: "Phụ kiện",
    href: "/products?category=accessories",
    icon: Headphones,
  },
];

export function CategoryShowcaseSections() {
  return (
    <section
      id="featured-section"
      className="py-12 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 select-none"
    >
      {HOME_SHOWCASE_CATEGORIES.map((category) => {
        const Icon = category.icon;
        return (
          <div
            key={category.id}
            id={`category-frame-${category.id}`}
            className="rounded-3xl border border-[var(--header-border)] overflow-hidden bg-surfaceDark shadow-md transition-colors duration-300"
          >
            {/* Thanh tiêu đề trên cùng: Gradient màu chủ đạo Clay & Sage + Nút Xem thêm */}
            <div className="w-full px-6 py-4 sm:py-4.5 bg-gradient-to-r from-brandClay via-[#B8846E] to-brandSage flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Icon className="w-6 h-6 text-white shrink-0 drop-shadow-xs" />
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight drop-shadow-xs">
                  {category.title}
                </h2>
              </div>

              <Link
                href={category.href}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-white text-[#141715] hover:bg-brandSand font-display font-bold text-xs sm:text-sm shadow-sm hover:scale-[1.03] active:scale-[0.98] transition-all shrink-0"
              >
                <span>Xem thêm</span>
                <ChevronRight className="w-4 h-4 text-brandClay" />
              </Link>
            </div>

            {/* Lưới 5 cột khung sản phẩm chờ sẵn (1 hàng 5 thẻ rộng rãi chuẩn Flagship) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-x divide-y lg:divide-y-0 divide-[var(--header-border)]">
              {Array.from({ length: 5 }).map((_, cardIndex) => (
                <article
                  key={cardIndex}
                  className="group p-4 sm:p-5 lg:p-6 flex flex-col justify-between bg-surfaceDark hover:bg-brandSage/[0.04] transition-colors"
                >
                  {/* Nhãn % giảm giá góc trên bên phải */}
                  <div className="flex justify-end mb-3.5">
                    <div className="px-3 py-1.5 rounded-full bg-brandClay/15 border border-brandClay/30 flex items-center justify-center">
                      <div className="h-3 w-14 rounded bg-brandClay/40" />
                    </div>
                  </div>

                  {/* Khung ảnh sản phẩm */}
                  <div className="relative h-48 sm:h-56 lg:h-60 rounded-2xl bg-textPrimary/[0.03] border border-dashed border-brandSage/30 flex flex-col items-center justify-center gap-2.5 mb-5 group-hover:border-brandSage/60 transition-colors">
                    <div className="w-16 h-16 rounded-2xl bg-brandSage/10 border border-brandSage/20 flex items-center justify-center text-brandSage/60">
                      <Icon className="w-8 h-8" />
                    </div>
                    <span className="text-xs font-mono uppercase tracking-wider text-textSecondary/70">
                      Khung {category.title}
                    </span>
                  </div>

                  {/* Khung tên sản phẩm (2 dòng) */}
                  <div className="space-y-2 mb-5">
                    <div className="h-4.5 w-11/12 rounded bg-textPrimary/12" />
                    <div className="h-4 w-3/4 rounded bg-textPrimary/[0.07]" />
                  </div>

                  {/* Khung giá bán & trả góp ở đáy thẻ */}
                  <div className="pt-3.5 border-t border-[var(--header-border)] flex items-end justify-between gap-2">
                    {/* Cột trái: Giá giảm & giá gốc */}
                    <div className="space-y-2">
                      <div className="h-5 w-24 rounded bg-brandClay/25" />
                      <div className="h-3.5 w-16 rounded bg-textSecondary/20" />
                    </div>

                    {/* Cột phải: Trả trước */}
                    <div className="space-y-2 text-right">
                      <div className="h-3 w-16 rounded bg-textSecondary/15 ml-auto" />
                      <div className="h-4 w-20 rounded bg-brandSage/25 ml-auto" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
