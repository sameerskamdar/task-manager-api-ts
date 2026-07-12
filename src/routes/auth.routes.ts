import express from "express";

import { authenticate } from "../middlewares/auth.js";
import { authenticateUser, refreshToken } from "../controllers/auth.controller.js";


const router = express.Router();

router.post("/login",
  authenticateUser
);

router.post(
  "/refresh",
  refreshToken
);

export default router;