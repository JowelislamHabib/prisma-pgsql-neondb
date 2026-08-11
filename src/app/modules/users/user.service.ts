import bcrypt from "bcryptjs";
import { prisma } from "../../lib/prisma";
import type {
  IUserLoginPayload,
  IUserPayload,
  IJwtPayloadType,
  IUserUpdatePayload,
} from "./user.interface";
import jwt from "jsonwebtoken";

const signup = async (user: IUserPayload) => {
  const hashPassword = bcrypt.hashSync(user.password, 10);

  // trying to create a new user in the database using the prisma client
  const userData = await prisma.user.create({
    data: { ...user, password: hashPassword },
  });
  console.log(user, "user data from service layer");
  //   returning the newly created user data to the controller layer
  return userData;
};

const login = async (userData: IUserLoginPayload) => {
  // check if the user existing
  const user = await prisma.user.findUnique({
    where: { email: userData.email, isDeleted: false },
  });

  const verifyPass = await bcrypt.compare(
    userData.password,
    user?.password as string,
  );

  if (!verifyPass) {
    throw new Error("Invalid email or password");
  }
  //   creating access token for the user
  if (user) {
    const tokenPayload: IJwtPayloadType = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };

    let accessToken = jwt.sign(tokenPayload, process.env.JWT_SECRET as string, {
      expiresIn: "1d",
    });

    return { accessToken, user };
  }
};

const getAllUser = async () => {
  const allUser = await prisma.user.findMany({
    where: { isDeleted: false },
  });
  return allUser;
};

const getSingleUser = async (id: string) => {
  const singleUser = await prisma.user.findUnique({
    where: { id, isDeleted: false },
  });
  if (!singleUser) throw new Error("User Not Found");
  return singleUser;
};

const updateSingleUser = async (
  id: string,
  userPayload: IUserUpdatePayload,
) => {
  const updateUser = await prisma.user.update({
    where: { id: id },
    data: userPayload,
  });

  if (!updateUser) throw Error("User Update failed");

  return updateUser;
};

const deleteSingleUser = async (id: string) => {
  const deleteUser = await prisma.user.update({
    where: { id: id },
    data: { isDeleted: true },
  });

  if (!deleteUser) throw Error("User delete failed");

  return deleteUser;
};

export const userService = {
  signup,
  login,
  getAllUser,
  getSingleUser,
  updateSingleUser,
  deleteSingleUser,
};
