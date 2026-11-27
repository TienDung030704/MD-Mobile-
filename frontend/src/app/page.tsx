"use client";

/**
 * ========================================================================
 * MD MOBILE FLAGSHIP STORE — TRANG CHỦ (HOME PAGE)
 * Giao diện tinh gọn, module hóa rõ ràng, dễ hiểu và dễ bảo trì.
 * Các khối sản phẩm đang để khung chờ sẵn sàng để tích hợp sau.
 * ========================================================================
 */

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import {
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Zap,
  RotateCcw,
  Award,
  CreditCard,
  RefreshCw,
  ArrowRight,
  Smartphone,
  Tablet,
  Laptop,
  Headphones,
} from "lucide-react";
import {
  Header,
  Footer,
  LoadingScreen,
  FloatingActions,
} from "@/components/common";
import { showToast } from "@/components/ui/toast-box";
import type { HeroBannerItem } from "@/types";

// Swiper CSS styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

/* ========================================================================
 * 2. HERO SLIDER — Banner Swiper chính (dữ liệu thật từ /api/banners)
 * ======================================================================== */

interface HeroSliderProps {
  banners?: HeroBannerItem[];
}

function HeroSlider({ banners = [] }: HeroSliderProps) {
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

/* ========================================================================
 * 3. BRAND MARQUEE — Dải logo đối tác ủy quyền cuộn vô hạn
 * ======================================================================== */

const BRANDS = [
  {
    name: "APPLE AUTHORIZED",
    color: "#7F9C8B",
    border: "hover:border-brandSage",
  },
  {
    name: "SAMSUNG GALAXY",
    color: "#688574",
    border: "hover:border-brandSage",
  },
  { name: "XIAOMI LEICA", color: "#D87D56", border: "hover:border-brandClay" },
  {
    name: "OPPO FIND SERIES",
    color: "#7F9C8B",
    border: "hover:border-brandSage",
  },
  { name: "VIVO ZEISS", color: "#688574", border: "hover:border-brandSage" },
  { name: "REALME GT PRO", color: "#D87D56", border: "hover:border-brandClay" },
  {
    name: "ASUS ROG PHONE",
    color: "#D87D56",
    border: "hover:border-brandClay",
  },
];

function BrandMarquee() {
  return (
    <section
      id="brand-marquee-section"
      className="py-8 border-y border-black/10 dark:border-white/10 bg-surfaceDark/40 marquee-container overflow-hidden relative select-none"
    >
      <div className="max-w-container mx-auto px-4 mb-3.5 flex items-center justify-between">
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-textSecondary">
          Đối tác Flagship ủy quyền chính thức tại Việt Nam
        </span>
        <span className="text-xs font-mono text-brandMint flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-brandMint animate-ping"></span>
          100% Seal Chính Hãng VN/A
        </span>
      </div>

      <div className="marquee-track flex items-center gap-8">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-8 shrink-0">
            {BRANDS.map((b, idx) => (
              <div
                key={`${copy}-${idx}`}
                className={`brand-pill group glass-card px-8 py-3 rounded-2xl flex items-center gap-3 cursor-pointer transition-all duration-300 hover:scale-105 ${b.border}`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: b.color }}
                />
                <span className="font-display font-bold text-sm tracking-wider text-textSecondary group-hover:text-textPrimary transition-colors">
                  {b.name}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ========================================================================
 * 4. BENTO SECTION — Lưới 6 ô đặc quyền thượng lưu với Spotlight 3D
 * ======================================================================== */

const BENTO_CARDS = [
  {
    col: "col-span-12 lg:col-span-5",
    tag: "CHỨNG NHẬN ỦY QUYỀN",
    icon: ShieldCheck,
    highlight: "100%",
    highlightColor: "text-aurora",
    title: "Chính Hãng Nguyên Seal",
    desc: "Đền gấp 200% giá trị nếu phát hiện hàng dựng hoặc đã kích hoạt trước.",
    footer: "IMEI Blockchain Verified • VAT đầy đủ 100%",
  },
  {
    col: "col-span-12 lg:col-span-7",
    tag: "LIVE GPS TRACKING",
    icon: Zap,
    highlight: "Giao Siêu Tốc 2 Giờ",
    highlightColor: "text-brandSage",
    title: "Chuyên Viên Kỹ Thuật Giao Tận Tay",
    desc: "Hỗ trợ sao chép dữ liệu, dán kính Sapphire và cài đặt bảo mật tại nhà hoặc văn phòng.",
    footer:
      "● Thời gian trung bình: 74 phút • Miễn phí bảo hiểm vận chuyển 100%",
  },
  {
    col: "col-span-12 sm:col-span-6 lg:col-span-3",
    tag: "ĐỔI MÁY MỚI",
    icon: RotateCcw,
    highlight: "30 Ngày",
    highlightColor: "text-textPrimary",
    title: "Đổi Trả 1-Đổi-1",
    desc: "Lỗi phần cứng từ nhà sản xuất đổi ngay máy mới nguyên hộp trong 15 phút.",
  },
  {
    col: "col-span-12 sm:col-span-6 lg:col-span-3",
    tag: "BẢO HIỂM VIP",
    icon: Award,
    highlight: "24 Tháng",
    highlightColor: "text-brandClay",
    title: "Bảo Hành Vàng VIP",
    desc: "Bảo vệ toàn diện cả rơi vỡ màn hình và vào nước, cấp máy dùng tạm miễn phí.",
  },
  {
    col: "col-span-12 sm:col-span-6 lg:col-span-3",
    tag: "TÀI CHÍNH VIP",
    icon: CreditCard,
    highlight: "0% Lãi Suất",
    highlightColor: "text-brandClay",
    title: "Trả Góp Duyệt 60 Giây",
    desc: "Qua 32 ngân hàng & Apple Pay, không phí ẩn, không cần chứng minh thu nhập.",
  },
  {
    col: "col-span-12 sm:col-span-6 lg:col-span-3",
    tag: "TRỢ GIÁ KHỦNG",
    icon: RefreshCw,
    highlight: "+5 Triệu",
    highlightColor: "text-brandSage",
    title: "Thu Cũ Đổi Mới AI",
    desc: "Chẩn đoán ngoại quan bằng AI trong 30 giây, cam kết giá thu cao nhất thị trường.",
  },
];

function BentoSection() {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--mouse-x",
      `${e.clientX - rect.left}px`,
    );
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="vip-bento-section"
      className="py-20 max-w-container mx-auto px-4 select-none"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 glass-pill px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-brandSage mb-3">
            <span>ĐẶC QUYỀN THƯỢNG LƯU // AETHER CARE+</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight text-textPrimary">
            Vì Sao <span className="text-aurora">Hơn 250.000+</span> Tín Đồ Chọn
            MD Mobile?
          </h2>
        </div>
        <p className="text-textSecondary max-w-md text-sm">
          Di chuột lên từng ô để cảm nhận hiệu ứng ánh sáng Spotlight 3D. Mọi
          chiếc máy bán ra đều kèm chứng nhận số hóa.
        </p>
      </div>

      <div id="bento-grid" className="grid grid-cols-12 gap-5">
        {BENTO_CARDS.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              onMouseMove={handleMouseMove}
              className={`bento-card ${card.col} glass-card rounded-[24px] p-7 flex flex-col justify-between min-h-[250px] border border-black/10 dark:border-white/10`}
            >
              <div className="relative z-10 flex items-center justify-between mb-3">
                <span className="px-3 py-0.5 rounded-full text-xs font-mono bg-white/5 border border-black/10 dark:border-white/10 text-brandSage">
                  {card.tag}
                </span>
                <Icon className="w-5 h-5 text-brandSage" />
              </div>

              <div className="relative z-10 my-auto">
                <div
                  className={`font-price font-bold text-3xl md:text-5xl tracking-tight ${card.highlightColor}`}
                >
                  {card.highlight}
                </div>
                <h3 className="font-display font-bold text-lg md:text-xl mt-1.5 text-textPrimary">
                  {card.title}
                </h3>
                <p className="text-textSecondary text-xs md:text-sm mt-1 leading-relaxed">
                  {card.desc}
                </p>
              </div>

              {card.footer && (
                <div className="relative z-10 pt-3 border-t border-black/10 dark:border-white/10 text-xs font-mono text-textSecondary">
                  {card.footer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ========================================================================
 * 5. CATEGORY SHOWCASE SECTIONS — 4 Khung Danh Mục: iPhone, iPad, Laptop, Phụ kiện
 *    (Khung UI chuẩn bị sẵn, giữ nguyên tông màu Nordic Sage & Clay của web)
 * ======================================================================== */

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

function CategoryShowcaseSections() {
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

/* ========================================================================
 * 6. ARTICLES SECTION — Tạp chí công nghệ MD Journal
 * ======================================================================== */

const ARTICLES = [
  {
    title:
      "Vì sao tiến trình 3nm thế hệ thứ 2 thay đổi hoàn toàn nhiếp ảnh điện toán?",
    category: "Phân tích phần cứng",
    date: "12 Tháng 05, 2026 • 6 phút đọc",
    tag: "3nm NPU",
    color: "from-brandSage/60 via-surfaceDark to-brandClay/40",
  },
  {
    title:
      "Đọ sức Zoom quang 10X tại Sài Gòn về đêm: Khi Flagship vượt qua máy ảnh Mirrorless",
    category: "Nhiếp ảnh di động",
    date: "09 Tháng 05, 2026 • 8 phút đọc",
    tag: "200MP PERISCOPE",
    color: "from-brandClay/60 via-surfaceDark to-brandSage/40",
  },
  {
    title:
      "Bí mật đằng sau viên pin Silicon-Carbon 6.000mAh trong thân máy mỏng chỉ 8.1mm",
    category: "Công nghệ Pin",
    date: "04 Tháng 05, 2026 • 5 phút đọc",
    tag: "6.000mAh Si-C",
    color: "from-brandSage/60 via-surfaceDark to-brandClay/60",
  },
];

function ArticlesSection() {
  return (
    <section className="py-20 max-w-container mx-auto px-4 select-none">
      <div className="flex items-end justify-between mb-10">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-brandSage">
            TẠP CHÍ CÔNG NGHỆ // MD JOURNAL
          </span>
          <h3 className="font-display font-extrabold text-3xl md:text-4xl mt-1 text-textPrimary">
            Góc Nhìn Chuyên Sâu
          </h3>
        </div>
        <button
          onClick={() =>
            showToast(
              "MD Journal",
              "Toàn bộ bài viết chuyên sâu đang được đồng bộ hóa.",
            )
          }
          className="text-xs font-mono uppercase tracking-wider text-brandSage hover:text-brandClay hover:underline flex items-center gap-1 transition-colors"
        >
          <span>Xem tất cả bài viết</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {ARTICLES.map((article, idx) => (
          <article
            key={idx}
            onClick={() => showToast("Đang mở bài viết", article.title)}
            className="col-span-12 md:col-span-4 glass-card rounded-[24px] overflow-hidden group cursor-pointer flex flex-col justify-between border border-black/10 dark:border-white/10 hover:-translate-y-1 transition-all"
          >
            <div className="h-48 overflow-hidden relative bg-[var(--bg-surface)]">
              <div
                className={`w-full h-full bg-gradient-to-br ${article.color} flex items-center justify-center transition-transform duration-700 ease-expo group-hover:scale-110`}
              >
                <span className="font-price font-bold text-xl text-white px-4 py-2 rounded-2xl glass-card border border-white/20">
                  {article.tag}
                </span>
              </div>
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-mono uppercase bg-black/60 backdrop-blur-md text-white">
                {article.category}
              </span>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono text-textSecondary mb-2">
                  {article.date}
                </div>
                <h4 className="font-display font-bold text-base md:text-lg group-hover:text-brandSage transition-colors text-textPrimary line-clamp-2">
                  {article.title}
                </h4>
              </div>
              <div className="pt-4 mt-4 border-t border-black/10 dark:border-white/10 text-xs font-semibold text-brandSage flex items-center justify-between">
                <span>Đọc bài phân tích</span>
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ========================================================================
 * MAIN PAGE COMPONENT: HOMEPAGE
 * ======================================================================== */

interface DBBannerRow {
  id: string;
  title: string;
  subtitle: string | null;
  image_url: string;
  link_url: string | null;
}

export default function HomePage() {
  const [banners, setBanners] = useState<HeroBannerItem[]>([]);

  // Tự động tải banner thật từ MySQL qua API
  useEffect(() => {
    async function loadBanners() {
      try {
        const res = await fetch("/api/banners");
        if (!res.ok) return;
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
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
          setBanners(mapped);
        }
      } catch (err) {
        console.error("Lỗi tải banners:", err);
      }
    }

    loadBanners();
  }, []);

  return (
    <main className="min-h-screen bg-bgDark text-textPrimary relative flex flex-col justify-between overflow-x-hidden">
      {/* 0. Màn hình loading chuyển cảnh */}
      <LoadingScreen />

      {/* 1. Header cố định */}
      <Header />

      {/* 2. Hero Slider Banner chính */}
      <HeroSlider banners={banners} />

      {/* 3. Marquee thương hiệu ủy quyền */}
      <BrandMarquee />

      {/* 4. Bento Grid 6 ô đặc quyền thượng lưu */}
      <BentoSection />

      {/* 5. 4 Khung danh mục sản phẩm: iPhone, iPad, Laptop, Phụ kiện */}
      <CategoryShowcaseSections />

      {/* 6. Tạp chí công nghệ MD Journal */}
      <ArticlesSection />

      {/* 7. Dark Luxury Footer */}
      <Footer />

      {/* 8. Floating Action Icons (Messenger, Zalo, Map, Scroll To Top) */}
      <FloatingActions />
    </main>
  );
}
