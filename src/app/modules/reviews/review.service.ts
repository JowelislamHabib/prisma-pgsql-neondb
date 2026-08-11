import { prisma } from "../../lib/prisma";
import { UserRole } from "../../../generated/prisma/enums";
import type {
  IReviewPayload,
  IReviewUpdatePayload,
} from "./review.interface";

const createReview = async (userId: string, reviewData: IReviewPayload) => {
  const product = await prisma.product.findUnique({
    where: { id: reviewData.productId, isDeleted: false },
  });
  if (!product) throw new Error("Product Not Found");

  const existingReview = await prisma.review.findUnique({
    where: {
      productId_userId: {
        productId: reviewData.productId,
        userId,
      },
    },
  });
  if (existingReview && !existingReview.isDeleted) {
    throw new Error("You have already reviewed this product");
  }
  if (existingReview && existingReview.isDeleted) {
    const restored = await prisma.review.update({
      where: { id: existingReview.id },
      data: { ...reviewData, isDeleted: false },
    });
    return restored;
  }

  const review = await prisma.review.create({
    data: { ...reviewData, userId },
  });
  return review;
};

const getAllReviews = async () => {
  const reviews = await prisma.review.findMany({
    where: { isDeleted: false },
    include: {
      user: { select: { id: true, name: true, image: true } },
      product: { select: { id: true, name: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  return reviews;
};

const getReviewsByProduct = async (productId: string) => {
  const product = await prisma.product.findUnique({
    where: { id: productId, isDeleted: false },
  });
  if (!product) throw new Error("Product Not Found");

  const reviews = await prisma.review.findMany({
    where: { productId, isDeleted: false },
    include: {
      user: { select: { id: true, name: true, image: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  return reviews;
};

const getSingleReview = async (id: string) => {
  const review = await prisma.review.findUnique({
    where: { id, isDeleted: false },
    include: {
      user: { select: { id: true, name: true, image: true } },
      product: { select: { id: true, name: true } },
    },
  });
  if (!review) throw new Error("Review Not Found");
  return review;
};

const updateReview = async (
  id: string,
  userId: string,
  role: UserRole,
  reviewPayload: IReviewUpdatePayload,
) => {
  const existingReview = await prisma.review.findUnique({
    where: { id, isDeleted: false },
  });
  if (!existingReview) throw new Error("Review Not Found");
  if (role !== UserRole.ADMIN && existingReview.userId !== userId) {
    throw new Error("You do not have permission to update this review");
  }

  const review = await prisma.review.update({
    where: { id },
    data: reviewPayload,
  });
  return review;
};

const deleteReview = async (
  id: string,
  userId: string,
  role: UserRole,
) => {
  const existingReview = await prisma.review.findUnique({
    where: { id, isDeleted: false },
  });
  if (!existingReview) throw new Error("Review Not Found");
  if (role !== UserRole.ADMIN && existingReview.userId !== userId) {
    throw new Error("You do not have permission to delete this review");
  }

  const review = await prisma.review.update({
    where: { id },
    data: { isDeleted: true },
  });
  return review;
};

export const reviewService = {
  createReview,
  getAllReviews,
  getReviewsByProduct,
  getSingleReview,
  updateReview,
  deleteReview,
};
