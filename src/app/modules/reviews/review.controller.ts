import type { Request, Response } from "express";
import { reviewService } from "./review.service";
import type {
  IReviewPayload,
  IReviewUpdatePayload,
} from "./review.interface";
import type { UserRole } from "../../../generated/prisma/enums";

const createReview = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id as string;
    const reviewData: IReviewPayload = req.body;
    const result = await reviewService.createReview(userId, reviewData);

    res.json({
      status: 201,
      message: "Review created successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const getAllReviews = async (req: Request, res: Response) => {
  try {
    const result = await reviewService.getAllReviews();
    res.json({
      status: 200,
      message: "All Reviews retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const getReviewsByProduct = async (req: Request, res: Response) => {
  try {
    const productId = req.params.productId as string;
    const result = await reviewService.getReviewsByProduct(productId);
    res.json({
      status: 200,
      message: "Reviews retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const getSingleReview = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const result = await reviewService.getSingleReview(id);
    res.json({
      status: 200,
      message: "Review retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const updateReview = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const userId = req.user?.id as string;
    const role = req.user?.role as UserRole;
    const reviewPayload = req.body as IReviewUpdatePayload;
    const result = await reviewService.updateReview(
      id,
      userId,
      role,
      reviewPayload,
    );
    res.json({
      status: 200,
      message: "Review updated successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const deleteReview = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const userId = req.user?.id as string;
    const role = req.user?.role as UserRole;
    const result = await reviewService.deleteReview(id, userId, role);
    res.json({
      status: 200,
      message: "Review deleted successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

export const reviewController = {
  createReview,
  getAllReviews,
  getReviewsByProduct,
  getSingleReview,
  updateReview,
  deleteReview,
};
