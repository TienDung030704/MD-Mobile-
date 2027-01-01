"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import {
  Package,
  MapPin,
  CreditCard,
  ShoppingBag,
  ArrowLeft,
} from "lucide-react";
import { Header, Footer } from "@/components/common";
import { getMyOrdersAction } from "@/actions/order.action";
import { setOrders } from "@/store/slices/orderSlice";
import {
  ORDER_STATUS_STYLE,
  PAYMENT_METHOD_LABEL,
  ORDER_FILTER_TABS,
} from "@/constants/order";
import type { AppDispatch, RootState } from "@/store/store";
import type { OrderStatus } from "@/types/cart";
import { formatCurrency } from "@/lib/utils";

export default function OrdersPage() {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);
  const orders = useSelector((state: RootState) => state.order.orders);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"ALL" | OrderStatus>("ALL");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getMyOrdersAction();
        dispatch(setOrders(data));
      } catch (error) {
        console.error("Lỗi tải danh sách đơn hàng:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [dispatch]);

  const filteredOrders =
    activeTab === "ALL" ? orders : orders.filter((o) => o.status === activeTab);

  return (
    <div className="min-h-screen bg-bgDark text-textPrimary flex flex-col justify-between transition-colors duration-300">
      <Header />

      <main className="w-full max-w-[1240px] mx-auto px-4 py-6 sm:py-8 flex-1">
        <div className="flex items-center gap-2 text-xs text-textSecondary mb-5">
          <Link href="/" className="hover:text-brandSage">Trang chủ</Link>
          <span>/</span>
          <span className="text-brandClay font-bold">Đơn hàng của tôi</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brandSage/15 border border-brandSage/30 flex items-center justify-center text-brandSage">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black leading-tight">Đơn Hàng Của Tôi</h1>
              <p className="text-xs text-textSecondary">Theo dõi lịch sử mua hàng và trạng thái giao nhận</p>
            </div>
          </div>

          <Link href="/products" className="inline-flex items-center gap-1.5 text-xs font-bold text-brandSage hover:text-brandClay">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Tiếp tục mua sắm</span>
          </Link>
        </div>

        {/* Thanh lọc trạng thái */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
          {ORDER_FILTER_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-colors cursor-pointer ${
                activeTab === tab.key
                  ? "bg-gradient-to-r from-brandClay to-brandSage text-white border-transparent"
                  : "bg-surfaceDark text-textSecondary border-[var(--header-border)] hover:border-brandSage/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="bg-surfaceDark border border-[var(--header-border)] rounded-2xl p-12 text-center text-sm text-textSecondary animate-pulse">
            Đang tải danh sách đơn hàng...
          </div>
        ) : !user ? (
          <div className="bg-surfaceDark border border-[var(--header-border)] rounded-2xl p-12 text-center space-y-3">
            <Package className="w-10 h-10 text-brandSage/60 mx-auto" />
            <p className="text-sm font-bold">Vui lòng đăng nhập để xem đơn hàng của bạn</p>
            <Link href="/login" className="inline-block px-5 py-2.5 rounded-xl bg-gradient-to-r from-brandClay to-brandSage text-white text-xs font-bold">
              Đăng nhập ngay
            </Link>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="bg-surfaceDark border border-[var(--header-border)] rounded-2xl p-12 text-center space-y-3">
            <ShoppingBag className="w-10 h-10 text-brandSage/60 mx-auto" />
            <p className="text-sm font-bold">
              {activeTab === "ALL" ? "Bạn chưa có đơn hàng nào" : "Không có đơn hàng nào ở trạng thái này"}
            </p>
            <Link href="/products" className="inline-block px-5 py-2.5 rounded-xl bg-gradient-to-r from-brandClay to-brandSage text-white text-xs font-bold">
              Mua sắm ngay
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const status =
                ORDER_STATUS_STYLE[order.status] ?? ORDER_STATUS_STYLE.PENDING;
              return (
                <section key={order.id} className="bg-surfaceDark border border-[var(--header-border)] rounded-2xl overflow-hidden">
                  <div className="px-5 py-3.5 bg-bgDark/50 border-b border-[var(--header-border)] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/orders/${order.id}`}
                        className="font-mono font-black hover:text-brandClay transition-colors"
                      >
                        #{order.orderNumber}
                      </Link>
                      <span className="text-textSecondary">{new Date(order.createdAt).toLocaleString("vi-VN")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${status.color}`}>
                        {status.label}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-surfaceDark border border-[var(--header-border)] text-textSecondary">
                        {order.paymentStatus === "PAID" ? "Đã thanh toán" : order.paymentStatus === "REFUNDED" ? "Đã hoàn tiền" : "Chưa thanh toán"}
                      </span>
                    </div>
                  </div>

                  <div className="divide-y divide-[var(--header-border)] px-5">
                    {order.items.map((item) => (
                      <div key={item.id} className="py-4 flex items-center gap-3 sm:gap-4">
                        <div className="w-16 h-16 rounded-xl bg-bgDark border border-[var(--header-border)] flex items-center justify-center overflow-hidden shrink-0">
                          {item.thumbnail ? (
                            <Image src={item.thumbnail} alt={item.productName} width={60} height={60} className="object-contain w-full h-full p-1.5" unoptimized />
                          ) : (
                            <Package className="w-6 h-6 text-brandSage/50" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="text-xs sm:text-sm font-bold truncate">{item.productName}</div>
                          {item.variantName && <div className="text-[11px] text-brandSage font-medium">{item.variantName}</div>}
                          <div className="text-xs text-textSecondary">
                            {formatCurrency(Number(item.price))} × <strong className="text-textPrimary">{item.quantity}</strong>
                          </div>
                        </div>
                        <div className="font-price font-black text-xs sm:text-sm text-brandClay shrink-0">
                          {formatCurrency(Number(item.totalPrice))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="px-5 py-4 bg-bgDark/40 border-t border-[var(--header-border)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="space-y-1 text-xs text-textSecondary">
                      <div className="flex items-start gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-brandClay shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-textPrimary">{order.recipientName}</strong> ({order.recipientPhone}) — {order.shippingAddress}, {order.shippingWard}, {order.shippingDistrict}, {order.shippingProvince}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <CreditCard className="w-3.5 h-3.5 text-brandSage shrink-0" />
                        <span>{PAYMENT_METHOD_LABEL[order.paymentMethod] || order.paymentMethod}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs text-textSecondary">Tổng thanh toán:</span>
                        <span className="font-price font-black text-lg text-brandClay">{formatCurrency(Number(order.total))}</span>
                      </div>
                      <Link
                        href={`/orders/${order.id}`}
                        className="px-3.5 py-2 rounded-xl border border-brandSage/40 bg-brandSage/10 text-brandSage hover:bg-brandSage hover:text-white text-xs font-bold transition-colors whitespace-nowrap"
                      >
                        Xem chi tiết
                      </Link>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
