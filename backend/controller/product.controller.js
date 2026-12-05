import Product from "../models/Product.js";
import { getExternalProduct } from "../services/barcodeService.js";

// Lookup barcode to add product
export const lookupBarcode = async (req, res) => {
  try {
    const { barcode } = req.params;

    if (!barcode || !/^\d{8,14}$/.test(barcode)) {
      return res.status(400).json({
        success: false,
        message: "Invalid barcode",
      });
    }

    // 1. Check existing shop inventory
    const existingProduct = await Product.findOne({
      barcode,
      // shopId: req.user.shopId,
    });

    if (existingProduct) {
      return res.status(200).json({
        success: true,
        source: "inventory",
        message: "Product already exists in your inventory",
        data: existingProduct,
      });
    }

    console.log("Product not found in inventory. Checking external database...");
    // 2. Check external database
    const externalProduct = await getExternalProduct(barcode);
    if (externalProduct) {
      return res.status(200).json({
        success: true,
        source: "external",
        message: "Product found",
        data: externalProduct,
      });
    }
    console.log("Product not found in external database. Prompting for manual entry...");

    // 3. Manual entry fallback
    return res.status(200).json({
      success: true,
      source: "manual",
      message: "Product not found. Enter details manually.",
      data: {
        name: "",
        barcode,
        brand: "",
        category: "",
        description: "",
        image: "",
        purchasePrice: 0,
        sellingPrice: 0,
        mrp: 0,
        stock: 0,
      },
    });
  } catch (error) {
    console.error("Barcode look up controller:", error);
    res.status(503).json({
      success: false,
      message: "Product lookup temporarily unavailable",
    });
  }
};
