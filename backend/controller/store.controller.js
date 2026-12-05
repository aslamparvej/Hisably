import Store from "../models/Store.js";
import User from "../models/User.js";
import { isValidObjectId } from "../utils/validateObjectId.js";

export const createStore = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, phone, email, address, businessType, gst, logo } = req.body;
    console.log(req.body);

    // Check store already exists or not
    const existingStore = await Store.findOne({ phone });
    if (existingStore) {
      return res.status(409).json({
        success: false,
        message: "You have already created a store.",
        data: existingStore,
      });
    }

    // Validate required fields
    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        message: "Store name and phone are required.",
      });
    }

    // Create new store
    const store = await Store.create({
      ownerId: userId,
      name: name.trim(),
      email,
      phone,
      address,
      businessType,
      gst,
      logo,
    });

    await User.findByIdAndUpdate(
      userId,
      { $set: { storeId: store._id } },
      { new: true },
    );

    res.status(201).json({
      success: true,
      message: "Store created successfully.",
      data: store,
    });
  } catch (error) {
    console.error("Create store controller.", error);
    res.status(501).json({ success: false, message: "Internal server error" });
  }
};

export const getStore = async (req, res) => {
  try {
    const { storeId } = req.params;

    if (!isValidObjectId(storeId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid store ID",
      });
    }

    const store = await Store.findOne({ _id: storeId }).populate("ownerId", "name email phone");
    if(!store) {
      return res.status(404).json({
        success: false,
        message: "Store not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Store fetched successfully.",
      data: store,
    });

  } catch (error) {
    console.error("Get store controller.", error.message);
    res.status(501).json({
      success: false,
      message: "Internal server error",
    });
  }
};
