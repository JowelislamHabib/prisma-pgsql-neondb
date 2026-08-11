import { Router } from "express";
import { reviewController } from "./review.controller";
import { auth } from "../../middlewires/auth";
import { UserRole } from "../../../generated/prisma/enums";

const router = Router();

router.post("/", auth(UserRole.CUSTOMER, UserRole.ADMIN), reviewController.createReview);
router.get("/", reviewController.getAllReviews);
router.get("/product/:productId", reviewController.getReviewsByProduct);
router.get("/:id", reviewController.getSingleReview);
router.patch("/:id", auth(UserRole.CUSTOMER, UserRole.ADMIN), reviewController.updateReview);
router.delete("/:id", auth(UserRole.CUSTOMER, UserRole.ADMIN), reviewController.deleteReview);

export const reviewRoute = router;
