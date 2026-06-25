require("dotenv").config();
import express, { Express, Request, Response } from "express";
import bodyParser from "body-parser";
import cors from "cors";

import {
  addReview,
  addProduct,
  updateProduct,
  deleteProduct,
  getAllProducts,
  getProduct,
} from "./controllers/products/products";
import { addBanner, getAllBanners, updateBanner, deleteBanner } from "./controllers/products/banners";
import { addVoucher, getAllVouchers, updateVoucher, deleteVoucher } from "./controllers/products/voucher";
import { checkAuth, isAdmin } from "./controllers/middlewares/auth";
import mongoose from "./config/database";
mongoose();

const app: Express = express();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());


// BANNERS
app.get("/product/banner", getAllBanners);
app.post("/product/banner", [isAdmin], addBanner);
app.post("/product/banner/update", [isAdmin], updateBanner);
app.post("/product/banner/delete", [isAdmin], deleteBanner);

//VOUCHERS
app.get("/product/voucher", getAllVouchers);
app.post("/product/voucher", [isAdmin], addVoucher);
app.post("/product/voucher/update", [isAdmin], updateVoucher);
app.post("/product/voucher/delete", [isAdmin], deleteVoucher);

// PRODUCTS
app.post("/product/review/:id", [checkAuth], addReview);
app.post("/product", [isAdmin], addProduct);
app.get("/product", getAllProducts);
app.get("/product/:id", getProduct);
app.post("/product/update", [isAdmin], updateProduct);
app.get("/product/delete", [isAdmin], deleteProduct);


app.get("*", (req: Request, res: Response): any => {
  console.log(req.path)
  return res.status(404).json({ data: null, status: "not found" });
});

const PORT = process.env.PORT || 5004;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
