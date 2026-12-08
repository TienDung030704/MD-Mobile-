"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import { Sparkles } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { fetchBanners } from "@/services/banner.service";

// Swiper CSS styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

export function HeroSlider() {
  const dispatch = useDispatch<AppDispatch>();
  const banners = useSelector((state: RootState) => state.banner.banners);

  useEffect(() => {
    dispatch(fetchBanners("hero_slider"));
  }, [dispatch]);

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
          className="w-full aspect-[1036/450]"
        >
          {banners.map((banner, index) => (
            <SwiperSlide
              key={banner.id}
              className="relative w-full h-full bg-[var(--bg-primary)]"
            >
              <div className="relative w-full h-full">
                <Image
                  src={banner.imageUrl || ""}
                  alt={banner.title}
                  fill
                  priority={index === 0}
                  unoptimized
                  className="object-cover object-center"
                  sizes="100vw"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
