import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import userModel from "../../models/user";
import { OAuth2Client, TokenPayload } from "google-auth-library";

const GOOGLE_CLIENT_ID =
  process.env.GOOGLE_CLIENT_ID ||
  "897965627495-52usdl3ib06jsuj1ermrpu8aebb54otm.apps.googleusercontent.com";
const client = new OAuth2Client(GOOGLE_CLIENT_ID);

const JWT_SECRET_KEY = process.env.TOKEN_KEY || "";

function generateAuthToken(data: any) {
  const token = jwt.sign(data, JWT_SECRET_KEY, { expiresIn: "365d" });
  return token;
}

export const google = async (req: any, res: any): Promise<any> => {
  try {
    const { token } = req.body;
    if (!token) {
      return res.json({
        success: true,
        status: 400,
        message: "No token provided",
      });
    }

    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    console.log("Google payload:", payload);
    /*
      The payload contains Google Account info:
      payload.email, payload.email_verified, payload.name, 
      payload.picture, payload.given_name, payload.family_name, payload.sub, etc.
    */

    if (!payload)
      return res.json({
        success: true,
        status: 400,
        message: "No token provided",
      });

    const { email, name, picture, sub } = payload as TokenPayload;
    let user = await userModel.findOne({
      $or: [{ googleId: sub }, { email: email }],
    });

    const generateUniquePhoneNumber = () => {
      return `0${Math.floor(Math.random() * 1000000000).toString()}`;
    };

    if (!user) {
      user = new userModel({
        email: email,
        name: name,
        phoneNumber: generateUniquePhoneNumber(),
        googleId: sub,
        avatarUrl: picture,
        provider: "google",
      });
      await user.save();
    }

    const authToken = generateAuthToken({
      _id: user?._id,
      email: email,
    });

    user.token = authToken;
    await user.save();

    const data = {
      ...user.toObject(),
      password: null,
    };

    return res.json({
      success: true,
      status: 200,
      message: "user Logged in",
      data,
    });
  } catch (error: any) {
    return res.json({
      success: false,
      status: 500,
      message: error.message,
    });
  }
};

export const login = async (req: any, res: any): Promise<any> => {
  console.log("login service");
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });

    if (!user)
      return res.json({
        success: true,
        status: 400,
        message: "user does not exist with this email and password",
      });

    if (!bcrypt.compareSync(password, user.password ?? ""))
      return res.json({
        success: false,
        status: 400,
        message: "user credentials are not correct",
      });

    const token = generateAuthToken({
      _id: user?._id,
      email: email,
    });

    user.token = token;
    await user.save();

    const data = {
      ...user.toObject(),
      password: null,
    };

    return res.json({
      success: true,
      status: 200,
      message: "user Logged in",
      data,
    });
  } catch (error: any) {
    return res.json({
      success: false,
      status: 500,
      message: error.message,
    });
  }
};
export const forgetPassword = async (req: any, res: any): Promise<any> => {
  console.log("forgetPassword service");
  try {
    const { email } = req.body;
    const user = await userModel.findOne({ email });

    if (!user)
      return res.json({
        success: true,
        status: 400,
        message: "user does not exist with this email and password",
      });

    return res.json({
      success: true,
      status: 200,
      message: "user reset password successfully",
      data: null,
    });
  } catch (error: any) {
    return res.json({
      success: false,
      status: 500,
      message: error.message,
    });
  }
};

export const register = async (req: any, res: any): Promise<any> => {
  try {
    const { email, password, name, userType } = req.body;

    if (!email || !password) {
      return res.json({
        success: false,
        message: "email or password is empty",
      });
    }
    req.body.password = await bcrypt.hash(password, 10);

    let user = new userModel(req.body);
    await user.save();

    return res.json({
      success: true,
      message: "user registered successfully",
      data: user,
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};

export const updateUser = async (req: any, res: any): Promise<any> => {
  try {
    const userDataToBeUpdated = req.body;
    const { id } = req.query;
    const user = await userModel.findOne({ _id: id });

    if (!user)
      return res.status(404).json({ msg: "user does not exist", err: "" });

    let updatedUser = await userModel.findOneAndUpdate(
      { _id: id },
      userDataToBeUpdated,
      { new: true }
    );

    return res.json({
      success: true,
      message: "user updated successfully",
      data: updatedUser,
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};

export const deleteUser = async (req: any, res: any): Promise<any> => {
  try {
    const { id } = req.query;

    const user = await userModel.findOne({ _id: id });
    if (!user)
      return res.status(404).json({ msg: "user does not exist", err: "" });

    await userModel.findOneAndDelete({ _id: id });

    return res.json({
      success: true,
      message: "user deleted successfully",
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};

export const userById = async (req: any, res: any): Promise<any> => {
  try {
    const { id } = req.query;

    const user = await userModel.findOne({ _id: id });
    if (!user)
      return res.status(404).json({ msg: "user does not exist", err: "" });

    return res.json({
      success: true,
      message: "user deleted successfully",
      data: user,
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};

export const getUsers = async (req: any, res: any): Promise<any> => {
  try {
    const users = await userModel.find();
    return res.json({
      success: true,
      message: "get user successfully",
      data: users,
    });
  } catch (error: any) {
    console.error("Error fetching users:", error);
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};

export const resetPassword = async (req: any, res: any): Promise<any> => {
  try {
    const { password, newPassword } = req.body;
    const { id } = req.query;

    if (!password || !newPassword || !id)
      return res.status(400).json({ msg: "Fields are empty", err: "" });

    let user = await userModel.findOne({ _id: id });

    if (!user)
      return res.status(404).json({ msg: "user does not exist", err: "" });

    if (await bcrypt.compare(password, user?.password || "")) {
      user.password = await bcrypt.hash(newPassword, 10);
      user.save();
      return res.json({
        success: true,
        message: "password updated successfully",
      });
    }

    return res.json({
      success: false,
      message: "wrong password",
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};
