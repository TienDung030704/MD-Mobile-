import { Router } from "express";
import {
  createOrder,
  getMyOrders,
  getOrderById,
} from "../controllers/order.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

/**
 * Danh sách Endpoint Đơn hàng (/api/orders) — Yêu cầu đăng nhập
 */
// 1. Tạo đơn hàng mới: POST /api/orders
router.post("/", authMiddleware, createOrder);

// 2. Lấy danh sách đơn hàng của người dùng hiện tại: GET /api/orders
router.get("/", authMiddleware, getMyOrders);

// 3. Lấy chi tiết 1 đơn hàng: GET /api/orders/:id
router.get("/:id", authMiddleware, getOrderById);

export default router;
