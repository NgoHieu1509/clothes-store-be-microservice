import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const serviceNames = [
  "auth",
  "user",
  "product",
  "category",
  "order",
  "admin",
  "chat",
  "upload",
];

for (const name of serviceNames) {
  const envVar = name.toUpperCase() + "_SERVICE_URL";
  const target = process.env[envVar];

  console.log(target);
  if (!target) {
    throw new Error(`Environment variable ${envVar} is not set`);
  }
  app.use(
    `/${name}`,
    createProxyMiddleware({
      target: `${target}/${name}`,
      changeOrigin: true,
      // pathRewrite: { ['^/' + name]: '' }
    })
  );
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`API Gateway listening on port ${PORT}`);
});
