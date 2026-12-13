import express from "express";
import { verifyToken } from "../middleware/auth.middleware.js";
import {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory
} from "../controller/category.controller.js";

const router = express.Router();

router.post("/", verifyToken, createCategory);
router.get("/", verifyToken, getCategories);
router.put("/:categoryId", verifyToken, updateCategory);
router.delete("/:categoryId", verifyToken, deleteCategory);

export default router;
