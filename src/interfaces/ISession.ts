import { Types } from "mongoose";

export interface ISession {
  userId: Types.ObjectId;
  refreshTokenHash: string;
  refreshTokenId: string;
  deviceName?: string;
  revoked: boolean;
  expiresAt: Date;
}