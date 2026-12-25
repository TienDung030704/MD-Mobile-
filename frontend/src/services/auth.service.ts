import http from "../utils/http";
import type { ApiResponse, User } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export interface RegisterPayload {
  name: string;
  phoneNumber: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  phoneNumber: string;
  password: string;
}

/** Gọi API đăng ký tài khoản sang Express Backend */
export async function registerApi(payload: RegisterPayload) {
  const response = await fetch(`${API_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const result = await response.json();
  return { ok: response.ok, result };
}

/** Gọi API đăng nhập tài khoản sang Express Backend */
export async function loginApi(payload: LoginPayload) {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const result = await response.json();
  return { ok: response.ok, result };
}

/** Gọi API lấy thông tin user hiện tại từ accessToken bằng Axios */
export async function getMeApi(accessToken: string) {
  const response = await http.get<unknown, ApiResponse<User>>("/api/auth/me", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return response;
}
