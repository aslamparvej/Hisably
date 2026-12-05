import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    storeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Store",
    },

    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    platform: {
      type: String,
      enum: ["google_play"],
      default: "google_play",
    },

    productId: {
      type: String,
      required: true,
    },

    basePlanId: {
      type: String,
    },

    purchaseToken: {
      type: String,
      required: true,
      unique: true,
      select: false,
    },

    orderId: String,

    status: {
      type: String,
      enum: [
        "pending",
        "active",
        "in_grace_period",
        "on_hold",
        "paused",
        "cancelled",
        "expired",
      ],
      default: "pending",
    },

    startDate: Date,
    expiryDate: Date,

    autoRenewEnabled: {
      type: Boolean,
      default: false,
    },

    lastVerifiedAt: Date,
  },
  { timestamps: true },
);

export default mongoose.model("Subscription", subscriptionSchema);