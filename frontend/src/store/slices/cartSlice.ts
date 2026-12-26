import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Cart } from "@/types/cart";

export interface CartState {
  cart: Cart | null;
}

const initialState: CartState = {
  cart: null,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Lưu giỏ hàng vào Redux sau khi gọi getCartAction
    setCart: (state, action: PayloadAction<Cart | null>) => {
      state.cart = action.payload;
    },

    // Xóa giỏ hàng trên state (VD: khi đăng xuất)
    clearCart: (state) => {
      state.cart = null;
    },
  },
});

export const { setCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
