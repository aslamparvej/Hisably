import express from "express";
import { verifyToken } from "../middleware/auth.middleware.js";
import { createStore, getStore } from "../controller/store.controller.js";


const router = express.Router();

router.post("/", verifyToken, createStore);
router.get("/:storeId", verifyToken, getStore);

export default router;