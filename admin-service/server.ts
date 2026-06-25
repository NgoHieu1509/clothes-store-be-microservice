require("dotenv").config();
import express, { Express, NextFunction, Request, Response } from "express";
import bodyParser from "body-parser";
import cors from "cors";

import { isAdmin, isEmployeeOrAdmin } from "./controllers/middlewares/auth";
import { dashboardData, getAllUsers } from "./controllers/admin/dashboard";
import {
  getAllOrders,
  changeStatusOfOrder,
  getOrderById,
} from "./controllers/admin/orders";

import mongoose from "./config/database";
mongoose()

const app: Express = express();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());

app.get("/admin/dashboard", [isAdmin], dashboardData);
app.get("/admin/order/:id", [isAdmin], getOrderById);
app.get("/admin/orders", [isEmployeeOrAdmin], getAllOrders);
app.get("/admin/order-status", [isAdmin], changeStatusOfOrder);
app.get("/admin/users", [isAdmin], getAllUsers);

app.get('*', (_: Request, res: Response): any => {
  return res.status(404).json({ data: null, status: "not found" });
});

const PORT = process.env.PORT || 5007;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
