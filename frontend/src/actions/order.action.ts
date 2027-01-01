"use server";

import { cookies } from "next/headers";
import { checkoutSchema } from "@/utils/checkout-validation";
import {
  createOrderApi,
  getMyOrdersApi,
  getOrderByIdApi,
  type CreateOrderPayload,
} from "@/services/order.service";
import type { Order } from "@/types";

/** 1. Tạo đơn hàng mới từ giỏ hàng */
export const createOrderAction = async (data: CreateOrderPayload) => {
  // Kiểm tra dữ liệu form phía Server bằng Zod
  const checkValidate = checkoutSchema.safeParse(data);
  if (!checkValidate.success) {
    return {
      success: false,
      message:
        checkValidate.error.issues[0]?.message ||
        "Thông tin đặt hàng không hợp lệ.",
    };
  }

  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    if (!accessToken) {
      return { success: false, message: "Vui lòng đăng nhập để đặt hàng." };
    }

    const res = await createOrderApi(accessToken, {
      ...checkValidate.data,
      itemIds: data.itemIds,
    });

    if (res.success && res.data) {
      return {
        success: true,
        message: res.message || "Đặt hàng thành công!",
        data: res.data,
      };
    } else {
      return {
        success: false,
        message: res.message || "Không thể đặt hàng, vui lòng thử lại.",
      };
    }
  } catch (error) {
    console.error("Lỗi createOrderAction:", error);
    return { success: false, message: "Không thể kết nối máy chủ." };
  }
};

/** 2. Lấy danh sách đơn hàng của người dùng hiện tại */
export const getMyOrdersAction = async (): Promise<Order[]> => {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    if (!accessToken) {
      return [];
    }

    const res = await getMyOrdersApi(accessToken);
    if (res.success && res.data) {
      return res.data;
    } else {
      return [];
    }
  } catch (error) {
    console.error("Lỗi getMyOrdersAction:", error);
    return [];
  }
};

/** 3. Lấy chi tiết 1 đơn hàng theo id */
export const getOrderByIdAction = async (
  orderId: string,
): Promise<Order | null> => {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    if (!accessToken) {
      return null;
    }

    const res = await getOrderByIdApi(accessToken, orderId);
    if (res.success && res.data) {
      return res.data;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Lỗi getOrderByIdAction:", error);
    return null;
  }
};
