import prisma from "../config/prisma.js";
import type { AddToCartBody } from "../utils/cart.validate.js";

class CartService {
  // 1. Lấy giỏ hàng
  async getAllCart(userId: string) {
    const cart = await prisma.cart.findFirst({
      where: { userId },
      include: {
        items: {
          orderBy: { createdAt: "desc" },
          include: {
            product: {
              select: { id: true, name: true, slug: true, thumbnail: true, price: true, originalPrice: true },
            },
            variant: true,
          },
        },
      },
    });

    if (!cart) {
      return { success: true, data: { items: [], totalQuantity: 0, subtotal: 0, discount: 0, shippingFee: 0, total: 0 } };
    }

    const totalQuantity = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.items.reduce(
      (sum, item) => sum + Number(item.variant?.price ?? item.product.price) * item.quantity,
      0,
    );

    return {
      success: true,
      data: { items: cart.items, totalQuantity, subtotal, discount: 0, shippingFee: 0, total: subtotal },
    };
  }

  // 2. Thêm sản phẩm vào giỏ
  async addCart(userId: string, data: AddToCartBody) {
    const { productId, variantId, quantity = 1 } = data;

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      return { success: false, message: "Không tìm thấy sản phẩm" };
    }

    const cart =
      (await prisma.cart.findFirst({ where: { userId } })) ??
      (await prisma.cart.create({ data: { userId } }));

    const existed = await prisma.cartItem.findFirst({
      where: { cartId: cart.id, productId, variantId: variantId ?? null },
    });

    const item = existed
      ? await prisma.cartItem.update({
          where: { id: existed.id },
          data: { quantity: existed.quantity + quantity },
        })
      : await prisma.cartItem.create({
          data: { cartId: cart.id, productId, variantId: variantId ?? null, quantity },
        });

    return { success: true, message: "Đã thêm sản phẩm vào giỏ hàng", data: item };
  }

  // 3. Xóa sản phẩm khỏi giỏ
  async removeCart(userId: string, itemId: string) {
    const item = await prisma.cartItem.findFirst({
      where: { id: itemId, cart: { userId } },
    });
    if (!item) {
      return { success: false, message: "Không tìm thấy sản phẩm trong giỏ hàng" };
    }

    await prisma.cartItem.delete({ where: { id: itemId } });
    return { success: true, message: "Đã xóa sản phẩm khỏi giỏ hàng" };
  }
}

export default new CartService();
