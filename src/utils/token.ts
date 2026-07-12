// utils/token.ts

import jwt, { SignOptions } from "jsonwebtoken";

const accessExpiresIn =
  (process.env.JWT_ACCESS_EXPIRES_IN ??
    "15m") as SignOptions["expiresIn"];

const refreshExpiresIn =
  (process.env.JWT_REFRESH_EXPIRES_IN ??
    "30d") as SignOptions["expiresIn"];

export const generateAccessToken = (
  userId: string,
  sessionId: string
) => {
  return jwt.sign(
    {
      userId,
      sessionId
    },
    process.env.JWT_ACCESS_SECRET as string,
    {
      expiresIn: accessExpiresIn
    }
  );
};

export const generateRefreshToken = (
  userId: string,
  sessionId: string
): {
  refreshToken: string;
  jti: string;
} => {
  const jti = crypto.randomUUID();

  const refreshToken = jwt.sign(
    {
      userId,
      sessionId
    },
    process.env.JWT_REFRESH_SECRET as string,
    {
      expiresIn: refreshExpiresIn,
      jwtid: jti
    }
  );

  return {
    refreshToken,
    jti
  };
};