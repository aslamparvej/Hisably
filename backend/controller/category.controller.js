import Category from "../models/Category.js";
import Product from "../models/Product.js";
import { isValidObjectId } from "../utils/validateObjectId.js";

export const createCategory = async (req, res) => {
  try {
    const { name, description, parentCategoryId, color } = req.body;

    // Check existing category
    const existingCategory = await Category.findOne({
      name,
      storeId: req.user.storeId,
    });
    if (existingCategory) {
      return res.status(409).json({
        success: false,
        message: "Category with the same name already exists.",
        data: existingCategory,
      });
    }

    // Create new category
    const category = await Category.create({
      storeId: req.user.storeId,
      slug: name.toLowerCase().replace(/\s+/g, "-"),
      name: name.trim(),
      description,
      parentCategory: parentCategoryId ? parentCategoryId : null,
      color,
    });

    res.status(201).json({
      success: true,
      message: "Category created successfully.",
      data: category,
    });
  } catch (error) {
    console.error("Create category controller.", error);
    res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

export const getCategories = async (req, res) => {
  try {
    const storeId = req.user.storeId;
    const categories = await Category.find({ storeId }).populate(
      "parentCategory",
      "name slug",
    );

    res.status(200).json({
      success: true,
      message: "Categories fetched successfully.",
      data: categories,
    });
  } catch (error) {
    console.error("Get categories controller", error);
    res.status(500).json({
      success: false,
      message: "Internal error",
    });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const payload = req.body;

    // Validate Id
    if (!isValidObjectId(categoryId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }

    const category = await Category.findOneAndUpdate(
      { _id: categoryId, organizationId: req.user.organizationId },
      { $set: payload },
      {
        new: true,
        runValidators: true,
      },
    );

    // Check category exist
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Category updated successfully.",
      data: category,
    });
  } catch (error) {
    console.error("Update categories controller", error);
    res.status(500).json({
      success: false,
      message: "Internal error",
    });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const organizationId = req.user.organizationId;

    // Validate id
    if (!isValidObjectId(categoryId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID",
      });
    }

    // Check if category exists
    const category = await Category.findOne({
      _id: categoryId,
      organizationId,
    });
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    // Check if any product uses this category
    const productExits = await Product.exists({
      category: categoryId,
      organizationId,
    });

    if (productExits) {
      return res.status(409).json({
        success: false,
        message:
          "Cannot delete category. Products are associated with this category.",
      });
    }

    // Delete category
    await Category.deleteOne({
      _id: categoryId,
      organizationId,
    });

    res.status(200).json({
      success: true,
      message: "Category deleted successfully.",
      data: category,
    });
  } catch (error) {
    console.error("Delete category controller.", error);
    res.status(500).json({
      success: false,
      message: "Internal servar error.",
    });
  }
};
