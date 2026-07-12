import { NextFunction, Request, Response } from "express";
import * as service from "../services/user.service.js";
import { IUser } from "../interfaces/IUser.js";
import { isDuplicateKeyError } from "../utils/mongoErrors.js";

export const getUserDetails = async (
  req: Request,
  res: Response
) => {
  const userId = req.auth?.userId;

  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const user = await service.getUserById(userId);
  res.json(user);
};

export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const user = await service.createUser(req.body);

    res.status(201).json(user);
  } catch (error: unknown) {
  if (
    isDuplicateKeyError(error) &&
    error.keyPattern?.email
  ) {
    return next(new Error("Email already registered"));
  }

  next(error);
}
};

export const authenticateUser = async (
  req: Request,
  res: Response
) => {
  const { email, password } = req.body;

  try {
    const userWithToken = await service.authenticateUser(email, password);
    res.json(userWithToken);
  } catch (error) {
    res.status(401).json({ message: "Authentication failed" });
  }
};

export const getUserById = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  const id: string = req.params.id;
  const user: IUser | null = await service.getUserById(id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.send(user);
};

export const updateUser = async (
  req: Request<{ id: string }>,
  res: Response<IUser | null | { message: string }>
) => {
  const id: string = req.params.id;
  const user: Partial<IUser> = req.body;
  const updatedUser: IUser | null = await service.updateUser(id, user);

  if (!updatedUser) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(updatedUser);
};

export const deleteUser = async (
  req: Request<{ id: string }>,
  res: Response<{ message: string }>
) => {
  const id: string = req.params.id;
  const deletedUser: IUser | null = await service.deleteUser(id);

  if (!deletedUser) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({ message: "User deleted successfully" });
};