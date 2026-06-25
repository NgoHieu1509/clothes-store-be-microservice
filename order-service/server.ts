require("dotenv").config();
import express, { Express, Request, Response } from "express";
import bodyParser from "body-parser";
import cors from "cors";

import { checkout } from "./controllers/user/cart";
import { checkAuth } from "./controllers/middlewares/auth";
import { cancelOrder, orders } from "./controllers/user/orders";
import mongoose from "./config/database";
mongoose();

const app: Express = express();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());

// CHECKOUT
app.post("/order/checkout", [checkAuth], checkout);

// ORDERS
app.get("/order", [checkAuth], orders);
app.post("/order/:id", [checkAuth], cancelOrder);

app.get("*", (_: Request, res: Response): any => {
  return res.status(404).json({ data: null, status: "not found" });
});

const PORT = process.env.PORT || 5006;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
