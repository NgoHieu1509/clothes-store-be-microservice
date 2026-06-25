require("dotenv").config();
import express, { Express, NextFunction, Request, Response } from "express";
import bodyParser from "body-parser";
import cors from "cors";

import {
  updateUser,
  deleteUser,
  userById,
  resetPassword,
  getUsers,
} from "./controllers/auth/auth";
import { checkAuth } from "./controllers/middlewares/auth";
import {
  addToWishlist,
  wishlist,
  removeFromWishlist,
} from "./controllers/user/wishlist";
import mongoose from "./config/database";
mongoose();

const app: Express = express();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());

// WISHLIST
app.post("/user/add-to-wishlist", [checkAuth], addToWishlist);
app.get("/user/wishlist", [checkAuth], wishlist);
app.get("/user/remove-from-wishlist", [checkAuth], removeFromWishlist);

// User Routes
app.post("/user/update", updateUser);
app.get("/user/:id", userById);
app.get("/user/delete", deleteUser);
app.post("/user/reset-password", resetPassword);
app.get("/user", getUsers);

app.get("*", (_: Request, res: Response): any => {
  return res.status(404).json({ data: null, status: "not found" });
});

const PORT = process.env.PORT || 5003;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
