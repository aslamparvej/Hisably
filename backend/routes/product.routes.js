import express from "express";
import { lookupBarcode } from "../controller/product.controller.js";

const router = express.Router();

router.get("/:barcode", lookupBarcode);

export default router;
