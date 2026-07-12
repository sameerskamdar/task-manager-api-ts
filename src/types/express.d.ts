import { IUser } from "../interfaces/IUser.js";

declare global {
  namespace Express {
    interface Request {
      // user?: IUser;
      auth?: {
        userId: string;
        sessionId: string;
      };
    }
  }
}