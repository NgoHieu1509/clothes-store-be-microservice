import jwt from "jsonwebtoken";
import userModel from "../../models/user";

const TOKEN_KEY = process.env.TOKEN_KEY || "";

export const isAdmin = async (req: any, res: any, next: any) => {
  const { email } = req.body;
  let token = req.headers["x-auth-token"] || req.body.token || req.query.token;

  if (token) {
    try {
      const decoded = jwt.verify(token, TOKEN_KEY) as any;

      req.user = decoded;

      const user = await userModel
        .findOne({ _id: decoded?._id, userType: "ADMIN" })
        .select("-password");

      if (!user) {
        return res
          .status(401)
          .json({ msg: "Insufficient User Permissions", err: "" });
      }

      return next();
    } catch (error: any) {
      return res
        .status(401)
        .json({ msg: "Invalid User Auth Token", err: error.message });
    }
  } else {
    return res
      .status(400)
      .json({ msg: "No Auth Token Found", err: "No Auth Token Found" });
  }
};

export const isEmployeeOrAdmin = async (req: any, res: any, next: any) => {
  const { email } = req.body;
  let token = req.headers["x-auth-token"] || req.body.token || req.query.token;

  if (token) {
    try {
      const decoded = jwt.verify(token, TOKEN_KEY) as any;

      req.user = decoded;

      const user = await userModel
        .findOne({ _id: decoded?._id, userType: { $in: ["ADMIN", "EMPLOYEE"] } })
        .select("-password");

      if (!user) {
        return res
          .status(401)
          .json({ msg: "Insufficient User Permissions", err: "" });
      }

      return next();
    } catch (error: any) {
      return res
        .status(401)
        .json({ msg: "Invalid User Auth Token", err: error.message });
    }
  } else {
    return res
      .status(400)
      .json({ msg: "No Auth Token Found", err: "No Auth Token Found" });
  }
};

export const checkAuth = async (req: any, res: any, next: any) => {
  try {
    let token =
      req.headers["x-auth-token"] || req.body.token || req.query.token;

    if (token) {
      try {
        const decoded = jwt.verify(token, TOKEN_KEY) as any;
        req.user = decoded;

        const user = await userModel
          .findOne({ _id: decoded?._id })
          .select("-password");

        if (!user) {
          return res
            .status(401)
            .json({ msg: "Authentication failed", err: "" });
        }
        return next();
      } catch (error: any) {
        return res
          .status(401)
          .json({ msg: "Invalid User Auth Token", err: error.message });
      }
    } else {
      return res
        .status(400)
        .json({ msg: "No Auth Token Found", err: "No Auth Token Found" });
    }
  } catch (error) { }
};
