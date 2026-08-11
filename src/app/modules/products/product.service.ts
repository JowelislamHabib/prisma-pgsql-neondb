import { prisma } from "../../lib/prisma";
import type {
  IProductPayload,
  IProductUpdatePayload,
} from "./product.interface";

const createProduct = async (productData: IProductPayload) => {
  const category = await prisma.category.findUnique({
    where: { id: productData.categoryId, isDeleted: false },
  });
  if (!category) throw new Error("Category Not Found");

  const product = await prisma.product.create({
    data: productData,
  });
  return product;
};

const getAllProducts = async () => {
  const products = await prisma.product.findMany({
    where: { isDeleted: false },
    include: {
      category: { select: { id: true, name: true } },
      _count: { select: { reviews: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  return products;
};

const getSingleProduct = async (id: string) => {
  const product = await prisma.product.findUnique({
    where: { id, isDeleted: false },
    include: {
      category: { select: { id: true, name: true } },
      reviews: {
        where: { isDeleted: false },
        include: { user: { select: { id: true, name: true, image: true } } },
      },
    },
  });
  if (!product) throw new Error("Product Not Found");
  return product;
};

const updateProduct = async (
  id: string,
  productPayload: IProductUpdatePayload,
) => {
  if (productPayload.categoryId) {
    const category = await prisma.category.findUnique({
      where: { id: productPayload.categoryId, isDeleted: false },
    });
    if (!category) throw new Error("Category Not Found");
  }

  const product = await prisma.product.update({
    where: { id, isDeleted: false },
    data: productPayload,
  });
  if (!product) throw new Error("Product update failed");
  return product;
};

const deleteProduct = async (id: string) => {
  const product = await prisma.product.update({
    where: { id },
    data: { isDeleted: true },
  });
  if (!product) throw new Error("Product delete failed");
  return product;
};

export const productService = {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
};
