import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: String,
    sku: { type: String },
    price: Number,
    images: [{ type: String }],
    description: String,
    category: { type: mongoose.Schema.Types.ObjectId, ref: "categories" },
    quantity: Number,
  },
  { timestamps: true }
);

export default mongoose.model("product", productSchema);
