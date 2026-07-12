// src/middlewares/auth.middleware.ts

import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

import { IJwtPayload } from "../interfaces/IAuth.js";
import * as userRepository from "../repositories/user.repository.js";
import * as sessionRepository from "../repositories/session.repository.js";

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authorizationHeader = req.get("Authorization");

    if (!authorizationHeader) {
      return res.status(401).json({
        message: "Authentication required"
      });
    }

    const [scheme, token] = authorizationHeader.split(" ");

    if (scheme !== "Bearer" || !token) {
      return res.status(401).json({
        message: "Invalid authorization header"
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_ACCESS_SECRET as string
    ) as IJwtPayload;

    const session =
      await sessionRepository.findActiveSession(
        decoded.sessionId
      );

    if (!session) {
      return res.status(401).json({
        message: "Session is no longer active"
      });
    }

    if (
      session.userId.toString() !== decoded.userId
    ) {
      return res.status(401).json({
        message: "Invalid session"
      });
    }

    // const user = await userRepository.findUserById(
    //   decoded.userId
    // );

    // if (!user) {
    //   return res.status(401).json({
    //     message: "User not found"
    //   });
    // }

    // req.user = user;

    req.auth = {
      userId: decoded.userId,
      sessionId: decoded.sessionId
    };

    next();
  } catch {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};