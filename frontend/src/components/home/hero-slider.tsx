"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import { Sparkles, ChevronRight } from "lucide-react";
import type { HeroBannerItem } from "@/types";

// Swiper CSS styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

interface DBBannerRow {
  id: string;
  title: string;
  subtitle: string | null;
  image_url: string;
  link_url: string | null;
}

interface HeroSliderProps {
  banners?: HeroBannerItem[];
}

export function HeroSlider({ banners: initialBanners }: HeroSliderProps = {}) {
  const [fetchedBanners, setFetchedBanners] = useState<HeroBannerItem[]>([]);

  // Tự động tải banner thật từ MySQL qua API nếu không truyền props banners
  useEffect(() => {
    if (initialBanners !== undefined) return;
    let cancelled = false;

    async function loadBanners() {
      try {
        const res = await fetch("/api/banners");
        if (!res.ok) return;
        const json = await res.json();
        if (
          !cancelled &&
          json.success &&
          Array.isArray(json.data) &&
          json.data.length > 0
        ) {
          const mapped: HeroBannerItem[] = (json.data as DBBannerRow[]).map(
            (b, idx) => ({
              id: idx + 1,
              title: b.title,
              subtitle:
                b.subtitle ||
                "Khám phá siêu phẩm công nghệ đỉnh cao tại MD Mobile Flagship Store",
              image: b.image_url,
              badge: "FLAGSHIP MỚI 2026",
              ctaText: "Khám Phá Ngay",
              link: b.link_url || "#featured-section",
              accentColor: "from-brandSage/30 via-transparent to-brandClay/20",
            }),
          );
          setFetchedBanners(mapped);
        }
      } catch (err) {
        console.error("Lỗi tải banners:", err);
      }
    }

    loadBanners();
    return () => {
      cancelled = true;
    };
  }, [initialBanners]);

  const banners = initialBanners ?? fetchedBanners;

  if (banners.length === 0) {
    return (
      <section
        id="hero-section"
        className="relative w-full overflow-hidden select-none border-b border-black/10 dark:border-white/10"
      >
        <div className="w-full h-[360px] sm:h-[460px] bg-surfaceDark flex flex-col items-center justify-center text-center p-6">
          <div className="w-12 h-12 rounded-full bg-brandSage/20 border border-brandSage/40 flex items-center justify-center text-brandSage mb-4">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-textPrimary mb-2">
            MD Mobile Flagship Store
          </h2>
          <p className="text-sm text-textSecondary max-w-md">
            Hệ thống đang đồng bộ hóa các chương trình ưu đãi Flagship từ cơ sở
            dữ liệu.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="hero-section"
      className="relative w-full overflow-hidden select-none border-b border-black/10 dark:border-white/10"
    >
      <div className="relative w-full overflow-hidden group">
        <Swiper
          modules={[Autoplay, Pagination, Navigation, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={900}
          loop={banners.length > 1}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{
            clickable: true,
            bulletClass: "custom-bullet",
            bulletActiveClass: "custom-bullet-active",
          }}
          navigation={true}
          className="w-full h-[460px] sm:h-[540px] md:h-[620px] lg:h-[680px] xl:h-[720px]"
        >
          {banners.map((banner) => (
            <SwiperSlide
              key={banner.id}
              className="relative w-full h-full bg-[var(--bg-primary)]"
            >
              <div className="relative w-full h-full">
                <Image
                  src={banner.image}
                  alt={banner.title}
                  fill
                  priority={banner.id === 1}
                  className="object-cover object-center transform transition-transform duration-1000 scale-100 hover:scale-105"
                  sizes="100vw"
                />

                {/* Dark overlay gradients for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)]/50 to-transparent md:bg-gradient-to-r md:from-[var(--bg-primary)]/90 md:via-[var(--bg-primary)]/60 md:to-transparent" />
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${banner.accentColor} mix-blend-screen pointer-events-none`}
                />

                {/* Content */}
                <div className="max-w-7xl mx-auto h-full px-6 sm:px-10 md:px-16 lg:px-20 flex flex-col justify-end md:justify-center relative z-10 pb-14 md:pb-0">
                  <div className="max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/5 dark:bg-white/10 backdrop-blur-md border border-black/10 dark:border-white/15 text-xs sm:text-sm font-medium text-brandSage mb-3 md:mb-4">
                      <Sparkles className="w-3.5 h-3.5 text-brandClay animate-pulse" />
                      <span>{banner.badge}</span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-textPrimary dark:text-white tracking-tight leading-[1.08] mb-3 md:mb-4 drop-shadow-sm">
                      {banner.title}
                    </h1>

                    <p className="text-sm sm:text-base md:text-lg text-textSecondary dark:text-slate-200 font-normal leading-relaxed mb-6 md:mb-8 line-clamp-2 sm:line-clamp-none max-w-xl">
                      {banner.subtitle}
                    </p>

                    <Link
                      href={banner.link}
                      className="inline-flex items-center gap-2 px-7 py-3.5 md:px-9 md:py-4 rounded-xl font-semibold text-sm sm:text-base text-white bg-brandClay hover:bg-brandClayHover shadow-xl shadow-brandClay/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      <span>{banner.ctaText}</span>
                      <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
