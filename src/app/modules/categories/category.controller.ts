import type { Request, Response } from "express";
import { categoryService } from "./category.service";
import type {
  ICategoryPayload,
  ICategoryUpdatePayload,
} from "./category.interface";

const createCategory = async (req: Request, res: Response) => {
  try {
    const categoryData: ICategoryPayload = req.body;
    const result = await categoryService.createCategory(categoryData);

    res.json({
      status: 201,
      message: "Category created successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const getAllCategories = async (req: Request, res: Response) => {
  try {
    const result = await categoryService.getAllCategories();
    res.json({
      status: 200,
      message: "All Categories retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const getSingleCategory = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const result = await categoryService.getSingleCategory(id);
    res.json({
      status: 200,
      message: "Category retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const updateCategory = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const categoryPayload = req.body as ICategoryUpdatePayload;
    const result = await categoryService.updateCategory(id, categoryPayload);
    res.json({
      status: 200,
      message: "Category updated successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const deleteCategory = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const result = await categoryService.deleteCategory(id);
    res.json({
      status: 200,
      message: "Category deleted successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

export const categoryController = {
  createCategory,
  getAllCategories,
  getSingleCategory,
  updateCategory,
  deleteCategory,
};
