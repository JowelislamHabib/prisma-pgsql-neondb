import { Router } from "express";
import { orderController } from "./order.controller";
import { auth } from "../../middlewires/auth";
import { UserRole } from "../../../generated/prisma/enums";

const router = Router();

router.post("/", auth(UserRole.CUSTOMER, UserRole.ADMIN), orderController.createOrder);
router.get("/", auth(UserRole.ADMIN), orderController.getAllOrders);
router.get("/my", auth(UserRole.CUSTOMER, UserRole.ADMIN), orderController.getMyOrders);
router.get("/:id", auth(UserRole.CUSTOMER, UserRole.ADMIN), orderController.getSingleOrder);
router.patch("/:id", auth(UserRole.ADMIN), orderController.updateOrder);
router.delete("/:id", auth(UserRole.ADMIN), orderController.deleteOrder);

export const orderRoute = router;
