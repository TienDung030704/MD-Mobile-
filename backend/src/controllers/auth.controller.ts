import { Request, Response } from "express";
import authService from "../services/auth.service.js";
import {
  validateRegisterBody,
  validateLoginBody,
} from "../utils/auth.validate.js";
import type { AuthRequest } from "../middlewares/auth.middleware.js";

// 1. Đăng ký tài khoản mới: POST /api/auth/register
export const register = async (req: Request, res: Response) => {
  try {
    const check = validateRegisterBody(req.body);
    if (!check.success) {
      return res.status(400).json({ success: false, message: check.message });
    }

    const result = await authService.register(check.data);

    if (result.success) {
      return res.status(201).json(result);
    } else {
      return res.status(409).json(result);
    }
  } catch (error) {
    console.error("BACKEND ERROR:", error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Lỗi máy chủ",
    });
  }
};

// 2. Lấy thông tin user hiện tại: GET /api/auth/me
export const getMe = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({
        success: false,
        message: "Bạn chưa đăng nhập",
      });
    }

    const result = await authService.getMe(req.user.id);

    if (result.success) {
      return res.status(200).json(result);
    } else {
      return res.status(404).json(result);
    }
  } catch (error) {
    console.error("BACKEND ERROR:", error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Lỗi máy chủ",
    });
  }
};

// 3. Đăng nhập tài khoản: POST /api/auth/login
export const login = async (req: Request, res: Response) => {
  try {
    const check = validateLoginBody(req.body);
    if (!check.success) {
      return res.status(400).json({ success: false, message: check.message });
    }

    const result = await authService.login(check.data);

    if (result.success) {
      return res.status(200).json(result);
    } else {
      return res.status(401).json(result);
    }
  } catch (error) {
    console.error("BACKEND ERROR:", error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Lỗi máy chủ",
    });
  }
};
