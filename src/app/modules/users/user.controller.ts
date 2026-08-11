import type { Request, Response } from "express";
import { userService } from "./user.service";
import type { IUserPayload, IUserUpdatePayload } from "./user.interface";

const signup = async (req: Request, res: Response) => {
  try {
    // retrieve the payload from the user/client request
    const userData: IUserPayload = req.body;

    //   sending the payload to the service layer to create a new user in the database
    const result = await userService.signup(userData);

    //   sending the newly created user data back to the client as a response
    res.json({
      status: 201,
      message: "User created successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const login = async (req: Request, res: Response) => {
  try {
    const userData = req.body;
    const result = await userService.login(userData);
    res.cookie("accessToken", result?.accessToken, {
      secure: false,
      httpOnly: true,
      sameSite: "strict",
    });

    res.json({
      status: 200,
      message: "User logged in successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const getAllUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.getAllUser();
    res.json({
      status: 200,
      message: "All User retrived successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const getSingleUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const result = await userService.getSingleUser(id);

    res.json({
      status: 200,
      message: "User retrived successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const updateSingleUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const userPayload = req.body as IUserUpdatePayload;
    const result = await userService.updateSingleUser(id, userPayload);

    res.json({
      status: 200,
      message: "User updated successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

const deleteSingleUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const result = await userService.deleteSingleUser(id);

    res.json({
      status: 200,
      message: "User deleted successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};
const logout = async (req: Request, res: Response) => {
  try {
    res.clearCookie("accessToken");
    res.json({
      status: 200,
      message: "User logged out successfully",
    });
  } catch (error: any) {
    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

export const userController = {
  signup,
  login,
  logout,
  getAllUser,
  getSingleUser,
  updateSingleUser,
  deleteSingleUser,
};
