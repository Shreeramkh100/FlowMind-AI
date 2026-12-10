import type { Types } from "mongoose";
import type { UserRole } from "../utils/constants.js";

declare global {
  namespace Express {
    interface Request {
      user?: {
        _id: Types.ObjectId;
        userName: string;
        email: string;
      };
      accessToken?: string;
      projectRole?: UserRole;
    }
  }
}

export {};
