"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [barWidth, setBarWidth] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setBarWidth(100), 50);
    const t2 = setTimeout(() => setLoading(false), 800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (!loading) return null;

  return (
    <div
      id="loader-screen"
      className="fixed inset-0 z-[9999] bg-[var(--bg-primary)] flex flex-col items-center justify-center transition-opacity duration-700 select-none"
    >
      <div className="relative flex items-center justify-center mb-6">
        <div className="w-24 h-24 rounded-full bg-aurora opacity-30 blur-2xl animate-pulse absolute" />
        <div className="w-20 h-20 rounded-3xl bg-white flex items-center justify-center border border-white/20 shadow-2xl relative overflow-hidden p-1.5">
          <Image
            src="/logo-web.png"
            alt="MD Mobile Logo"
            width={72}
            height={72}
            className="w-full h-full object-contain"
            priority
            unoptimized
          />
        </div>
      </div>
      <div className="font-display font-extrabold text-2xl tracking-[0.28em] text-white mb-3">
        MD MOBILE™
      </div>
      <div className="text-xs font-mono uppercase tracking-[0.2em] text-textSecondary mb-5">
        Khởi tạo không gian Flagship 3D...
      </div>
      <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
        <div
          id="loader-bar"
          className="h-full bg-aurora transition-all duration-700 ease-out"
          style={{ width: `${barWidth}%` }}
        />
      </div>
    </div>
  );
}
