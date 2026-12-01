import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Header, Footer } from "@/components/common";

export default function CartPage() {
  return (
    <div className="min-h-screen bg-bgDark text-textPrimary flex flex-col justify-between">
      <Header />
      <main className="w-full max-w-[1240px] mx-auto px-4 py-20 flex-1 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-2xl bg-brandSage/15 border border-brandSage/30 flex items-center justify-center text-brandSage mb-4">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-black text-textPrimary mb-2">
          Giỏ Hàng Của Bạn
        </h1>
        <p className="text-sm text-textSecondary mb-6">
          Trang giỏ hàng đang được xây dựng.
        </p>
        <Link
          href="/products"
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brandClay to-brandSage text-white text-xs font-bold hover:opacity-90 transition-opacity"
        >
          Tiếp tục mua sắm
        </Link>
      </main>
      <Footer />
    </div>
  );
}
