"use client";

import { ArrowRight } from "lucide-react";
import { showToast } from "@/components/ui/toast-box";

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

export function ArticlesSection() {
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
