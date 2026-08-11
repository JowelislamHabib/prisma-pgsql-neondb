import type { UserRole } from "../../../generated/prisma/enums";

export interface userPayload {
  name: string;
  email: string;
  password: string;
}

export interface userLoginPayload {
  email: string;
  password: string;
}

export interface jwtPayloadType {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}
