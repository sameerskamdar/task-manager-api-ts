import {
  Request,
  Response
} from "express";

import * as authService
  from "../services/auth.service.js";

interface RefreshTokenRequest {
  refreshToken: string;
}

export const authenticateUser = async (
  req: Request,
  res: Response
) => {
  const { email, password } = req.body;

  try {
    const userWithToken = await authService.authenticateUser(email, password);
    res.json(userWithToken);
  } catch (error) {
    res.status(401).json({ message: "Authentication failed" });
  }
};

export const refreshToken = async (
  req: Request<
    {},
    {},
    RefreshTokenRequest
  >,
  res: Response
) => {
  const result =
    await authService.refreshTokens(
      req.body.refreshToken
    );

  return res.status(200).json(result);
};

export const findUserActiveSessions = async (
  req: Request,
  res: Response
) => await authService.findUserActiveSessions(
  req.auth?.userId as string
);