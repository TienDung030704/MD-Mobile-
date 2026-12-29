"use server";

import { cookies } from "next/headers";
import {
  getCartApi,
  addToCartApi,
  removeFromCartApi,
  updateCartApi,
  type AddToCartPayload,
} from "@/services/cart.service";
import type { Cart } from "@/types";

/** 1. Lấy giỏ hàng hiện tại của người dùng từ HttpOnly Cookie */
export const getCartAction = async (): Promise<Cart | null> => {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    if (!accessToken) {
      return null;
    }

    const res = await getCartApi(accessToken);
    if (res.success && res.data) {
      return res.data;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Lỗi getCartAction:", error);
    return null;
  }
};

/** 2. Thêm sản phẩm vào giỏ hàng */
export const addToCartAction = async (payload: AddToCartPayload) => {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    if (!accessToken) {
      return {
        success: false,
        message: "Vui lòng đăng nhập để thêm vào giỏ hàng.",
      };
    }

    const res = await addToCartApi(accessToken, payload);
    if (res.success) {
      return {
        success: true,
        message: res.message || "Đã thêm sản phẩm vào giỏ hàng!",
        data: res.data,
      };
    } else {
      return {
        success: false,
        message: res.message || "Không thể thêm sản phẩm vào giỏ hàng.",
      };
    }
  } catch (error) {
    console.error("Lỗi addToCartAction:", error);
    return { success: false, message: "Không thể kết nối máy chủ." };
  }
};

/** 3. Xóa 1 sản phẩm khỏi giỏ hàng */
export const removeFromCartAction = async (itemId: string) => {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    if (!accessToken) {
      return { success: false, message: "Vui lòng đăng nhập." };
    }

    const res = await removeFromCartApi(accessToken, itemId);
    if (res.success) {
      return {
        success: true,
        message: res.message || "Đã xóa sản phẩm khỏi giỏ hàng!",
      };
    } else {
      return {
        success: false,
        message: res.message || "Không thể xóa sản phẩm.",
      };
    }
  } catch (error) {
    console.error("Lỗi removeFromCartAction:", error);
    return { success: false, message: "Không thể kết nối máy chủ." };
  }
};

export const updateCartAction = async (itemId: string, quantity: number) => {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    if (!accessToken) {
      return { success: false, message: "Vui lòng đăng nhập." };
    }
    const res = await updateCartApi(accessToken, itemId, quantity);

    if (res.success) {
      return {
        success: true,
        message: res.message || "Đã cập nhật số lượng sản phẩm!",
      };
    } else {
      return {
        success: false,
        message: res.message || "Không thể cập nhật số lượng sản phẩm.",
      };
    }
  } catch (error) {
    console.error("Lỗi updateCartAction:", error);
    return { success: false, message: "Không thể kết nối máy chủ." };
  }
};
