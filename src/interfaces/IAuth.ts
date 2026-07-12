export interface IJwtPayload {
  userId: string;
  sessionId: string;
}

export interface IRefreshTokenPayload {
  userId: string;
  sessionId: string;
  jti: string;
}