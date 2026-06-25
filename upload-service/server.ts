require("dotenv").config();
import path from "path";
import express, { Express, NextFunction, Request, Response } from "express";
import bodyParser from "body-parser";
import cors from "cors";
import multer from "multer";

// MULTER
const storage = multer.diskStorage({
  destination: function (_, file, cb) {
    cb(null, "public/upload/");
  },
  filename: function (_, file, cb) {
    let uploadFile = file.originalname.split(".");
    let name = `${uploadFile[0]}-${Date.now()}.${uploadFile[uploadFile.length - 1]
      }`;
    cb(null, name);
  },
});

const app: Express = express();
const upload = multer({ storage: storage });

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// HELPER
app.post(
  "/upload/photos",
  upload.single("image"),
  (req: Request, res: Response): any => {
    try {
      let file = req.file as Express.Multer.File;

      if (
        file.mimetype == "image/png" ||
        file.mimetype == "image/jpg" ||
        file.mimetype == "image/jpeg"
      ) {
        return res.json({ image: file.filename });
      }
    } catch (error) {
      return res.status(500).json({
        err: "Opps",
        msg: (error instanceof Error) ? error.message : `Unknown error ${error}`,
      });
    }
  }
);

app.get('*', (_: Request, res: Response): any => {
  return res.status(404).json({ data: null, status: "not found" });
});

const PORT = process.env.PORT || 5008;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
