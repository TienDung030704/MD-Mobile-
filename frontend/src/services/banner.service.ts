import { createAsyncThunk } from "@reduxjs/toolkit";
import http from "../utils/http";
import type { Banner, ApiResponse } from "@/types";

// Lấy danh sách banner từ API (có thể lọc theo position, VD: "hero_slider")
export const fetchBanners = createAsyncThunk(
  "banner/fetchBanners",
  async (position: string | undefined = undefined, { rejectWithValue }) => {
    try {
      const res = await http.get<unknown, ApiResponse<Banner[]>>(
        "/api/banners",
        { params: position ? { position } : undefined },
      );
      return res.data;
    } catch (error) {
      return rejectWithValue(
        (error as Error).message || "Lỗi tải danh sách banner",
      );
    }
  },
);
