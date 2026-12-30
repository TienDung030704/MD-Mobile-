import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Order } from "@/types/cart";

export interface OrderState {
  orders: Order[];
  currentOrder: Order | null;
}

const initialState: OrderState = {
  orders: [],
  currentOrder: null,
};

export const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    // Lưu danh sách đơn hàng của người dùng
    setOrders: (state, action: PayloadAction<Order[]>) => {
      state.orders = action.payload;
    },

    // Thêm đơn hàng mới đặt vào đầu danh sách & lưu làm đơn hiện tại
    addOrder: (state, action: PayloadAction<Order>) => {
      state.orders.unshift(action.payload);
      state.currentOrder = action.payload;
    },

    // Xóa state đơn hàng (VD: khi đăng xuất)
    clearOrders: (state) => {
      state.orders = [];
      state.currentOrder = null;
    },
  },
});

export const { setOrders, addOrder, clearOrders } = orderSlice.actions;
export default orderSlice.reducer;
