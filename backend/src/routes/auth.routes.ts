import { Router } from "express";
import { register, getMe, login } from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

/**
 * Danh sách Endpoint Xác thực (/api/auth)
 */
// 1. Đăng ký tài khoản mới: POST /api/auth/register
router.post("/register", register);

// 2. Lấy thông tin người dùng hiện tại: GET /api/auth/me (cần đăng nhập)
router.get("/me", authMiddleware, getMe);

// 3. Đăng nhập tài khoản: POST /api/auth/login
router.post("/login", login);
export default router;
