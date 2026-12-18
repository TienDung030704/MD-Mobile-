import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "@/types";

export interface AuthState {
  user: User | null;
}

const initialState: AuthState = {
  user: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Lưu thông tin user vào Global State sau khi đăng ký / đăng nhập / F5 trang
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
    },

    // Xóa thông tin user khi đăng xuất
    clearUser: (state) => {
      state.user = null;
    },
  },
});

export const { setUser, clearUser } = authSlice.actions;
export default authSlice.reducer;
