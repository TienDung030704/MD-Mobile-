import prisma from "../config/prisma.js";
import type { CreateOrderBody } from "../utils/order.validate.js";

class OrderService {
  // 1. Tạo đơn hàng mới từ giỏ hàng của người dùng
  async createOrder(userId: string, data: CreateOrderBody) {
    // Bước 1: Lấy giỏ hàng hiện tại của user từ MySQL
    const cart = await prisma.cart.findFirst({
      where: { userId },
      include: {
        items: {
          include: {
            product: true,
            variant: true,
          },
        },
      },
    });

    if (!cart || cart.items.length === 0) {
      return { success: false, message: "Giỏ hàng đang trống, không thể đặt hàng" };
    }

    // Bước 2: Nếu có truyền itemIds thì chỉ đặt các món được chọn, không thì đặt cả giỏ
    const selectedItems =
      data.itemIds && data.itemIds.length > 0
        ? cart.items.filter((item) => data.itemIds?.includes(item.id))
        : cart.items;

    if (selectedItems.length === 0) {
      return { success: false, message: "Không có sản phẩm hợp lệ để đặt hàng" };
    }

    // Bước 3: Tính tổng tiền thật từ giá trong DB (chống sửa giá phía Client)
    const orderItemsData = selectedItems.map((item) => {
      const unitPrice = Number(item.variant?.price ?? item.product.price);
      return {
        productId: item.productId,
        variantId: item.variantId,
        productName: item.product.name,
        variantName: item.variant?.name ?? null,
        sku: item.variant?.sku ?? null,
        thumbnail: item.variant?.image || item.product.thumbnail,
        price: unitPrice,
        quantity: item.quantity,
        totalPrice: unitPrice * item.quantity,
      };
    });

    const subtotal = orderItemsData.reduce((sum, item) => sum + item.totalPrice, 0);
    const shippingFee = 0;
    const discountAmount = 0;
    const total = subtotal - discountAmount + shippingFee;
    const orderNumber = `MD-${Date.now()}`;
    const orderedCartItemIds = selectedItems.map((item) => item.id);

    // Bước 4: Lưu Order + OrderItems và xóa các món đã đặt khỏi giỏ trong 1 transaction
    const order = await prisma.$transaction(async (tx) => {
      const createdOrder = await tx.order.create({
        data: {
          orderNumber,
          userId,
          recipientName: data.recipientName,
          recipientPhone: data.recipientPhone,
          shippingProvince: data.shippingProvince,
          shippingDistrict: data.shippingDistrict,
          shippingWard: data.shippingWard,
          shippingAddress: data.shippingAddress,
          paymentMethod: data.paymentMethod,
          notes: data.notes || null,
          subtotal,
          shippingFee,
          discountAmount,
          total,
          items: {
            create: orderItemsData,
          },
        },
        include: {
          items: true,
        },
      });

      await tx.cartItem.deleteMany({
        where: { id: { in: orderedCartItemIds } },
      });

      return createdOrder;
    });

    return {
      success: true,
      message: "Đặt hàng thành công!",
      data: order,
    };
  }

  // 2. Lấy danh sách đơn hàng của người dùng hiện tại
  async getMyOrders(userId: string) {
    const orders = await prisma.order.findMany({
      where: { userId },
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });

    return {
      success: true,
      data: orders,
    };
  }

  // 3. Lấy chi tiết 1 đơn hàng của người dùng hiện tại
  async getOrderById(userId: string, orderId: string) {
    const order = await prisma.order.findFirst({
      where: { id: orderId, userId },
      include: { items: true },
    });

    if (order) {
      return { success: true, data: order };
    } else {
      return { success: false, message: "Không tìm thấy đơn hàng" };
    }
  }
}

export default new OrderService();
