import http from "../utils/http";
import type { ApiResponse, Order } from "@/types";
import type { CheckoutFormData } from "@/utils/checkout-validation";

export interface CreateOrderPayload extends CheckoutFormData {
  itemIds?: string[];
}

/** Gọi API tạo đơn hàng mới kèm accessToken (dùng trong Server Action) */
export async function createOrderApi(
  accessToken: string,
  payload: CreateOrderPayload,
) {
  try {
    const response = await http.post<unknown, ApiResponse<Order>>(
      "/api/orders",
      payload,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      },
    );
    return response;
  } catch (error) {
    return {
      success: false,
      message: (error as Error).message || "Lỗi tạo đơn hàng",
      data: undefined,
    };
  }
}

/** Gọi API lấy danh sách đơn hàng của người dùng hiện tại */
export async function getMyOrdersApi(accessToken: string) {
  try {
    const response = await http.get<unknown, ApiResponse<Order[]>>(
      "/api/orders",
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      },
    );
    return response;
  } catch (error) {
    return {
      success: false,
      message: (error as Error).message || "Lỗi tải danh sách đơn hàng",
      data: undefined,
    };
  }
}

/** Gọi API lấy chi tiết 1 đơn hàng theo id */
export async function getOrderByIdApi(accessToken: string, orderId: string) {
  try {
    const response = await http.get<unknown, ApiResponse<Order>>(
      `/api/orders/${orderId}`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      },
    );
    return response;
  } catch (error) {
    return {
      success: false,
      message: (error as Error).message || "Lỗi tải chi tiết đơn hàng",
      data: undefined,
    };
  }
}
