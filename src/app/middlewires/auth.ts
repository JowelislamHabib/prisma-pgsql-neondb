import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma";
import type { IJwtPayloadType } from "../modules/users/user.interface";
import type { UserRole } from "../../generated/prisma/enums";

export const auth = (...roles: UserRole[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.cookie?.slice(12);
      // console.log(token);
      if (!token) {
        throw Error("Token not found");
      }
      const decodedUser = jwt.verify(
        token,
        process.env.JWT_SECRET as string,
      ) as IJwtPayloadType;
      const userData = await prisma.user.findUnique({
        select: { email: true, name: true, role: true, status: true },
        where: { email: decodedUser.email, isDeleted: false },
      });
      if (!userData) {
        throw Error("User not found");
      }
      if (userData.status === "SUSPENDED") {
        throw Error("User is suspended");
      }
      if (roles.length && !roles.includes(decodedUser.role)) {
        throw new Error("You do not have permission to access this resource");
      }
      req.user = decodedUser;
      // console.log("User authenticated:", req.user);
      next();
    } catch (error: any) {
      res.json({
        status: 500,
        message: error.message,
      });
    }
  };
};
