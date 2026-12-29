import http from "../utils/http";
import type { ApiResponse, Cart } from "@/types";

export interface AddToCartPayload {
  productId: string;
  variantId?: string;
  quantity?: number;
}

/** Gọi API lấy giỏ hàng kèm accessToken (dùng trong Server Action) */
export async function getCartApi(accessToken: string) {
  try {
    const response = await http.get<unknown, ApiResponse<Cart>>("/api/cart", {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    return response;
  } catch (error) {
    return {
      success: false,
      message: (error as Error).message || "Lỗi tải giỏ hàng",
      data: undefined,
    };
  }
}

/** Gọi API thêm sản phẩm vào giỏ hàng kèm accessToken */
export async function addToCartApi(
  accessToken: string,
  payload: AddToCartPayload,
) {
  try {
    const response = await http.post<unknown, ApiResponse<unknown>>(
      "/api/cart",
      payload,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      },
    );
    return response;
  } catch (error) {
    return {
      success: false,
      message: (error as Error).message || "Lỗi thêm sản phẩm vào giỏ hàng",
      data: undefined,
    };
  }
}

/** Gọi API xóa sản phẩm khỏi giỏ hàng kèm accessToken */
export async function removeFromCartApi(accessToken: string, itemId: string) {
  try {
    const response = await http.delete<unknown, ApiResponse<unknown>>(
      `/api/cart/${itemId}`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      },
    );
    return response;
  } catch (error) {
    return {
      success: false,
      message: (error as Error).message || "Lỗi xóa sản phẩm khỏi giỏ hàng",
      data: undefined,
    };
  }
}

/** Gọi API cập nhật số lượng sản phẩm trong giỏ hàng kèm accessToken */
export async function updateCartApi(
  accessToken: string,
  itemId: string,
  quantity: number,
) {
  try {
    const response = await http.patch<unknown, ApiResponse<unknown>>(
      `/api/cart/${itemId}`,
      { quantity },
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      },
    );
    return response;
  } catch (error) {
    return {
      success: false,
      message: (error as Error).message || "Lỗi cập nhật số lượng sản phẩm",
      data: undefined,
    };
  }
}
