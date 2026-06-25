require("dotenv").config();
import express, { Express, NextFunction, Request, Response } from "express";
import bodyParser from "body-parser";
import cors from "cors";
import {
  getCategoryById,
  addCategory,
  getCategories,
  updateCategory,
  deleteCategory,
} from "./controllers/categories/category";
import { isAdmin } from "./controllers/middlewares/auth";
import mongoose from "./config/database";
mongoose();

const app: Express = express();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());

// CATEGORIES
app.get("/category/:id", getCategoryById);
app.post("/category", [isAdmin], addCategory);
app.get("/category", getCategories);
app.post("/category/update", [isAdmin], updateCategory);
app.delete("/category/delete", [isAdmin], deleteCategory);

app.get("*", (_: Request, res: Response): any => {
  return res.status(404).json({ data: null, status: "not found" });
});

const PORT = process.env.PORT || 5005;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
