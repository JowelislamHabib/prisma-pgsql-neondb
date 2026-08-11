import type { Request, Response } from "express";
import { orderService } from "./order.service";
import type {
  IOrderPayload,
  IOrderUpdatePayload,
} from "./order.interface";
import type { UserRole } from "../../../generated/prisma/enums";

const createOrder = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id as string;
    const orderData: IOrderPayload = req.body;
    const result = await orderService.createOrder(userId, orderData);

    res.json({
      status: 201,
      message: "Order created successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const getAllOrders = async (req: Request, res: Response) => {
  try {
    const result = await orderService.getAllOrders();
    res.json({
      status: 200,
      message: "All Orders retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const getMyOrders = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id as string;
    const result = await orderService.getMyOrders(userId);
    res.json({
      status: 200,
      message: "My Orders retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const getSingleOrder = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const userId = req.user?.id as string;
    const role = req.user?.role as UserRole;
    const result = await orderService.getSingleOrder(id, userId, role);
    res.json({
      status: 200,
      message: "Order retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const updateOrder = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const orderPayload = req.body as IOrderUpdatePayload;
    const result = await orderService.updateOrder(id, orderPayload);
    res.json({
      status: 200,
      message: "Order updated successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const deleteOrder = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const result = await orderService.deleteOrder(id);
    res.json({
      status: 200,
      message: "Order deleted successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

export const orderController = {
  createOrder,
  getAllOrders,
  getMyOrders,
  getSingleOrder,
  updateOrder,
  deleteOrder,
};
