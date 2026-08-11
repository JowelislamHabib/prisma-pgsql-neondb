import type { jwtPayloadType } from "../../app/modules/users/user.interface";

declare global {
  namespace Express {
    interface Request {
      user?: jwtPayloadType;
    }
  }
}

export {};
