import mongoose from "mongoose";
import jwt from "jsonwebtoken";

const TOKEN_KEY = process.env.TOKEN_KEY || "";

const userSchema = new mongoose.Schema(
  {
    name: String,
    userType: {
      type: String,
      enum: ["USER", "ADMIN", "EMPLOYEE"],
      default: "USER",
    },

    email: { type: String, unique: true, sparse: true },
    password: { type: String, required: false },

    token: String,
    phoneNumber: { type: String, required: false },
    wishlist: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "product" },
        quantity: Number,
      },
    ],

    googleId: { type: String, required: false, unique: true },
    avatarUrl: String,
    provider: { type: String, enum: ["local", "google"], default: "local" },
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
