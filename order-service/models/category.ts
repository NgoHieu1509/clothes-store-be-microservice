import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    title: String,
    image: { type: String, default: null },
    icon: { type: String, default: null },
    description: { type: String, default: null },
    numberProduct: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("categories", categorySchema);
