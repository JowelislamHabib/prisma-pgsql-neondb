import { Router } from "express";
import { userController } from "./user.controller";
import { auth } from "../../middlewires/auth";
import { UserRole } from "../../../generated/prisma/enums";

const router = Router();

// Create user

router.post("/signup", userController.signup);
router.post("/login", userController.login);
router.get("/", auth(UserRole.CUSTOMER), userController.getAllUser);

export const userRoute = router;
