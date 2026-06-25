import jwt from "jsonwebtoken";

const TOKEN_KEY = process.env.TOKEN_KEY || "";
const USER_SERVICE = process.env.USER_SERVICE_URL!; 

export const isAdmin = async (req: any, res: any, next: any) => {
  let token = req.headers["x-auth-token"] || req.body.token || req.query.token;

  if (token) {
    try {
      const decoded = jwt.verify(token, TOKEN_KEY) as any;

      req.user = decoded;

      const user = {};

      if (!user) {
        return res.status(403).json({
          msg: "Insufficient User Permissions",
        });
      }

      return next();
    } catch (error: any) {
      return res.status(401).json({
        msg: "Invalid User Auth Token",
        err: error.message,
      });
    }
  } else {
    return res.status(400).json({
      msg: "No Auth Token Found",
      err: "No Auth Token Found",
    });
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

        const user = {};

        if (!user) {
          return res.status(400).json({
            msg: "Authentication failed",
          });
        }
        return next();
      } catch (error: any) {
        return res.status(401).json({
          msg: "Invalid User Auth Token",
          err: error.message,
        });
      }
    } else {
      return res.status(400).json({
        msg: "No Auth Token Found",
        err: "No Auth Token Found",
      });
    }
  } catch (error) {}
};
