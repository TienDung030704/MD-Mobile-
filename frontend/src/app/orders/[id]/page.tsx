"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Package,
  MapPin,
  CreditCard,
  Check,
  XCircle,
  FileText,
} from "lucide-react";
import { Header, Footer } from "@/components/common";
import { getOrderByIdAction } from "@/actions/order.action";
import {
  ORDER_STATUS_STYLE,
  PAYMENT_METHOD_LABEL,
  PAYMENT_STATUS_LABEL,
  ORDER_PROGRESS_STEPS,
} from "@/constants/order";
import type { Order } from "@/types/cart";
import { formatCurrency } from "@/lib/utils";

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrderDetail = async () => {
      try {
        if (!id) {
          return;
        }
        const data = await getOrderByIdAction(id);
        setOrder(data);
      } catch (error) {
        console.error("Lỗi tải chi tiết đơn hàng:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrderDetail();
  }, [id]);

  // 1. Trạng thái đang tải
  if (loading) {
    return (
      <div className="min-h-screen bg-bgDark text-textPrimary flex flex-col justify-between">
        <Header />
        <main className="w-full max-w-[1240px] mx-auto px-4 py-24 text-center text-sm text-textSecondary animate-pulse">
          Đang tải chi tiết đơn hàng...
        </main>
        <Footer />
      </div>
    );
  }

  // 2. Không tìm thấy đơn hàng
  if (!order) {
    return (
      <div className="min-h-screen bg-bgDark text-textPrimary flex flex-col justify-between">
        <Header />
        <main className="w-full max-w-[1240px] mx-auto px-4 py-24 text-center space-y-3">
          <Package className="w-10 h-10 text-brandSage/60 mx-auto" />
          <p className="text-sm font-bold">Không tìm thấy đơn hàng này</p>
          <Link
            href="/orders"
            className="inline-block px-5 py-2.5 rounded-xl bg-gradient-to-r from-brandClay to-brandSage text-white text-xs font-bold"
          >
            Xem đơn hàng của tôi
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  // 3. Dữ liệu hiển thị cho đơn hàng (lúc này chắc chắn đã có order)
  const statusInfo =
    ORDER_STATUS_STYLE[order.status] ?? ORDER_STATUS_STYLE.PENDING;
  const paymentStatusText =
    PAYMENT_STATUS_LABEL[order.paymentStatus] ?? "Chưa thanh toán";
  const currentStep = ORDER_PROGRESS_STEPS.findIndex(
    (step) => step.key === order.status,
  );

  return (
    <div className="min-h-screen bg-bgDark text-textPrimary flex flex-col justify-between transition-colors duration-300">
      <Header />

      <main className="w-full max-w-[1240px] mx-auto px-4 py-6 sm:py-8 flex-1 space-y-5">
        {/* Breadcrumb & nút quay lại */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-textSecondary">
            <Link href="/" className="hover:text-brandSage">
              Trang chủ
            </Link>
            <span>/</span>
            <Link href="/orders" className="hover:text-brandSage">
              Đơn hàng của tôi
            </Link>
            <span>/</span>
            <span className="text-brandClay font-bold">
              #{order.orderNumber}
            </span>
          </div>

          <Link
            href="/orders"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brandSage hover:text-brandClay"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Quay lại danh sách đơn hàng</span>
          </Link>
        </div>

        {/* Mã đơn & Thanh tiến trình 5 bước */}
        <section className="bg-surfaceDark border border-[var(--header-border)] rounded-2xl p-5 sm:p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--header-border)]">
            <div>
              <h1 className="text-lg sm:text-xl font-black font-mono">
                Đơn hàng #{order.orderNumber}
              </h1>
              <p className="text-xs text-textSecondary mt-0.5">
                Ngày đặt: {new Date(order.createdAt).toLocaleString("vi-VN")}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold border ${statusInfo.color}`}
              >
                {statusInfo.label}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-bgDark border border-[var(--header-border)] text-textSecondary">
                {paymentStatusText}
              </span>
            </div>
          </div>

          {order.status === "CANCELLED" ? (
            <div className="flex items-center gap-2.5 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs sm:text-sm font-semibold">
              <XCircle className="w-5 h-5 shrink-0" />
              <span>Đơn hàng này đã bị hủy.</span>
            </div>
          ) : (
            <div className="grid grid-cols-5 gap-2">
              {ORDER_PROGRESS_STEPS.map((step, index) => {
                const isDone = index <= currentStep;
                return (
                  <div
                    key={step.key}
                    className="flex flex-col items-center text-center gap-2"
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border ${
                        isDone
                          ? "bg-brandSage text-white border-brandSage"
                          : "bg-bgDark text-textSecondary border-[var(--header-border)]"
                      }`}
                    >
                      {isDone ? <Check className="w-4 h-4" /> : index + 1}
                    </div>
                    <span
                      className={`text-[11px] sm:text-xs font-semibold ${isDone ? "text-textPrimary" : "text-textSecondary"}`}
                    >
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* 2 cột: Sản phẩm & Thông tin giao hàng */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <section className="lg:col-span-7 bg-surfaceDark border border-[var(--header-border)] rounded-2xl p-5 sm:p-6 space-y-4">
            <h2 className="text-sm font-black uppercase tracking-wide pb-3 border-b border-[var(--header-border)]">
              Sản phẩm đã đặt ({order.items.length})
            </h2>

            <div className="divide-y divide-[var(--header-border)]">
              {order.items.map((item) => (
                <div key={item.id} className="py-3.5 flex items-center gap-3.5">
                  <div className="w-16 h-16 rounded-xl bg-bgDark border border-[var(--header-border)] flex items-center justify-center overflow-hidden shrink-0">
                    {item.thumbnail ? (
                      <Image
                        src={item.thumbnail}
                        alt={item.productName}
                        width={60}
                        height={60}
                        className="object-contain w-full h-full p-1.5"
                        unoptimized
                      />
                    ) : (
                      <Package className="w-6 h-6 text-brandSage/50" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="text-xs sm:text-sm font-bold truncate">
                      {item.productName}
                    </div>
                    {item.variantName && (
                      <div className="text-[11px] text-brandSage font-medium">
                        {item.variantName}
                      </div>
                    )}
                    <div className="text-xs text-textSecondary">
                      {formatCurrency(Number(item.price))} ×{" "}
                      <strong className="text-textPrimary">
                        {item.quantity}
                      </strong>
                    </div>
                  </div>
                  <div className="font-price font-black text-xs sm:text-sm text-brandClay shrink-0">
                    {formatCurrency(Number(item.totalPrice))}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[var(--header-border)] pt-4 space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between text-textSecondary">
                <span>Tạm tính</span>
                <span className="font-price font-semibold text-textPrimary">
                  {formatCurrency(Number(order.subtotal))}
                </span>
              </div>
              <div className="flex justify-between text-textSecondary">
                <span>Giảm giá</span>
                <span className="font-price font-semibold text-brandSage">
                  -{formatCurrency(Number(order.discountAmount))}
                </span>
              </div>
              <div className="flex justify-between text-textSecondary">
                <span>Phí vận chuyển</span>
                <span className="font-semibold text-brandSage">
                  {Number(order.shippingFee) === 0
                    ? "Miễn phí"
                    : formatCurrency(Number(order.shippingFee))}
                </span>
              </div>
              <div className="border-t border-[var(--header-border)] pt-3 flex justify-between items-baseline">
                <span className="font-bold text-textPrimary">
                  Tổng thanh toán
                </span>
                <span className="font-price font-black text-xl text-brandClay">
                  {formatCurrency(Number(order.total))}
                </span>
              </div>
            </div>
          </section>

          <aside className="lg:col-span-5 space-y-4">
            <section className="bg-surfaceDark border border-[var(--header-border)] rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-black uppercase tracking-wide pb-2.5 border-b border-[var(--header-border)]">
                <MapPin className="w-4 h-4 text-brandClay" />
                <span>Địa chỉ nhận hàng</span>
              </div>
              <div className="space-y-1.5 text-xs sm:text-sm">
                <div className="font-bold text-textPrimary">
                  {order.recipientName}
                </div>
                <div className="text-textSecondary">
                  SĐT: {order.recipientPhone}
                </div>
                <div className="text-textSecondary leading-relaxed">
                  {order.shippingAddress}, {order.shippingWard},{" "}
                  {order.shippingDistrict}, {order.shippingProvince}
                </div>
              </div>
              {order.notes && (
                <div className="pt-2 border-t border-[var(--header-border)] flex items-start gap-2 text-xs text-textSecondary">
                  <FileText className="w-3.5 h-3.5 text-brandSage shrink-0 mt-0.5" />
                  <span>Ghi chú: {order.notes}</span>
                </div>
              )}
            </section>

            <section className="bg-surfaceDark border border-[var(--header-border)] rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-black uppercase tracking-wide pb-2.5 border-b border-[var(--header-border)]">
                <CreditCard className="w-4 h-4 text-brandSage" />
                <span>Thanh toán</span>
              </div>
              <div className="text-xs sm:text-sm text-textPrimary font-semibold">
                {PAYMENT_METHOD_LABEL[order.paymentMethod] ||
                  order.paymentMethod}
              </div>
              <div className="text-xs text-textSecondary">
                Trạng thái:{" "}
                <strong className="text-brandClay">{paymentStatusText}</strong>
              </div>
            </section>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
