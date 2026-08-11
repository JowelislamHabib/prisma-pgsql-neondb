import { prisma } from "../../lib/prisma";
import type {
  ICategoryPayload,
  ICategoryUpdatePayload,
} from "./category.interface";

const createCategory = async (categoryData: ICategoryPayload) => {
  const category = await prisma.category.create({
    data: categoryData,
  });
  return category;
};

const getAllCategories = async () => {
  const categories = await prisma.category.findMany({
    where: { isDeleted: false },
    include: {
      _count: { select: { products: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  return categories;
};

const getSingleCategory = async (id: string) => {
  const category = await prisma.category.findUnique({
    where: { id, isDeleted: false },
    include: { products: true },
  });
  if (!category) throw new Error("Category Not Found");
  return category;
};

const updateCategory = async (
  id: string,
  categoryPayload: ICategoryUpdatePayload,
) => {
  const category = await prisma.category.update({
    where: { id, isDeleted: false },
    data: categoryPayload,
  });
  if (!category) throw new Error("Category update failed");
  return category;
};

const deleteCategory = async (id: string) => {
  const category = await prisma.category.update({
    where: { id },
    data: { isDeleted: true },
  });
  if (!category) throw new Error("Category delete failed");
  return category;
};

export const categoryService = {
  createCategory,
  getAllCategories,
  getSingleCategory,
  updateCategory,
  deleteCategory,
};
