import mongoose from "mongoose";
import jwt from "jsonwebtoken";

const TOKEN_KEY = process.env.TOKEN_KEY || "";

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, required: true, unique: true },
    userType: String,
    password: String,
    token: String,
    phoneNumber: { type: String, required: true, unique: true },
    wishlist: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "product" },
        quantity: Number,
      },
    ],

    vouchers: [
      {
        voucher: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "voucher",
        },
        available: {
          type: Boolean,
          default: true,
        },
        usedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  { timestamps: true }
);

userSchema.methods.generateAuthToken = function () {
  this.token = jwt.sign(
    {
      userID: this._id,
      email: this.email,
    },
    TOKEN_KEY,
    {
      expiresIn: "10h",
    }
  );
};

export default mongoose.model("user", userSchema);
