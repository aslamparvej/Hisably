import express from "express";

import { verifyToken } from "../middleware/auth.middleware.js";
import { register, login, getProfile } from "../controller/auth.controller.js";

const router = express.Router();

router.post("/login", login);
router.post("/register", register);
router.get("/profile", verifyToken, getProfile);

export default router;