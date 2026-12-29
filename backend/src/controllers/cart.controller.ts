import { Response } from "express";
import cartService from "../services/cart.service.js";
import {
  validateAddToCartBody,
  validateCartItemId,
  validateUpdateCartBody,
} from "../utils/cart.validate.js";
import type { AuthRequest } from "../middlewares/auth.middleware.js";

// 1. Lấy giỏ hàng: GET /api/cart
export const getCart = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: "Bạn chưa đăng nhập" });
    }

    const result = await cartService.getAllCart(req.user.id);
    return res.status(200).json(result);
  } catch (error) {
    console.error("BACKEND ERROR:", error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Lỗi máy chủ",
    });
  }
};

// 2. Thêm sản phẩm vào giỏ: POST /api/cart
export const addToCart = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: "Bạn chưa đăng nhập" });
    }

    const check = validateAddToCartBody(req.body);
    if (!check.success) {
      return res.status(400).json({ success: false, message: check.message });
    }

    const result = await cartService.addCart(req.user.id, {
      ...check.data,
      quantity: check.data.quantity ?? 1,
    });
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

// 3. Xóa sản phẩm khỏi giỏ: DELETE /api/cart/:itemId
export const removeFromCart = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: "Bạn chưa đăng nhập" });
    }

    const check = validateCartItemId(req.params);
    if (!check.success) {
      return res.status(400).json({ success: false, message: check.message });
    }

    const result = await cartService.removeCart(req.user.id, check.data.itemId);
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

// 4. Cập nhật số lượng sản phẩm trong giỏ: PATCH /api/cart/:itemId
export const updateCartItem = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: "Bạn chưa đăng nhập" });
    }

    const checkParams = validateCartItemId(req.params);
    if (!checkParams.success) {
      return res.status(400).json({ success: false, message: checkParams.message });
    }

    const checkBody = validateUpdateCartBody(req.body);
    if (!checkBody.success) {
      return res.status(400).json({ success: false, message: checkBody.message });
    }

    const result = await cartService.updateCart(
      req.user.id,
      checkParams.data.itemId,
      checkBody.data.quantity,
    );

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
