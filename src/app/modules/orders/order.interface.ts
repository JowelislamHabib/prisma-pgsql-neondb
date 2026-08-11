import type { OrderStatus } from "../../../generated/prisma/enums";

export interface IOrderItemPayload {
  productId: string;
  quantity: number;
}

export interface IOrderPayload {
  items: IOrderItemPayload[];
}

export interface IOrderUpdatePayload {
  status: OrderStatus;
}
