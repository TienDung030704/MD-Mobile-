"use client";
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  CreditCard,
  MapPin,
  ShieldCheck,
  Truck,
  Wallet,
  Building2,
  Banknote,
  CheckCircle2,
  FileText,
  ShoppingBag,
} from "lucide-react";
import vnLocations from "@/data/vn-locations.json";
import { Header, Footer } from "@/components/common";
import { showToast } from "@/components/ui/toast-box";
import {
  checkoutSchema,
  type CheckoutFormData,
} from "@/utils/checkout-validation";
import { getCartAction } from "@/actions/cart.action";
import { createOrderAction } from "@/actions/order.action";
import { clearCart, setCart } from "@/store/slices/cartSlice";
import { addOrder } from "@/store/slices/orderSlice";
import type { AppDispatch, RootState } from "@/store/store";
import { formatCurrency } from "@/lib/utils";
import { calculateCartSummary } from "@/lib/cart-summary";

export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);
  const cart = useSelector((state: RootState) => state.cart.cart);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    mode: "onBlur",
    defaultValues: {
      recipientName: "",
      recipientPhone: "",
      shippingProvince: "",
      shippingDistrict: "",
      shippingWard: "",
      shippingAddress: "",
      notes: "",
      paymentMethod: "COD",
    },
  });

  // Tải lại giỏ hàng từ Server Action để không mất dữ liệu khi F5 trang /checkout
  useEffect(() => {
    const fetchCart = async () => {
      const cartData = await getCartAction();
      dispatch(setCart(cartData));
    };
    fetchCart();
  }, [dispatch]);

  // Tự điền sẵn họ tên và SĐT nếu người dùng đã đăng nhập
  useEffect(() => {
    if (user) {
      if (user.name) setValue("recipientName", user.name);
      if (user.phoneNumber) setValue("recipientPhone", user.phoneNumber);
    }
  }, [user, setValue]);

  const items = cart?.items ?? [];
  const { totalQuantity, subtotal, discount, shippingFee, total } =
    calculateCartSummary(items);

  // Lọc danh sách Quận/Huyện và Phường/Xã theo Tỉnh/Quận đang chọn
  const selectedProvince = useWatch({ control, name: "shippingProvince" });
  const selectedDistrict = useWatch({ control, name: "shippingDistrict" });

  const currentProvince = vnLocations.find((p) => p.name === selectedProvince);
  const districts = currentProvince?.districts ?? [];

  const currentDistrict = districts.find((d) => d.name === selectedDistrict);
  const wards = currentDistrict?.wards ?? [];

  const onSubmit = async (data: CheckoutFormData) => {
    if (items.length === 0) {
      showToast("Giỏ hàng đang trống", "Vui lòng chọn sản phẩm trước khi đặt hàng.", "error");
      return;
    }

    try {
      const res = await createOrderAction(data);
      if (res.success && res.data) {
        dispatch(addOrder(res.data));
        dispatch(clearCart());
        showToast("Đặt hàng thành công!", `Mã đơn hàng: ${res.data.orderNumber}`);
        reset();
        setTimeout(() => {
          router.push("/orders");
        }, 2000);
      } else {
        showToast("Đặt hàng thất bại", res.message, "error");
      }
    } catch (error) {
      console.error("Lỗi đặt hàng:", error);
      showToast("Có lỗi xảy ra, vui lòng thử lại", undefined, "error");
    }
  };

  const inputClass =
    "w-full h-11 px-3.5 rounded-xl border border-[var(--header-border)] bg-bgDark text-xs sm:text-sm text-textPrimary placeholder:text-textSecondary/70 focus:outline-none focus:border-brandSage focus:ring-2 focus:ring-brandSage/20 transition-all";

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
          <Link href="/cart" className="hover:text-brandSage transition-colors">
            Giỏ hàng
          </Link>
          <span>/</span>
          <span className="text-brandClay font-bold">Thanh toán</span>
        </div>

        {/* Tiêu đề trang */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brandClay/15 border border-brandClay/30 flex items-center justify-center text-brandClay">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-textPrimary leading-tight">
                Thanh Toán Đơn Hàng
              </h1>
              <p className="text-xs text-textSecondary">
                Vui lòng điền đầy đủ thông tin nhận hàng và phương thức thanh
                toán
              </p>
            </div>
          </div>

          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brandSage hover:text-brandClay transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Quay lại giỏ hàng</span>
          </Link>
        </div>

        {/* Bố cục 2 cột bọc trong form của react-hook-form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* CỘT TRÁI (7/12): Thông tin giao hàng & Phương thức thanh toán */}
          <div className="lg:col-span-7 space-y-5">
            {/* 1. Thông tin nhận hàng */}
            <section className="bg-surfaceDark border border-[var(--header-border)] rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-[var(--header-border)]">
                <MapPin className="w-4 h-4 text-brandClay" />
                <h2 className="text-sm sm:text-base font-black uppercase tracking-wide text-textPrimary">
                  1. Thông tin nhận hàng
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-textSecondary">
                    Họ và tên người nhận *
                  </label>
                  <input
                    type="text"
                    placeholder="Nhập họ và tên"
                    {...register("recipientName")}
                    className={inputClass}
                  />
                  {errors.recipientName && (
                    <p className="text-xs text-red-500">
                      {errors.recipientName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-textSecondary">
                    Số điện thoại *
                  </label>
                  <input
                    type="tel"
                    placeholder="Nhập số điện thoại"
                    {...register("recipientPhone")}
                    className={inputClass}
                  />
                  {errors.recipientPhone && (
                    <p className="text-xs text-red-500">
                      {errors.recipientPhone.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-textSecondary">
                    Tỉnh / Thành phố *
                  </label>
                  <select
                    {...register("shippingProvince", {
                      onChange: () => {
                        setValue("shippingDistrict", "");
                        setValue("shippingWard", "");
                      },
                    })}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="">Chọn Tỉnh / Thành phố</option>
                    {vnLocations.map((province) => (
                      <option key={province.code} value={province.name}>
                        {province.name}
                      </option>
                    ))}
                  </select>
                  {errors.shippingProvince && (
                    <p className="text-xs text-red-500">
                      {errors.shippingProvince.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-textSecondary">
                    Quận / Huyện *
                  </label>
                  <select
                    disabled={!selectedProvince}
                    {...register("shippingDistrict", {
                      onChange: () => {
                        setValue("shippingWard", "");
                      },
                    })}
                    className={`${inputClass} cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <option value="">Chọn Quận / Huyện</option>
                    {districts.map((district) => (
                      <option key={district.code} value={district.name}>
                        {district.name}
                      </option>
                    ))}
                  </select>
                  {errors.shippingDistrict && (
                    <p className="text-xs text-red-500">
                      {errors.shippingDistrict.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-textSecondary">
                    Phường / Xã *
                  </label>
                  <select
                    disabled={!selectedDistrict}
                    {...register("shippingWard")}
                    className={`${inputClass} cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <option value="">Chọn Phường / Xã</option>
                    {wards.map((ward) => (
                      <option key={ward.code} value={ward.name}>
                        {ward.name}
                      </option>
                    ))}
                  </select>
                  {errors.shippingWard && (
                    <p className="text-xs text-red-500">
                      {errors.shippingWard.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-textSecondary">
                  Địa chỉ cụ thể *
                </label>
                <input
                  type="text"
                  placeholder="Số nhà, tên đường, tòa nhà..."
                  {...register("shippingAddress")}
                  className={inputClass}
                />
                {errors.shippingAddress && (
                  <p className="text-xs text-red-500">
                    {errors.shippingAddress.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-xs font-bold text-textSecondary">
                  <FileText className="w-3.5 h-3.5 text-brandSage" />
                  <span>Ghi chú đơn hàng (không bắt buộc)</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="Ghi chú giao hàng, khung giờ nhận hàng..."
                  {...register("notes")}
                  className="w-full p-3.5 rounded-xl border border-[var(--header-border)] bg-bgDark text-xs sm:text-sm text-textPrimary placeholder:text-textSecondary/70 focus:outline-none focus:border-brandSage focus:ring-2 focus:ring-brandSage/20 transition-all resize-none"
                />
              </div>
            </section>

            {/* 2. Phương thức thanh toán */}
            <section className="bg-surfaceDark border border-[var(--header-border)] rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-[var(--header-border)]">
                <Wallet className="w-4 h-4 text-brandSage" />
                <h2 className="text-sm sm:text-base font-black uppercase tracking-wide text-textPrimary">
                  2. Phương thức thanh toán
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex items-start gap-3 p-4 rounded-xl border border-brandSage/50 bg-bgDark cursor-pointer hover:border-brandSage transition-colors">
                  <input
                    type="radio"
                    value="COD"
                    {...register("paymentMethod")}
                    className="mt-1 accent-brandSage cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-textPrimary">
                      <Banknote className="w-4 h-4 text-brandSage shrink-0" />
                      <span>Thanh toán khi nhận hàng (COD)</span>
                    </div>
                    <p className="text-[11px] text-textSecondary mt-1">
                      Kiểm tra máy và thanh toán trực tiếp cho shipper
                    </p>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-4 rounded-xl border border-[var(--header-border)] bg-bgDark cursor-pointer hover:border-brandSage/60 transition-colors">
                  <input
                    type="radio"
                    value="BANK_TRANSFER"
                    {...register("paymentMethod")}
                    className="mt-1 accent-brandSage cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-textPrimary">
                      <Building2 className="w-4 h-4 text-brandClay shrink-0" />
                      <span>Chuyển khoản ngân hàng</span>
                    </div>
                    <p className="text-[11px] text-textSecondary mt-1">
                      Chuyển khoản nhanh 24/7 qua mã VietQR
                    </p>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-4 rounded-xl border border-[var(--header-border)] bg-bgDark cursor-pointer hover:border-brandSage/60 transition-colors">
                  <input
                    type="radio"
                    value="VNPAY"
                    {...register("paymentMethod")}
                    className="mt-1 accent-brandSage cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-textPrimary">
                      <CreditCard className="w-4 h-4 text-brandSage shrink-0" />
                      <span>Cổng thanh toán VNPay</span>
                    </div>
                    <p className="text-[11px] text-textSecondary mt-1">
                      Hỗ trợ thẻ ATM nội địa, Visa / Mastercard
                    </p>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-4 rounded-xl border border-[var(--header-border)] bg-bgDark cursor-pointer hover:border-brandSage/60 transition-colors">
                  <input
                    type="radio"
                    value="MOMO"
                    {...register("paymentMethod")}
                    className="mt-1 accent-brandSage cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-textPrimary">
                      <Wallet className="w-4 h-4 text-brandClay shrink-0" />
                      <span>Ví điện tử MoMo</span>
                    </div>
                    <p className="text-[11px] text-textSecondary mt-1">
                      Quét mã thanh toán nhanh chóng qua ứng dụng MoMo
                    </p>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* CỘT PHẢI (5/12): Đơn hàng của bạn & Nút đặt hàng */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="bg-surfaceDark border border-[var(--header-border)] rounded-2xl p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--header-border)]">
                <h2 className="text-sm sm:text-base font-black uppercase tracking-wide text-textPrimary">
                  Đơn hàng của bạn
                </h2>
                <span className="text-xs font-bold text-brandClay">
                  {totalQuantity} sản phẩm
                </span>
              </div>

              {/* Khung sản phẩm đặt mua */}
              <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
                {items.length === 0 ? (
                  <div className="py-6 text-center space-y-2 text-textSecondary">
                    <ShoppingBag className="w-8 h-8 mx-auto text-brandSage/50" />
                    <p className="text-xs">Chưa có sản phẩm nào trong giỏ hàng</p>
                  </div>
                ) : (
                  items.map((item) => {
                    const unitPrice = Number(
                      item.variant?.price ?? item.product.price,
                    );
                    return (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 p-3 rounded-xl bg-bgDark border border-[var(--header-border)]"
                      >
                        <div className="w-14 h-14 rounded-lg bg-surfaceDark border border-[var(--header-border)] flex items-center justify-center overflow-hidden shrink-0">
                          <Image
                            src={item.variant?.image || item.product.thumbnail}
                            alt={item.product.name}
                            width={52}
                            height={52}
                            className="object-contain w-full h-full p-1"
                            unoptimized
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-textPrimary truncate">
                            {item.product.name}
                          </div>
                          <div className="text-[11px] text-textSecondary">
                            {item.variant
                              ? `${item.variant.color || ""} ${item.variant.storage || ""} • `
                              : ""}
                            SL: {item.quantity}
                          </div>
                        </div>
                        <div className="font-price font-bold text-xs sm:text-sm text-brandClay shrink-0">
                          {formatCurrency(unitPrice * item.quantity)}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Chi tiết thanh toán */}
              <div className="border-t border-[var(--header-border)] pt-4 space-y-2.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between text-textSecondary">
                  <span>Tạm tính</span>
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

              {/* Tổng cộng */}
              <div className="border-t border-[var(--header-border)] pt-4 flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-textPrimary">
                    Tổng thanh toán
                  </div>
                  <div className="text-[11px] text-textSecondary">
                    Đã bao gồm thuế VAT
                  </div>
                </div>
                <span className="font-price font-black text-xl text-brandClay">
                  {formatCurrency(total)}
                </span>
              </div>

              {/* Nút xác nhận đặt hàng */}
              <button
                type="submit"
                disabled={isSubmitting || items.length === 0}
                className="w-full h-12 rounded-xl bg-gradient-to-r from-brandClay to-brandSage text-white text-xs sm:text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {isSubmitting ? "Đang xử lý đơn hàng..." : "Xác nhận đặt hàng"}
                </span>
              </button>

              {/* Cam kết bảo mật */}
              <div className="border-t border-[var(--header-border)] pt-4 space-y-2 text-[11px] text-textSecondary">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-brandSage shrink-0" />
                  <span>
                    Thông tin thanh toán được bảo mật an toàn tuyệt đối
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-brandClay shrink-0" />
                  <span>Kiểm tra hàng chính hãng trước khi nhận</span>
                </div>
              </div>
            </div>
          </aside>
        </form>
      </main>

      <Footer />
    </div>
  );
}
