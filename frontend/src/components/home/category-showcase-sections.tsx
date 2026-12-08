"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  Smartphone,
  Tablet,
  Laptop,
  Headphones,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { fetchProducts } from "@/services/product.service";
import { formatPrice } from "@/utils/format-price";
import type { Product } from "@/types";

const HOME_SHOWCASE_CATEGORIES = [
  {
    id: "iphone",
    title: "iPhone",
    href: "/products/iphone",
    categorySlug: "smartphones",
    brandSlug: "apple",
    icon: Smartphone,
  },
  {
    id: "ipad",
    title: "iPad",
    href: "/products/ipad",
    categorySlug: "tablets",
    icon: Tablet,
  },
  {
    id: "laptop",
    title: "Laptop",
    href: "/products/mac",
    categorySlug: "laptops",
    icon: Laptop,
  },
  {
    id: "accessories",
    title: "Phụ kiện",
    href: "/products/phu-kien",
    categorySlug: "accessories",
    icon: Headphones,
  },
];

// Lấy đúng 5 sản phẩm cho từng mục trên Trang chủ
function getCategoryProducts(
  products: Product[],
  categorySlug: string,
  brandSlug?: string,
) {
  // 1. Lọc đúng danh mục
  let result = products.filter(
    (p) => typeof p.category === "object" && p.category?.slug === categorySlug,
  );

  // 2. Nếu có hãng (VD: mục iPhone -> hãng apple) thì lọc thêm
  if (brandSlug) {
    result = result.filter(
      (p) => typeof p.brand === "object" && p.brand?.slug === brandSlug,
    );
  }

  // 3. Cắt lấy đúng 5 sản phẩm đầu tiên
  return result.slice(0, 5);
}

export function CategoryShowcaseSections() {
  const dispatch = useDispatch<AppDispatch>();
  const products = useSelector((state: RootState) => state.product.products);
  const loading = useSelector((state: RootState) => state.product.loading);

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  return (
    <section
      id="featured-section"
      className="py-12 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 select-none"
    >
      {HOME_SHOWCASE_CATEGORIES.map((category) => {
        const Icon = category.icon;
        const items = getCategoryProducts(
          products,
          category.categorySlug,
          category.brandSlug,
        );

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

            {/* Lưới 5 cột sản phẩm */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-x divide-y lg:divide-y-0 divide-[var(--header-border)]">
              {loading && products.length === 0
                ? Array.from({ length: 5 }).map((_, cardIndex) => (
                    <article
                      key={cardIndex}
                      className="p-4 sm:p-5 lg:p-6 flex flex-col justify-between bg-surfaceDark animate-pulse"
                    >
                      <div className="flex justify-end mb-3.5">
                        <div className="h-6 w-16 rounded-full bg-brandClay/15" />
                      </div>
                      <div className="h-48 sm:h-56 lg:h-60 rounded-2xl bg-textPrimary/[0.04] mb-5" />
                      <div className="space-y-2 mb-5">
                        <div className="h-4 w-11/12 rounded bg-textPrimary/10" />
                        <div className="h-4 w-3/4 rounded bg-textPrimary/[0.06]" />
                      </div>
                      <div className="pt-3.5 border-t border-[var(--header-border)] flex justify-between">
                        <div className="h-5 w-24 rounded bg-brandClay/20" />
                        <div className="h-4 w-16 rounded bg-brandSage/20" />
                      </div>
                    </article>
                  ))
                : items.map((product) => {
                    const priceNum = Number(product.price) || 0;
                    const originalPriceNum = Number(product.originalPrice) || 0;
                    const discount = Number(product.discountPercentage) || 0;

                    return (
                      <Link
                        key={product.id}
                        href={`/products/${product.slug}`}
                        className="group p-4 sm:p-5 lg:p-6 flex flex-col justify-between bg-surfaceDark hover:bg-brandSage/[0.04] transition-colors"
                      >
                        {/* Nhãn % giảm giá góc trên bên phải */}
                        <div className="flex justify-end min-h-[28px] mb-3">
                          {discount > 0 && (
                            <span className="px-2.5 py-1 rounded-full bg-brandClay/15 border border-brandClay/30 text-[11px] font-bold text-brandClay">
                              Giảm {discount}%
                            </span>
                          )}
                        </div>

                        {/* Ảnh sản phẩm */}
                        <div className="relative h-48 sm:h-56 lg:h-60 rounded-2xl bg-textPrimary/[0.02] flex items-center justify-center overflow-hidden mb-4">
                          {product.thumbnail ? (
                            <Image
                              src={product.thumbnail}
                              alt={product.name}
                              fill
                              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                              unoptimized
                              className="object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <Icon className="w-10 h-10 text-brandSage/50" />
                          )}
                        </div>

                        {/* Tên sản phẩm */}
                        <h3 className="font-bold text-xs sm:text-sm text-textPrimary group-hover:text-brandClay transition-colors line-clamp-2 leading-snug min-h-[2.5rem] mb-4">
                          {product.name}
                        </h3>

                        {/* Giá bán & trả góp ở đáy thẻ */}
                        <div className="pt-3.5 border-t border-[var(--header-border)] flex items-end justify-between gap-2">
                          <div>
                            <div className="font-price font-black text-sm sm:text-base text-brandClay leading-tight">
                              {formatPrice(priceNum)}
                            </div>
                            {originalPriceNum > priceNum && (
                              <div className="font-price text-[11px] text-textSecondary line-through mt-0.5">
                                {formatPrice(originalPriceNum)}
                              </div>
                            )}
                          </div>

                          <div className="text-right shrink-0">
                            <div className="text-[10px] text-textSecondary">
                              Trả góp
                            </div>
                            <div className="text-xs font-bold text-brandSage">
                              0% lãi suất
                            </div>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
            </div>
          </div>
        );
      })}
    </section>
  );
}
