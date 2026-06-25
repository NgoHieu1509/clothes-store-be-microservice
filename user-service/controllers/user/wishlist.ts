import "../../models/product";
import userModel from "../../models/user";
import { ObjectId } from "mongodb";

export const addToWishlist = async (req: any, res: any) => {
  try {
    console.log(req.user);
    const data = req.body;
    let user = req.user;

    const addToWishlist = await userModel
      .findOneAndUpdate(
        { _id: user?._id },
        { $push: { wishlist: data } },
        { new: true }
      )
      .populate("wishlist.product");

    return res.json({
      success: true,
      message: "product pushed in wishlist successfully",
      data: addToWishlist,
    });
  } catch (error: any) {
    console.log(error.message);
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};

export const removeFromWishlist = async (req: any, res: any) => {
  try {
    const id = req.query;
    let user = req.user;

    const removeFromWishlist = await userModel
      .findOneAndUpdate(
        { _id: user?._id },
        { $pull: { wishlist: { product: new ObjectId(id) } } },
        { new: true }
      )
      .populate("wishlist.product");

    return res.json({
      success: true,
      message: "product removed from wishlist successfully",
      data: removeFromWishlist,
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};

export const wishlist = async (req: any, res: any) => {
  try {
    const user = req.user;

    const wishlist = await userModel
      .findOne({ _id: user._id })
      .populate("wishlist.product")
      .select("-password -userType");

    return res.json({
      success: true,
      message: "Wishlist",
      data: wishlist,
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};
