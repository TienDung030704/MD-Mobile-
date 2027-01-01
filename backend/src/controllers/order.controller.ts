import { Response } from "express";
import orderService from "../services/order.service.js";
import { validateCreateOrderBody } from "../utils/order.validate.js";
import type { AuthRequest } from "../middlewares/auth.middleware.js";

// 1. Tạo đơn hàng mới: POST /api/orders
export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: "Bạn chưa đăng nhập" });
    }

    const check = validateCreateOrderBody(req.body);
    if (!check.success) {
      return res.status(400).json({ success: false, message: check.message });
    }

    const result = await orderService.createOrder(req.user.id, {
      ...check.data,
      paymentMethod: check.data.paymentMethod ?? "COD",
    });

    if (result.success) {
      return res.status(201).json(result);
    } else {
      return res.status(400).json(result);
    }
  } catch (error) {
    console.error("BACKEND ERROR:", error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Lỗi máy chủ",
    });
  }
};

// 2. Lấy danh sách đơn hàng của tôi: GET /api/orders
export const getMyOrders = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: "Bạn chưa đăng nhập" });
    }

    const result = await orderService.getMyOrders(req.user.id);
    return res.status(200).json(result);
  } catch (error) {
    console.error("BACKEND ERROR:", error);
    return res.status(500).json({
      success: false,
      message: (error as Error).message || "Lỗi máy chủ",
    });
  }
};

// 3. Lấy chi tiết 1 đơn hàng: GET /api/orders/:id
export const getOrderById = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ success: false, message: "Bạn chưa đăng nhập" });
    }

    const orderId = String(req.params.id || "").trim();
    if (!orderId) {
      return res.status(400).json({ success: false, message: "Mã đơn hàng không hợp lệ" });
    }

    const result = await orderService.getOrderById(req.user.id, orderId);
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
