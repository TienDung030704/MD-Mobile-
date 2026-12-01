"use client";

import React from "react";
import { ArrowUpDown, ChevronDown } from "lucide-react";

export function FilterSidebarProducts() {
  return (
    <div className="bg-surfaceDark border border-[var(--header-border)] rounded-2xl p-4 sm:p-5 mb-6 shadow-sm transition-colors duration-300">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* 4 nút bộ lọc */}
        <div className="flex flex-wrap items-center gap-2">
          {["Dung Lượng", "Giá Bán", "RAM", "Tình Trạng Máy"].map(
            (filterName) => (
              <button
                key={filterName}
                type="button"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-[var(--header-border)] bg-bgDark text-xs font-medium text-textSecondary hover:text-textPrimary hover:border-brandSage/40 transition-colors cursor-pointer"
              >
                <span>{filterName}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            ),
          )}
        </div>

        {/* Nút sắp xếp */}
        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-bgDark border border-[var(--header-border)] text-xs font-semibold text-textPrimary cursor-pointer"
        >
          <ArrowUpDown className="w-3.5 h-3.5 text-brandClay" />
          <span>Giá bán giảm dần</span>
          <ChevronDown className="w-3.5 h-3.5 text-textSecondary" />
        </button>
      </div>
    </div>
  );
}

export default FilterSidebarProducts;
