"use client";

import React from "react";
import { Toaster, toast } from "react-hot-toast";

/**
 * Hiển thị thông báo Toast bằng thư viện react-hot-toast,
 * giữ nguyên giao diện và màu sắc của trang web.
 */
export function showToast(title: string, subtitle: string) {
  toast.custom(
    (t) => (
      <div
        className={`flex items-center gap-3.5 glass-card px-5 py-3.5 rounded-2xl shadow-2xl border border-brandViolet/30 bg-[#0F1020]/90 backdrop-blur-xl transition-all duration-300 ${
          t.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
        }`}
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brandViolet to-brandCyan flex items-center justify-center text-white shrink-0">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <div>
          <div className="font-display font-bold text-sm text-white">
            {title}
          </div>
          <div className="text-xs text-textSecondary">{subtitle}</div>
        </div>
      </div>
    ),
    { duration: 4000 },
  );
}

export function ToastBox() {
  return (
    <Toaster
      position="bottom-right"
      containerStyle={{ zIndex: 300, bottom: 24, right: 24 }}
    />
  );
}
