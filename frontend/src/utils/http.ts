import axios, { AxiosInstance, AxiosResponse } from "axios";

// 1. Khởi tạo instance Axios dùng chung cho Frontend
const http: AxiosInstance = axios.create({
  // Đường dẫn gốc của API (ưu tiên biến môi trường, mặc định cổng backend 5000)
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000",
  // Thời gian chờ tối đa cho mỗi request là 10 giây
  timeout: 10000,
  // Tự động gửi kèm HttpOnly Cookie theo mỗi request sang Backend
  withCredentials: true,
  // Header mặc định gửi dữ liệu dạng JSON
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * 2. Response Interceptor — Tự động bóc tách data và gom nhóm lỗi tập trung
 */
http.interceptors.response.use(
  (response: AxiosResponse) => {
    return response.data;
  },
  (error) => {
    const errorMessage =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      "Đã có lỗi xảy ra khi kết nối máy chủ!";

    return Promise.reject(new Error(errorMessage));
  },
);

export default http;
export { http };
