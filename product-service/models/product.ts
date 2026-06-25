import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: String,
    sku: { type: String },
    price: Number,
    image: { type: String },
    images: [{ type: String }],
    description: String,
    category: { type: mongoose.Schema.Types.ObjectId, ref: "categories" },
    quantity: Number,
    discount: Number,
    reviews: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "user",
          required: true,
        },
        content: { type: String, required: true },
        rate: {
          type: Number,
          min: 0,
          max: 5,
          required: true,
        },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("product", productSchema);
