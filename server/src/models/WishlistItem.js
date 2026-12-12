import mongoose from "mongoose";

const wishlistItemSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, trim: true, maxlength: 1000, default: "" },
    category: { type: String, trim: true, maxlength: 40, default: "Other" },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },
    price: { type: Number, min: 0, default: null },
    currency: {
      type: String,
      enum: ["USD", "INR", "EUR", "GBP"],
      default: "INR",
    },
    imageUrl: { type: String, trim: true, default: "" },
    productUrl: { type: String, trim: true, default: "" },
    purchased: { type: Boolean, default: false },
  },
  { timestamps: true },
);

wishlistItemSchema.index({ user: 1, createdAt: -1 });
export default mongoose.model("WishlistItem", wishlistItemSchema);
