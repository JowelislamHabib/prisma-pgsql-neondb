import type { UserRole } from "../../../generated/prisma/enums";

export interface IUserPayload {
  name: string;
  email: string;
  password: string;
}

export interface IUserLoginPayload {
  email: string;
  password: string;
}

export interface IJwtPayloadType {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface IUserUpdatePayload {
  name?: string;
  image?: string;
  address?: string;
  phone?: string;
}
