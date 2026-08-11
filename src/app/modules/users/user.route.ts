import { Router } from "express";
import { userController } from "./user.controller";
import { auth } from "../../middlewires/auth";
import { UserRole } from "../../../generated/prisma/enums";

const router = Router();

// Create user

router.post("/signup", userController.signup);
router.post("/login", userController.login);
router.post("/logout", userController.logout);
router.get("/", auth(UserRole.ADMIN), userController.getAllUser);
router.get("/:id", auth(UserRole.ADMIN), userController.getSingleUser);
router.patch(
  "/:id",
  auth(UserRole.CUSTOMER, UserRole.ADMIN),
  userController.updateSingleUser,
);
router.delete("/:id", auth(UserRole.ADMIN), userController.deleteSingleUser);

export const userRoute = router;
