require("dotenv").config();
import express, { Express, Request, Response } from "express";
import bodyParser from "body-parser";
import cors from "cors";

import {
  forgetPassword,
  register,
  login,
  google,
} from "./controllers/auth/auth";

import mongoose from "./config/database";
mongoose();

const app: Express = express();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());

// AUTH
app.post("/auth/forget-password", forgetPassword);
app.post("/auth/register", register);
app.post("/auth/login", login);
app.post("/auth/google", google);

app.get("*", (_: Request, res: Response): any => {
  return res.status(404).json({ data: null, status: "not found" });
});

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
