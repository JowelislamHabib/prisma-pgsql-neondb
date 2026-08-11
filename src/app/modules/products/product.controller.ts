import type { Request, Response } from "express";
import { productService } from "./product.service";
import type {
  IProductPayload,
  IProductUpdatePayload,
} from "./product.interface";

const createProduct = async (req: Request, res: Response) => {
  try {
    const productData: IProductPayload = req.body;
    const result = await productService.createProduct(productData);

    res.json({
      status: 201,
      message: "Product created successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const getAllProducts = async (req: Request, res: Response) => {
  try {
    const result = await productService.getAllProducts();
    res.json({
      status: 200,
      message: "All Products retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const getSingleProduct = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const result = await productService.getSingleProduct(id);
    res.json({
      status: 200,
      message: "Product retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const updateProduct = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const productPayload = req.body as IProductUpdatePayload;
    const result = await productService.updateProduct(id, productPayload);
    res.json({
      status: 200,
      message: "Product updated successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const deleteProduct = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const result = await productService.deleteProduct(id);
    res.json({
      status: 200,
      message: "Product deleted successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

export const productController = {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
};
