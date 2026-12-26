"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { showToast } from "@/components/ui/toast-box";

export function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Hiện ra khi lướt xuống quá 220px
      if (window.scrollY > 220) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Kiểm tra ngay khi mount
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenZalo = () => {
    showToast("Zalo Official Account", "Đang kết nối chuyên viên tư vấn qua Zalo OA...");
  };

  return (
    <aside
      aria-label="Tiện ích liên hệ và cuộn trang"
      className={`fixed bottom-6 right-4 sm:right-6 z-[180] flex flex-col gap-3 items-center select-none transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible
          ? "opacity-100 translate-x-0 scale-100 pointer-events-auto"
          : "opacity-0 translate-x-12 scale-75 pointer-events-none"
      }`}
    >
      {/* 1. Messenger Button */}
      <a
        href="https://www.facebook.com/nguyen.tien.dung.764260/"
        target="_blank"
        rel="noopener noreferrer"
        title="Chat qua Facebook Messenger"
        aria-label="Chat qua Facebook Messenger"
        className={`w-12 h-12 rounded-full overflow-hidden flex items-center justify-center shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-110 active:scale-95 transition-all duration-700 delay-[50ms] ${
          isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
        }`}
      >
        <Image
          src="/images/icons/messager.svg"
          alt="Messenger"
          width={48}
          height={48}
          className="w-full h-full object-cover pointer-events-none"
          priority
          unoptimized
        />
      </a>

      {/* 2. Zalo Button */}
      <button
        onClick={handleOpenZalo}
        title="Chat qua Zalo"
        aria-label="Chat qua Zalo"
        className={`w-12 h-12 rounded-full overflow-hidden flex items-center justify-center shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-110 active:scale-95 transition-all duration-700 delay-[100ms] ${
          isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
        }`}
      >
        <Image
          src="/images/icons/zalo.svg"
          alt="Zalo"
          width={48}
          height={48}
          className="w-full h-full object-cover pointer-events-none"
          priority
          unoptimized
        />
      </button>

      {/* 3. Showroom Map Button */}
      <a
        href="https://www.google.com/maps/place/Th%E1%BA%BF+Gi%E1%BB%9Bi+Di+%C4%90%E1%BB%99ng/@10.8506576,106.7581551,17z/data=!3m1!4b1!4m6!3m5!1s0x317527a2bd576c51:0x53b5194b7979d83!8m2!3d10.8506576!4d106.76073!16s%2Fg%2F1tf7d4t4?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
        target="_blank"
        rel="noopener noreferrer"
        title="Hệ thống Showroom Flagship"
        aria-label="Hệ thống Showroom Flagship"
        className={`w-12 h-12 rounded-full overflow-hidden flex items-center justify-center shadow-lg shadow-black/40 hover:scale-110 active:scale-95 transition-all duration-700 delay-[150ms] ${
          isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
        }`}
      >
        <Image
          src="/images/icons/Default.svg"
          alt="Showroom Flagship"
          width={48}
          height={48}
          className="w-full h-full object-cover pointer-events-none"
          priority
          unoptimized
        />
      </a>

      {/* 4. Scroll To Top Button */}
      <button
        onClick={scrollToTop}
        title="Cuộn lên đầu trang"
        aria-label="Cuộn lên đầu trang"
        className={`w-12 h-12 rounded-full bg-surfaceDark text-textPrimary border border-black/10 dark:border-white/20 flex items-center justify-center shadow-lg shadow-black/15 dark:shadow-black/40 hover:border-brandSage/70 hover:scale-110 active:scale-95 transition-all duration-700 delay-[200ms] ${
          isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
        }`}
      >
        <ArrowUp className="w-5 h-5 text-textPrimary stroke-[2.4]" />
      </button>
    </aside>
  );
}

