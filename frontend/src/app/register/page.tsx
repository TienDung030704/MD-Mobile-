import Link from "next/link";
import { UserPlus } from "lucide-react";
import { Header, Footer } from "@/components/common";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-bgDark text-textPrimary flex flex-col justify-between">
      <Header />
      <main className="w-full max-w-[1240px] mx-auto px-4 py-20 flex-1 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-2xl bg-brandClay/15 border border-brandClay/30 flex items-center justify-center text-brandClay mb-4">
          <UserPlus className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-black text-textPrimary mb-2">
          Đăng Ký Tài Khoản
        </h1>
        <p className="text-sm text-textSecondary mb-6">
          Trang đăng ký thành viên đang được xây dựng.
        </p>
        <Link
          href="/login"
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brandClay to-brandSage text-white text-xs font-bold hover:opacity-90 transition-opacity"
        >
          Đã có tài khoản? Đăng nhập
        </Link>
      </main>
      <Footer />
    </div>
  );
}
