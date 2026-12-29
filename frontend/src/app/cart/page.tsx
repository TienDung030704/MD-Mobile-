"use client";
import Link from "next/link";
import Image from "next/image";
import {
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  Tag,
  ShieldCheck,
  Truck,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { Header, Footer } from "@/components/common";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { useEffect, useState } from "react";
import { setCart } from "@/store/slices/cartSlice";
import {
  getCartAction,
  removeFromCartAction,
  updateCartAction,
} from "@/actions/cart.action";
import { showToast } from "@/components/ui/toast-box";
import { formatCurrency } from "@/lib/utils";
import { calculateCartSummary } from "@/lib/cart-summary";

export default function CartPage() {
  const dispatch = useDispatch<AppDispatch>();
  const cart = useSelector((state: RootState) => state.cart.cart);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const cartData = await getCartAction();
        dispatch(setCart(cartData));
      } catch (error) {
        console.error(error);
      }
    };

    fetchCart();
  }, [dispatch]);

  const items = cart?.items ?? [];
  const isAllChecked = items.length > 0 && selectedIds.length === items.length;

  // Chọn tất cả / Bỏ chọn tất cả sản phẩm
  const handleCheckAllProduct = () => {
    if (isAllChecked) {
      setSelectedIds([]);
    } else {
      const allProductIds = items.map((item) => item.id);
      setSelectedIds(allProductIds);
    }
  };

  // Chọn / Bỏ chọn từng sản phẩm
  const handleCheckItem = (itemId: string) => {
    if (selectedIds.includes(itemId)) {
      setSelectedIds(selectedIds.filter((id) => id !== itemId));
    } else {
      setSelectedIds([...selectedIds, itemId]);
    }
  };

  // Hàm xóa sản phẩm khỏi giỏ hàng
  const handleRemoveCartUser = async (itemId: string) => {
    try {
      const result = await removeFromCartAction(itemId);
      if (result.success) {
        setSelectedIds((prev) => prev.filter((id) => id !== itemId));
        const updatedCart = await getCartAction();
        dispatch(setCart(updatedCart));
        showToast("Xóa khỏi giỏ hàng thành công");
      } else {
        showToast("Xóa khỏi giỏ hàng thất bại", result.message, "error");
      }
    } catch (error) {
      console.error(error);
      showToast("Có lỗi xảy ra, vui lòng thử lại", undefined, "error");
    }
  };

  const selectedItems = items.filter((item) => selectedIds.includes(item.id));
  const { totalQuantity, subtotal, discount, shippingFee, total } =
    calculateCartSummary(selectedItems);

  const handleIncrease = async (itemId: string, quantity: number) => {
    if (quantity >= 99) return;

    try {
      const result = await updateCartAction(itemId, quantity + 1);
      if (result.success) {
        dispatch(setCart(await getCartAction()));
      } else {
        showToast("Tăng số lượng thất bại", result.message, "error");
      }
    } catch (error) {
      console.error(error);
      showToast("Có lỗi xảy ra, vui lòng thử lại", undefined, "error");
    }
  };

  const handleDecrease = async (itemId: string, quantity: number) => {
    if (quantity <= 1) return;

    try {
      const result = await updateCartAction(itemId, quantity - 1);
      if (result.success) {
        dispatch(setCart(await getCartAction()));
      } else {
        showToast("Giảm số lượng thất bại", result.message, "error");
      }
    } catch (error) {
      console.error(error);
      showToast("Có lỗi xảy ra, vui lòng thử lại", undefined, "error");
    }
  };

  return (
    <div className="min-h-screen bg-bgDark text-textPrimary flex flex-col justify-between transition-colors duration-300">
      <Header />

      <main className="w-full max-w-[1240px] mx-auto px-4 py-6 sm:py-8 flex-1">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-textSecondary mb-5">
          <Link href="/" className="hover:text-brandSage transition-colors">
            Trang chủ
          </Link>
          <span>/</span>
          <span className="text-brandClay font-bold">Giỏ hàng</span>
        </div>

        {/* Tiêu đề trang */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brandSage/15 border border-brandSage/30 flex items-center justify-center text-brandSage">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-textPrimary leading-tight">
                Giỏ Hàng Của Bạn
              </h1>
              <p className="text-xs text-textSecondary">
                Bạn đang có{" "}
                <span className="font-bold text-brandClay">
                  {totalQuantity} sản phẩm
                </span>{" "}
                trong giỏ hàng
              </p>
            </div>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brandSage hover:text-brandClay transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Tiếp tục mua sắm</span>
          </Link>
        </div>

        {/* Bố cục 2 cột */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* CỘT TRÁI (8/12): Danh sách sản phẩm */}
          <div className="lg:col-span-8 space-y-4">
            {/* Thanh chọn tất cả */}
            <div className="bg-surfaceDark border border-[var(--header-border)] rounded-2xl px-4 sm:px-5 py-3.5 flex items-center justify-between">
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isAllChecked}
                  onChange={handleCheckAllProduct}
                  className="w-4 h-4 accent-brandSage rounded cursor-pointer"
                />
                <span className="text-xs sm:text-sm font-bold text-textPrimary">
                  Chọn tất cả ({totalQuantity} sản phẩm)
                </span>
              </label>

              <button
                type="button"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-textSecondary hover:text-red-500 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Xóa mục đã chọn</span>
              </button>
            </div>

            {/* Danh sách sản phẩm trong giỏ */}
            {items.length === 0 ? (
              <div className="bg-surfaceDark border border-[var(--header-border)] rounded-2xl p-10 text-center space-y-3">
                <ShoppingBag className="w-10 h-10 text-brandSage/60 mx-auto" />
                <p className="text-sm font-semibold text-textPrimary">
                  Giỏ hàng của bạn đang trống
                </p>
                <p className="text-xs text-textSecondary">
                  Hãy chọn thêm sản phẩm yêu thích để thêm vào giỏ hàng nhé.
                </p>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brandClay to-brandSage text-white text-xs font-bold hover:opacity-90 transition-opacity"
                >
                  Khám phá sản phẩm
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-surfaceDark border border-[var(--header-border)] rounded-2xl p-4 sm:p-5 flex items-start sm:items-center gap-3 sm:gap-4 hover:border-brandSage/40 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(item.id)}
                      onChange={() => handleCheckItem(item.id)}
                      className="w-4 h-4 mt-1 sm:mt-0 accent-brandSage rounded cursor-pointer shrink-0"
                    />

                    <Link
                      href={`/products/${item.product.slug}`}
                      className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-bgDark border border-[var(--header-border)] flex items-center justify-center overflow-hidden shrink-0"
                    >
                      <Image
                        src={item.variant?.image || item.product.thumbnail}
                        alt={item.product.name}
                        width={88}
                        height={88}
                        className="object-contain w-full h-full p-2"
                        unoptimized
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="min-w-0 space-y-1.5">
                        <Link
                          href={`/products/${item.product.slug}`}
                          className="block text-sm sm:text-base font-bold text-textPrimary hover:text-brandSage transition-colors truncate"
                        >
                          {item.product.name}
                        </Link>
                        {item.variant && (
                          <span className="inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-brandSage/10 text-brandSage border border-brandSage/20">
                            {item.variant.color} {item.variant.storage}
                          </span>
                        )}
                        <div className="flex items-baseline gap-2 pt-0.5">
                          <span className="font-price font-black text-sm sm:text-base text-brandClay">
                            {formatCurrency(
                              Number(item.variant?.price ?? item.product.price),
                            )}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                        <div className="inline-flex items-center rounded-xl border border-[var(--header-border)] bg-bgDark overflow-hidden">
                          <button
                            type="button"
                            onClick={() =>
                              handleDecrease(item.id, item.quantity)
                            }
                            disabled={item.quantity <= 1}
                            aria-label="Giảm số lượng"
                            className="w-8 h-8 flex items-center justify-center text-textSecondary hover:text-brandClay hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-9 text-center text-xs font-bold text-textPrimary">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleIncrease(item.id, item.quantity)
                            }
                            disabled={item.quantity >= 99}
                            aria-label="Tăng số lượng"
                            className="w-8 h-8 flex items-center justify-center text-textSecondary hover:text-brandSage hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemoveCartUser(item.id)}
                          aria-label="Xóa sản phẩm"
                          title="Xóa sản phẩm"
                          className="w-8 h-8 rounded-xl border border-[var(--header-border)] bg-bgDark flex items-center justify-center text-textSecondary hover:text-red-500 hover:border-red-500/40 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* CỘT PHẢI (4/12): Mã giảm giá & Tóm tắt đơn hàng */}
          <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
            {/* Mã giảm giá */}
            <div className="bg-surfaceDark border border-[var(--header-border)] rounded-2xl p-5">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-textPrimary mb-3">
                <Tag className="w-4 h-4 text-brandClay" />
                <span>Mã giảm giá</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Nhập mã ưu đãi..."
                  className="flex-1 h-10 px-3.5 rounded-xl border border-[var(--header-border)] bg-bgDark text-xs sm:text-sm text-textPrimary placeholder:text-textSecondary/70 focus:outline-none focus:border-brandSage"
                />
                <button
                  type="button"
                  className="h-10 px-4 rounded-xl bg-brandSage text-white text-xs font-bold hover:opacity-90 transition-opacity cursor-pointer shrink-0"
                >
                  Áp dụng
                </button>
              </div>
            </div>

            {/* Tóm tắt đơn hàng */}
            <div className="bg-surfaceDark border border-[var(--header-border)] rounded-2xl p-5 space-y-4">
              <h2 className="text-sm font-black uppercase tracking-wider text-textPrimary">
                Tóm tắt đơn hàng
              </h2>

              <div className="space-y-2.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between text-textSecondary">
                  <span>Tạm tính ({totalQuantity} sản phẩm)</span>
                  <span className="font-price font-semibold text-textPrimary">
                    {formatCurrency(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-textSecondary">
                  <span>Giảm giá ưu đãi</span>
                  <span className="font-price font-semibold text-brandSage">
                    -{formatCurrency(discount)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-textSecondary">
                  <span>Phí vận chuyển</span>
                  <span className="font-semibold text-brandSage">
                    {shippingFee === 0
                      ? "Miễn phí"
                      : formatCurrency(shippingFee)}
                  </span>
                </div>
              </div>

              <div className="border-t border-[var(--header-border)] pt-4 flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-textPrimary">
                    Tổng cộng
                  </div>
                  <div className="text-[11px] text-textSecondary">
                    Đã bao gồm VAT
                  </div>
                </div>
                <span className="font-price font-black text-xl text-brandClay">
                  {formatCurrency(total)}
                </span>
              </div>

              <button
                type="button"
                className="w-full h-12 rounded-xl bg-gradient-to-r from-brandClay to-brandSage text-white text-xs sm:text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer shadow-sm"
              >
                <span>Tiến hành thanh toán</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Cam kết dịch vụ */}
              <div className="border-t border-[var(--header-border)] pt-4 space-y-2 text-[11px] text-textSecondary">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-brandSage shrink-0" />
                  <span>Bảo hành chính hãng 12 tháng toàn quốc</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-brandClay shrink-0" />
                  <span>Miễn phí giao hàng hỏa tốc trong 2 giờ</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-brandSage shrink-0" />
                  <span>Đổi mới trong 30 ngày nếu lỗi nhà sản xuất</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
