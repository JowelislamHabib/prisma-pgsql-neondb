import { prisma } from "../../lib/prisma";
import { UserRole } from "../../../generated/prisma/enums";
import type {
  IOrderPayload,
  IOrderUpdatePayload,
} from "./order.interface";

const createOrder = async (userId: string, orderData: IOrderPayload) => {
  const order = await prisma.$transaction(async (tx) => {
    let totalPrice = 0;
    const orderItems = [];

    for (const item of orderData.items) {
      const product = await tx.product.findUnique({
        where: { id: item.productId, isDeleted: false },
      });
      if (!product) throw new Error(`Product Not Found: ${item.productId}`);
      if (product.stock < item.quantity) {
        throw new Error(`Insufficient stock for ${product.name}`);
      }

      totalPrice += product.price * item.quantity;

      await tx.product.update({
        where: { id: product.id },
        data: { stock: { decrement: item.quantity } },
      });

      orderItems.push({
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
      });
    }

    return tx.order.create({
      data: {
        userId,
        totalPrice,
        items: { create: orderItems },
      },
      include: {
        items: { include: { product: true } },
      },
    });
  });

  return order;
};

const getAllOrders = async () => {
  const orders = await prisma.order.findMany({
    where: { isDeleted: false },
    include: {
      user: { select: { id: true, name: true, email: true } },
      items: { include: { product: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  return orders;
};

const getMyOrders = async (userId: string) => {
  const orders = await prisma.order.findMany({
    where: { userId, isDeleted: false },
    include: {
      items: { include: { product: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  return orders;
};

const getSingleOrder = async (
  id: string,
  userId: string,
  role: UserRole,
) => {
  const order = await prisma.order.findUnique({
    where: { id, isDeleted: false },
    include: {
      user: { select: { id: true, name: true, email: true } },
      items: { include: { product: true } },
    },
  });
  if (!order) throw new Error("Order Not Found");
  if (role !== UserRole.ADMIN && order.userId !== userId) {
    throw new Error("You do not have permission to access this order");
  }
  return order;
};

const updateOrder = async (id: string, orderPayload: IOrderUpdatePayload) => {
  const order = await prisma.order.update({
    where: { id, isDeleted: false },
    data: orderPayload,
  });
  if (!order) throw new Error("Order update failed");
  return order;
};

const deleteOrder = async (id: string) => {
  const order = await prisma.order.update({
    where: { id },
    data: { isDeleted: true },
  });
  if (!order) throw new Error("Order delete failed");
  return order;
};

export const orderService = {
  createOrder,
  getAllOrders,
  getMyOrders,
  getSingleOrder,
  updateOrder,
  deleteOrder,
};
