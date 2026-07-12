// repositories/session.repository.ts

import Session from "../models/session.model.js";

export const createSession = (
  userId: string,
  userAgent?: string
) => {
  return new Session({
    userId,
    userAgent,
    revoked: false,
    expiresAt: new Date(
      Date.now() + 30 * 24 * 60 * 60 * 1000
    )
  });
};

export const findActiveSession = (
  sessionId: string
) => {
  return Session.findOne({
    _id: sessionId,
    revoked: false,
    expiresAt: {
      $gt: new Date()
    }
  });
};

export const revokeAllUserSessions = (
  userId: string
) => {
  return Session.updateMany(
    {
      userId
    },
    {
      revoked: true
    }
  );
};

export const updateRefreshTokenHash = (
  sessionId: string,
  refreshTokenHash: string
) => {
  return Session.findByIdAndUpdate(
    sessionId,
    {
      refreshTokenHash
    }
  );
};

export const rotateRefreshToken = (
  sessionId: string,
  currentRefreshTokenId: string,
  newRefreshTokenHash: string,
  newRefreshTokenId: string
) => {
  return Session.findOneAndUpdate(
    {
      _id: sessionId,
      refreshTokenId: currentRefreshTokenId,
      revoked: false,
      expiresAt: {
        $gt: new Date()
      }
    },
    {
      $set: {
        refreshTokenHash: newRefreshTokenHash,
        refreshTokenId: newRefreshTokenId
      }
    },
    {
      new: true
    }
  );
};

export const revokeSession = (
  sessionId: string
) => {
  return Session.findByIdAndUpdate(
    sessionId,
    {
      revoked: true
    }
  );
};

export const findUserSessions = (
  userId: string
) => {
  return Session.find({
    userId,
    revoked: false,
    expiresAt: {
      $gt: new Date()
    }
  });
};