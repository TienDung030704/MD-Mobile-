import { Router } from "express";
import productRoutes from "./product.routes.js";
import bannerRoutes from "./banner.routes.js";
import brandRoutes from "./brand.routes.js";
import authRoutes from "./auth.routes.js";
import cartRoutes from "./cart.routes.js";
import orderRoutes from "./order.routes.js";

const router = Router();

// Health check: GET /api/health
router.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    message: "MD Mobile API Server đang hoạt động tốt",
    timestamp: new Date().toISOString(),
  });
});

// Resources
router.use("/products", productRoutes);
router.use("/banners", bannerRoutes);
router.use("/brands", brandRoutes);
router.use("/auth", authRoutes);
router.use("/cart", cartRoutes);
router.use("/orders", orderRoutes);

export default router;
