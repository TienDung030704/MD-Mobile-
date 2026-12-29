import { Router } from "express";
import {
  getCart,
  addToCart,
  removeFromCart,
  updateCartItem,
} from "../controllers/cart.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

/**
 * Danh sách Endpoint Giỏ hàng (/api/cart) — Yêu cầu đăng nhập
 */
// 1. Lấy giỏ hàng hiện tại: GET /api/cart
router.get("/", authMiddleware, getCart);

// 2. Thêm sản phẩm vào giỏ hàng: POST /api/cart
router.post("/", authMiddleware, addToCart);

// 3. Xóa 1 sản phẩm khỏi giỏ hàng: DELETE /api/cart/:itemId
router.delete("/:itemId", authMiddleware, removeFromCart);

// 4. Cập nhật số lượng sản phẩm: PATCH /api/cart/:itemId
router.patch("/:itemId", authMiddleware, updateCartItem);

export default router;
