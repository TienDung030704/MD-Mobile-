"use server";

import { cookies } from "next/headers";
import {
  RegisterFormData,
  registerSchema,
  loginSchema,
  LoginFormData,
} from "@/utils/auth-validation";
import { getMeApi, registerApi, loginApi } from "@/services/auth.service";
import type { User } from "@/types";

export const registerAction = async (data: RegisterFormData) => {
  // 1. Kiểm tra dữ liệu hợp lệ phía Server
  const checkValidate = registerSchema.safeParse(data);
  if (!checkValidate.success) {
    return {
      success: false,
      message:
        checkValidate.error.issues[0]?.message ||
        "Dữ liệu đăng ký không hợp lệ.",
    };
  }

  // 2. Lấy dữ liệu sạch sau khi đã qua bước kiểm tra
  const { fullName, phone, email, password } = checkValidate.data;

  try {
    // 3. Gọi API đăng ký từ auth.service.ts
    const { ok, result } = await registerApi({
      name: fullName,
      phoneNumber: phone,
      email,
      password,
    });

    // 4. Nếu thành công và có đủ token -> lưu vào HttpOnly Cookie
    if (ok && result.data?.accessToken && result.data?.refreshToken) {
      const cookieStore = await cookies();

      cookieStore.set("accessToken", result.data.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 3600,
      });

      cookieStore.set("refreshToken", result.data.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });

      return {
        success: true,
        message: result.message || "Đăng ký thành công!",
        user: result.data.user,
      };
    } else {
      return {
        success: false,
        message: result.message || "Đăng ký thất bại.",
      };
    }
  } catch (error) {
    console.error("Lỗi registerAction:", error);
    return { success: false, message: "Không thể kết nối máy chủ." };
  }
};

export const loginAction = async (data: LoginFormData) => {
  // 1. Kiểm tra dữ liệu hợp lệ phía Server
  const checkValidate = loginSchema.safeParse(data);
  if (!checkValidate.success) {
    return {
      success: false,
      message:
        checkValidate.error.issues[0]?.message ||
        "Dữ liệu đăng nhập không hợp lệ.",
    };
  }

  // 2. Lấy dữ liệu sạch sau khi đã qua bước kiểm tra
  const { phone, password } = checkValidate.data;

  try {
    // 3. Gọi API đăng nhập từ auth.service.ts
    const { ok, result } = await loginApi({
      phoneNumber: phone,
      password,
    });

    // 4. Nếu thành công và có đủ token -> lưu vào HttpOnly Cookie
    if (ok && result.data?.accessToken && result.data?.refreshToken) {
      const cookieStore = await cookies();

      cookieStore.set("accessToken", result.data.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 3600,
      });

      cookieStore.set("refreshToken", result.data.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });

      return {
        success: true,
        message: result.message || "Đăng nhập thành công!",
        user: result.data.user,
      };
    } else {
      return {
        success: false,
        message: result.message || "Đăng nhập thất bại.",
      };
    }
  } catch (error) {
    console.error("Lỗi loginAction:", error);
    return { success: false, message: "Không thể kết nối máy chủ." };
  }
};

/** Đọc accessToken từ HttpOnly Cookie rồi gọi getMeApi để khôi phục user khi F5 */
export const getCurrentUserAction = async (): Promise<User | null> => {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;

    if (!accessToken) {
      return null;
    }

    const res = await getMeApi(accessToken);

    if (res.success && res.data) {
      return res.data;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Lỗi getCurrentUserAction:", error);
    return null;
  }
};

/** Xóa Cookie đăng nhập khi người dùng đăng xuất */
export const logoutAction = async () => {
  const cookieStore = await cookies();
  cookieStore.delete("accessToken");
  cookieStore.delete("refreshToken");
};
