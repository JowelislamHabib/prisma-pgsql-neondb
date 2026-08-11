import { Router } from "express";
import { productController } from "./product.controller";
import { auth } from "../../middlewires/auth";
import { UserRole } from "../../../generated/prisma/enums";

const router = Router();

router.post("/", auth(UserRole.ADMIN), productController.createProduct);
router.get("/", productController.getAllProducts);
router.get("/:id", productController.getSingleProduct);
router.patch("/:id", auth(UserRole.ADMIN), productController.updateProduct);
router.delete("/:id", auth(UserRole.ADMIN), productController.deleteProduct);

export const productRoute = router;
