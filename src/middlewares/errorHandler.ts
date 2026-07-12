import { ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (
  err,
  req,
  res,
  next
) => {
  console.error(err);
  return res.status(400).json({
    message: err instanceof Error ? err.message : "Bad Request",
  });
};