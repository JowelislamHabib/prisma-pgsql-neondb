import type { IJwtPayloadType } from "../../app/modules/users/user.interface";

declare global {
  namespace Express {
    interface Request {
      user?: IJwtPayloadType;
    }
  }
}

export {};
