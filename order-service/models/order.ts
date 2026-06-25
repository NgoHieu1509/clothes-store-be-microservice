import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    orderId: String,
    user: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "product" },
        category: { type: mongoose.Schema.Types.ObjectId, ref: "categories" },
        quantity: Number,
        price: Number,
      },
    ],
    note: String,
    amount: Number,
    discount: Number,
    shippingAddress: String,
    status: { type: String, enum: ["pending", "shipping", "delivered", "canceled"] },
    country: { type: String },
    city: { type: String },
    payment_type: { type: String, enum: ["cod", "online"] },
    shippedOn: { type: String },
    deliveredOn: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("order", orderSchema);
