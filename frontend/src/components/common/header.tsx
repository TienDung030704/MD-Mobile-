"use client";

import React, { useState, useEffect } from "react";
import { useDebounce } from "@/hooks/use-debounce";
import http from "@/utils/http";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import {
  Search,
  Phone,
  Truck,
  ShoppingBag,
  User,
  Sun,
  Moon,
} from "lucide-react";
import { showToast } from "@/components/ui/toast-box";
import { Dropdown } from "@/components/ui/dropdowns";
import { NAV_CATEGORIES } from "@/constants/header";
import { useThemeToggle } from "@/utils/theme-toggle";
import { logoutAction } from "@/actions/auth.action";
import { clearUser } from "@/store/slices/authSlice";
import type { AppDispatch, RootState } from "@/store/store";
import type { ApiResponse, FeaturedProduct, Product } from "@/types";

interface HeaderProps {
  cartCount?: number;
  searchProducts?: FeaturedProduct[];
}

export function Header({ cartCount = 0 }: HeaderProps) {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setsearchResults] = useState<Product[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { isLight: isLightMode, toggleTheme: handleToggleTheme } =
    useThemeToggle();

  // Đăng xuất tài khoản và xóa HttpOnly Cookie
  const handleLogout = async () => {
    await logoutAction();
    dispatch(clearUser());
    showToast("Đã đăng xuất", "Hẹn gặp lại bạn tại MD Mobile!");
  };

  // Bật/tắt Dark Mode kèm Toast thông báo
  const toggleTheme = () => {
    handleToggleTheme((isDark) => {
      if (isDark) {
        showToast("Chế độ tối", "Đã chuyển sang giao diện Dark Flagship");
      } else {
        showToast("Chế độ sáng", "Đã chuyển sang giao diện Light Luxury");
      }
    });
  };

  const debouncedQuery = useDebounce(searchQuery.trim(), 400);

  useEffect(() => {
    const searchProduct = async () => {
      if (!debouncedQuery) {
        setsearchResults([]);
        return;
      }
      try {
        const result = await http.get<unknown, ApiResponse<Product[]>>(
          "/api/products",
          { params: { search: debouncedQuery } },
        );
        if (result.success) {
          setsearchResults(result.data);
        }
      } catch (error) {
        setsearchResults([]);
        console.error(error);
      }
    };
    searchProduct();
  }, [debouncedQuery]);

  return (
    <header
      id="main-header"
      className="sticky top-0 left-0 right-0 w-full z-[100] transition-colors duration-300 shadow-sm select-none"
    >
      {/* =======================================================================
          HÀNG 1: LOGO + THANH TÌM KIẾM + HOTLINE + GIỎ HÀNG + TIỆN ÍCH
          ======================================================================= */}
      <div className="w-full bg-surfaceDark/95 backdrop-blur-xl border-b border-[var(--header-border)]">
        <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-3 sm:gap-6">
          {/* 1. Logo Thương hiệu */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
          >
            <Image
              src="/logo-web.png"
              alt="MD Mobile Logo"
              width={56}
              height={56}
              className="w-14 h-14 object-contain transition-transform duration-300 group-hover:scale-105 shrink-0"
              priority
              unoptimized
            />
            <div className="flex flex-col">
              <span className="font-display font-black text-lg sm:text-xl tracking-wider text-textPrimary uppercase">
                MD <span className="text-brandClay">Mobile</span>
              </span>
              <span className="text-[9px] font-semibold tracking-widest text-textSecondary uppercase hidden sm:block">
                Flagship Store
              </span>
            </div>
          </Link>

          {/* 2. Thanh tìm kiếm tiêu chuẩn (Rộng rãi, cố định, không co giãn khi bấm) */}
          <div className="relative w-[200px] sm:w-[300px] md:w-[380px] lg:w-[420px] mx-1 sm:mx-2">
            <div
              id="search-wrapper"
              className="flex items-center w-full rounded-full border border-[var(--header-border)] bg-bgDark px-3.5 sm:px-4 py-2 hover:border-brandSage/60 focus-within:border-brandSage focus-within:ring-2 focus-within:ring-brandSage/20 transition-all shadow-inner"
            >
              <Search className="w-4 h-4 text-textSecondary shrink-0 mr-2 sm:mr-2.5" />
              <input
                id="search-input"
                type="text"
                placeholder="Tìm kiếm điện thoại, phụ kiện..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchOpen(true)}
                onBlur={() => setTimeout(() => setIsSearchOpen(false), 250)}
                className="bg-transparent text-xs sm:text-sm focus:outline-none w-full placeholder:text-textSecondary/70 text-textPrimary"
                autoComplete="off"
              />
            </div>

            {/* Menu gợi ý sản phẩm khi tìm kiếm */}
            {isSearchOpen && searchQuery.trim() && (
              <div
                id="search-dropdown"
                className="absolute left-0 right-0 top-full mt-2 w-full rounded-2xl p-3 shadow-2xl z-50 border border-[var(--header-border)] bg-surfaceDark animate-in fade-in slide-in-from-top-2 duration-200"
              >
                <div className="flex items-center justify-between px-2 pb-2 mb-2 border-b border-[var(--header-border)]">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-textSecondary">
                    Gợi ý sản phẩm
                  </span>
                  <span className="text-[11px] text-brandSage font-mono">
                    {searchResults.length} kết quả
                  </span>
                </div>
                <div className="space-y-1.5 max-h-[320px] overflow-y-auto">
                  {searchResults.length === 0 ? (
                    <div className="py-6 text-center text-xs text-textSecondary">
                      Không tìm thấy sản phẩm phù hợp
                    </div>
                  ) : (
                    searchResults.map((p) => {
                      const price = Number(p.price);
                      const originalPrice = p.originalPrice
                        ? Number(p.originalPrice)
                        : null;
                      return (
                        <Link
                          key={p.id}
                          href={`/products/${p.slug}`}
                          onClick={() => {
                            setIsSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className="flex items-center gap-3 p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors group"
                        >
                          <div className="w-12 h-12 rounded-lg bg-bgDark border border-[var(--header-border)] flex items-center justify-center overflow-hidden shrink-0">
                            <Image
                              src={p.thumbnail}
                              alt={p.name}
                              width={44}
                              height={44}
                              className="object-contain w-full h-full p-1"
                              unoptimized
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs sm:text-sm font-semibold text-textPrimary group-hover:text-brandSage transition-colors truncate">
                              {p.name}
                            </div>
                            <div className="flex items-baseline gap-2 mt-0.5">
                              <span className="font-price font-black text-xs sm:text-sm text-brandClay">
                                {formatCurrency(price)}
                              </span>
                              {originalPrice && originalPrice > price && (
                                <span className="font-price text-[11px] text-textSecondary line-through">
                                  {formatCurrency(originalPrice)}
                                </span>
                              )}
                            </div>
                          </div>
                        </Link>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 3. Khu vực bên phải: HOTLINE + GIỎ HÀNG + CHUYỂN THEME / USER */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            {/* Widget HOTLINE */}
            <a
              href="tel:0903232323"
              className="flex items-center gap-2.5 p-1 sm:px-2 sm:py-1 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors group cursor-pointer"
              title="Gọi Hotline tư vấn"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-brandClay/25 to-brandClay/10 border border-brandClay/30 flex items-center justify-center text-brandClay group-hover:scale-105 transition-transform shrink-0 shadow-xs">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="hidden xl:flex flex-col text-left">
                <span className="text-[10px] font-black uppercase text-textSecondary tracking-wider leading-none mb-1">
                  HOTLINE
                </span>
                <span className="text-xs sm:text-sm font-black text-brandClay tracking-tight leading-none group-hover:underline">
                  0869 271 243
                </span>
              </div>
            </a>

            {/* Widget TRA CỨU ĐƠN HÀNG */}
            <Link
              href="/orders"
              className="flex items-center gap-2.5 p-1 sm:px-2 sm:py-1 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors group cursor-pointer"
              title="Tra cứu tình trạng đơn hàng"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-brandSage/25 to-brandSage/10 border border-brandSage/30 flex items-center justify-center text-brandSage group-hover:scale-105 transition-transform shrink-0 shadow-xs">
                <Truck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="hidden lg:flex flex-col text-left">
                <span className="text-[10px] font-black uppercase text-textSecondary tracking-wider leading-none mb-1">
                  TRA CỨU
                </span>
                <span className="text-xs sm:text-sm font-black text-brandSage tracking-tight leading-none group-hover:underline">
                  ĐƠN HÀNG
                </span>
              </div>
            </Link>

            {/* Widget GIỎ HÀNG */}
            <Link
              href="/cart"
              id="cart-button"
              className="flex items-center gap-2.5 p-1 sm:px-2 sm:py-1 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors group cursor-pointer"
              title="Xem giỏ hàng"
            >
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-brandSage/25 to-brandSage/10 border border-brandSage/30 flex items-center justify-center text-brandSage group-hover:scale-105 transition-transform shrink-0 shadow-xs">
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                {cartCount > 0 && (
                  <span
                    id="cart-badge"
                    className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-brandClay text-white font-mono font-bold text-[10px] flex items-center justify-center shadow-sm"
                  >
                    {cartCount}
                  </span>
                )}
              </div>
              <div className="hidden md:flex flex-col text-left">
                <span className="text-[10px] font-black uppercase text-brandClay tracking-wider leading-none mb-1">
                  GIỎ HÀNG
                </span>
                <span className="text-xs sm:text-sm font-bold text-textPrimary tracking-tight leading-none">
                  CỦA BẠN
                </span>
              </div>
            </Link>

            {/* Phím đổi giao diện Sáng / Tối */}
            <button
              onClick={toggleTheme}
              aria-label="Chuyển giao diện Sáng / Tối"
              className="w-9 h-9 rounded-xl border border-[var(--header-border)] bg-bgDark flex items-center justify-center hover:border-brandClay/50 transition-all text-textSecondary hover:text-brandClay cursor-pointer"
            >
              {isLightMode ? (
                <Sun className="w-4 h-4 text-brandClay" />
              ) : (
                <Moon className="w-4 h-4 text-brandSage" />
              )}
            </button>

            {/* Nút Đăng nhập / Tài khoản */}
            {user ? (
              <Dropdown
                mode="click"
                align="right"
                items={[
                  { label: "Đơn hàng của tôi", href: "/orders" },
                  { label: "Đăng xuất", onClick: handleLogout },
                ]}
                trigger={
                  <div
                    title={user.name}
                    className="flex items-center gap-2.5 p-1 sm:px-2 sm:py-1 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors group"
                  >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-brandSage/25 to-brandClay/15 border border-brandSage/40 flex items-center justify-center text-brandSage group-hover:scale-105 transition-transform shrink-0 shadow-xs">
                      <User className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="hidden md:flex flex-col text-left">
                      <span className="text-[10px] font-black uppercase text-brandSage tracking-wider leading-none mb-1">
                        XIN CHÀO,
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-textPrimary tracking-tight leading-none max-w-[120px] truncate">
                        {user.name}
                      </span>
                    </div>
                  </div>
                }
              />
            ) : (
              <Link
                href="/login"
                title="Đăng nhập / Tài khoản cá nhân"
                className="w-9 h-9 rounded-xl border border-[var(--header-border)] bg-bgDark flex items-center justify-center hover:border-brandSage/50 transition-all text-textSecondary hover:text-brandSage"
              >
                <User className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* =======================================================================
          HÀNG 2: THANH DANH MỤC SẢN PHẨM (MÀU CHỦ ĐẠO GRADIENT BRAND CLAY & SAGE)
          ======================================================================= */}
      <nav
        aria-label="Danh mục sản phẩm"
        className="w-full bg-gradient-to-r from-brandClay via-[#B8846E] to-brandSage text-white shadow-md overflow-x-auto lg:overflow-visible scrollbar-none"
      >
        <div className="w-full max-w-[1440px] mx-auto px-2 sm:px-6 lg:px-8 flex items-center justify-start lg:justify-between gap-1 sm:gap-2 whitespace-nowrap min-w-max lg:min-w-0">
          {NAV_CATEGORIES.map((item) => {
            const Icon = item.icon;
            return (
              <Dropdown
                key={item.label}
                className="py-2"
                menuClassName="hidden lg:block"
                items={item.children}
                trigger={
                  <Link
                    href={item.href}
                    className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-white/95 hover:text-white hover:bg-white/20 active:bg-white/25 transition-all cursor-pointer drop-shadow-xs after:content-[''] after:absolute after:left-2 after:right-2 after:-bottom-0.5 after:h-[2px] after:bg-white after:scale-x-0 group-hover/dropdown:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left"
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0 opacity-90" />
                    <span>{item.label}</span>
                  </Link>
                }
              />
            );
          })}
        </div>
      </nav>
    </header>
  );
}
