import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import jwtConfig from "../config/jwt.js";
import type { TokenPayload } from "../types/index.js";

export interface AuthRequest extends Request {
  user?: TokenPayload;
}

/**
 * Middleware xác thực người dùng qua Header: Authorization: Bearer <accessToken>
 */
export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  // Bước 1: Kiểm tra header Authorization
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Bạn chưa đăng nhập",
    });
  }

  // Bước 2: Tách lấy chuỗi accessToken
  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Access Token không hợp lệ",
    });
  }

  // Bước 3: Giải mã & xác thực chữ ký bằng accessSecret
  try {
    const decoded = jwt.verify(token, jwtConfig.accessSecret) as TokenPayload;

    // Bước 4: Gắn thông tin user vào req.user và cho đi tiếp sang Controller
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({
      success: false,
      message: "Token không hợp lệ hoặc đã hết hạn",
    });
  }
};
