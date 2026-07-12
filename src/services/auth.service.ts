import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import {
  IRefreshTokenPayload
} from "../interfaces/IAuth.js";

import * as sessionRepository
  from "../repositories/session.repository.js";
import * as userRepository from "../repositories/user.repository.js";

import {
  generateAccessToken,
  generateRefreshToken
} from "../utils/token.js";

export const authenticateUser = async (
    email: string,
    password: string,
    deviceName?: string
) => {
    try {
        const user = await userRepository.findUserByEmail(email);

        if (!user) {
            throw new Error("Unable to login");
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            throw new Error("Unable to login");
        }

        const session = await sessionRepository.createSession(
            user._id.toString()
        );
        const userId = user._id.toString();
        const sessionId = session._id.toString();
        const accessToken = generateAccessToken(
            userId,
            sessionId
        );
        const {
            refreshToken,
            jti
        } = generateRefreshToken(
            userId,
            sessionId
        );
        // Never store the raw refresh token
        session.refreshTokenHash = await bcrypt.hash(
            refreshToken,
            10
        );

        session.refreshTokenId = jti;
        await session.save();
        const userObject = user.toObject();
        const {
            password: _password,
            ...userWithoutPassword
        } = userObject;

        return {
            user: userWithoutPassword,
            accessToken,
            refreshToken
        };

    }
    catch (error) {
        console.error("Error creating session:", error);

        throw new Error("Unable to login");
    }
};

export const refreshTokens = async (
  oldRefreshToken: string
) => {
  const decoded = jwt.verify(
    oldRefreshToken,
    process.env.JWT_REFRESH_SECRET as string
  ) as IRefreshTokenPayload;

  const session =
    await sessionRepository.findActiveSession(
      decoded.sessionId
    );

  if (!session) {
    throw new Error(
      "Session expired or revoked"
    );
  }

  if (
    session.userId.toString() !== decoded.userId
  ) {
    throw new Error("Invalid refresh token");
  }

  if (
    session.refreshTokenId !== decoded.jti
  ) {
    await sessionRepository.revokeSession(
      decoded.sessionId
    );

    throw new Error(
      "Refresh token reuse detected"
    );
  }

  const isValidToken = await bcrypt.compare(
    oldRefreshToken,
    session.refreshTokenHash
  );

  if (!isValidToken) {
    await sessionRepository.revokeSession(
      decoded.sessionId
    );

    throw new Error(
      "Invalid refresh token"
    );
  }

  const {
    refreshToken: newRefreshToken,
    jti: newRefreshTokenId
  } = generateRefreshToken(
    decoded.userId,
    decoded.sessionId
  );

  const newRefreshTokenHash =
    await bcrypt.hash(
      newRefreshToken,
      10
    );

  const rotatedSession =
    await sessionRepository.rotateRefreshToken(
      decoded.sessionId,
      decoded.jti,
      newRefreshTokenHash,
      newRefreshTokenId
    );

  if (!rotatedSession) {
    await sessionRepository.revokeSession(
      decoded.sessionId
    );

    throw new Error(
      "Refresh token already used"
    );
  }

  const newAccessToken =
    generateAccessToken(
      decoded.userId,
      decoded.sessionId
    );

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken
  };
};

export const findUserActiveSessions = async (
  userId: string
) => await sessionRepository.findUserSessions(
  userId
);