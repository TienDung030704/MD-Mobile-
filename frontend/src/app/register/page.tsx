"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Moon,
  Phone,
  Sun,
  User,
} from "lucide-react";
import { usePasswordToggle } from "@/utils/password-toggle";
import { useThemeToggle } from "@/utils/theme-toggle";
import { registerSchema, type RegisterFormData } from "@/utils/auth-validation";
import { registerAction } from "@/actions/auth.action";
import { setUser } from "@/store/slices/authSlice";
import type { AppDispatch, RootState } from "@/store/store";
import { showToast } from "@/components/ui/toast-box";

export default function RegisterPage() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);
  const { isDark, toggleTheme } = useThemeToggle();
  const { showPassword, togglePassword } = usePasswordToggle();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  // Theo dõi trạng thái đăng nhập: khi đăng ký thành công, đợi 2s cho hiện toast rồi chuyển về Trang chủ
  useEffect(() => {
    if (user) {
      const timer = setTimeout(() => {
        router.push("/");
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [user, router]);

  const onSubmit = async (data: RegisterFormData) => {
    setServerError("");
    const res = await registerAction(data);

    if (res.success) {
      dispatch(setUser(res.user));
      showToast("Đăng ký thành công!", res.message);
      reset();
      console.log(res);
    } else {
      setServerError(res.message);
      showToast("Đăng ký thất bại", res.message, "error");
    }
  };

  const inputBox =
    "relative h-12 rounded-2xl border border-[var(--header-border)] bg-bgDark flex items-center px-3.5 focus-within:border-brandSage focus-within:ring-2 focus-within:ring-brandSage/25 transition-all";
  const inputText =
    "w-full bg-transparent text-sm text-textPrimary placeholder:text-textSecondary/70 outline-none";

  return (
    <div className="min-h-screen w-full bg-bgDark text-textPrimary flex flex-col justify-between py-6 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      {/* Thanh trên cùng */}
      <header className="max-w-[1160px] w-full mx-auto flex items-center justify-between pb-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-3.5 h-9 rounded-full bg-surfaceDark border border-[var(--header-border)] hover:border-brandClay transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-brandClay" />
          <span>Về trang chủ</span>
        </Link>

        <button
          type="button"
          onClick={() => toggleTheme()}
          className="h-9 px-3.5 rounded-full bg-surfaceDark border border-[var(--header-border)] flex items-center gap-2 text-xs font-semibold text-brandClay cursor-pointer"
        >
          {isDark ? (
            <Moon className="w-4 h-4 text-brandSage" />
          ) : (
            <Sun className="w-4 h-4" />
          )}
          <span>{isDark ? "Chế độ Tối" : "Chế độ Sáng"}</span>
        </button>
      </header>

      {/* Khung chính 2 cột */}
      <main className="max-w-[1160px] w-full mx-auto my-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-4">
        {/* Cột trái: Ảnh banner */}
        <div className="w-full max-w-[500px] mx-auto rounded-3xl p-6 bg-surfaceDark border border-[var(--header-border)] shadow-xl">
          <div className="relative w-full h-72 sm:h-96">
            <Image
              src="/images/banners/md-member-mascot-isolated-Photoroom.png"
              alt="Banner MD-MEMBER"
              fill
              priority
              unoptimized
              className="object-contain select-none"
            />
          </div>
        </div>

        {/* Cột phải: Khung form Đăng ký */}
        <div className="w-full max-w-[460px] mx-auto rounded-3xl p-7 sm:p-9 bg-surfaceDark border border-[var(--header-border)] shadow-xl">
          <div className="text-center mb-6">
            <h1 className="font-extrabold text-2xl sm:text-[28px] bg-gradient-to-r from-brandClay via-[#E29574] to-brandSage bg-clip-text text-transparent">
              Đăng ký MD-MEMBER
            </h1>
            <p className="text-xs sm:text-sm text-textSecondary mt-1.5">
              Đã có tài khoản?{" "}
              <Link
                href="/login"
                className="font-bold text-brandClay hover:underline"
              >
                Đăng nhập ngay
              </Link>
            </p>
          </div>

          {serverError && (
            <div className="mb-4 p-3 rounded-2xl bg-red-500/15 border border-red-500/40 text-xs text-red-500 font-medium text-center">
              {serverError}
            </div>
          )}

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-3.5"
          >
            <div>
              <div className={inputBox}>
                <User className="w-4 h-4 text-brandSage mr-2.5 shrink-0" />
                <input
                  type="text"
                  placeholder="Họ và tên"
                  {...register("fullName")}
                  className={inputText}
                />
              </div>
              {errors.fullName && (
                <p className="text-xs text-red-500 mt-1 pl-2">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <div className={inputBox}>
                <Phone className="w-4 h-4 text-brandSage mr-2.5 shrink-0" />
                <input
                  type="tel"
                  placeholder="Số điện thoại"
                  {...register("phone")}
                  className={inputText}
                />
              </div>
              {errors.phone && (
                <p className="text-xs text-red-500 mt-1 pl-2">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div>
              <div className={inputBox}>
                <Mail className="w-4 h-4 text-brandSage mr-2.5 shrink-0" />
                <input
                  type="email"
                  placeholder="Email"
                  {...register("email")}
                  className={inputText}
                />
              </div>
              {errors.email && (
                <p className="text-xs text-red-500 mt-1 pl-2">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <div className={inputBox}>
                <Lock className="w-4 h-4 text-brandSage mr-2.5 shrink-0" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Mật khẩu"
                  {...register("password")}
                  className={inputText}
                />
                <button
                  type="button"
                  onClick={togglePassword}
                  aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  className="ml-2 text-textSecondary hover:text-brandClay cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-red-500 mt-1 pl-2">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div>
              <div className={inputBox}>
                <Lock className="w-4 h-4 text-brandSage mr-2.5 shrink-0" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Nhập lại mật khẩu"
                  {...register("confirmPassword")}
                  className={inputText}
                />
              </div>
              {errors.confirmPassword && (
                <p className="text-xs text-red-500 mt-1 pl-2">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 mt-2 rounded-2xl text-white font-bold text-sm sm:text-base bg-gradient-to-r from-brandClay via-[#E29574] to-brandClayHover hover:opacity-95 transition cursor-pointer shadow-lg shadow-brandClay/25 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Đang đăng ký..." : "Đăng ký"}
            </button>
          </form>
        </div>
      </main>

      <footer className="text-center text-xs text-textSecondary py-2">
        © 2026 MD Mobile Việt Nam. Bản quyền thuộc về MD Group.
      </footer>
    </div>
  );
}
