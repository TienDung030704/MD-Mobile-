"use client";

import React from "react";
import {
  ShieldCheck,
  Zap,
  RotateCcw,
  Award,
  CreditCard,
  RefreshCw,
} from "lucide-react";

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

export function BentoSection() {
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
