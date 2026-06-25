import "../../models/category";
import productModel from "../../models/product";
import mongoose from "mongoose";

export const addReview = async (req: any, res: any) => {
  try {
    let user = req.user;
    const { content, rate } = req.body;
    const id = req.params.id;

    if (!content || rate == null) {
      return res
        .status(400)
        .json({ msg: "Content và rate không được để trống" });
    }
    if (rate < 1 || rate > 5) {
      return res.status(400).json({ msg: "Rate phải từ 1 đến 5" });
    }

    const addToReview = await productModel
      .findOneAndUpdate(
        { _id: id },
        {
          $push: {
            reviews: {
              user: user._id,
              content,
              rate,
            },
          },
        },
        { new: true }
      )
      .populate("reviews.user", "name email");

    return res.json({
      success: true,
      message: "Add review for product successfully",
      data: addToReview,
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};

export const addProduct = async (req: any, res: any) => {
  try {
    const { title, sku, price } = req.body;

    if (!title || !sku || !price)
      return res.status(400).json({ msg: "Fields are empty", err: "" });

    let product = new productModel(req.body);
    product.save();

    return res.json({
      success: true,
      message: "Product inserted successfully",
      data: product,
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};

export const updateProduct = async (req: any, res: any): Promise<any> => {
  try {
    const { title, sku, price } = req.body;
    const { id } = req.query;

    const product = await productModel.findOne({ _id: id });

    if (product) {
      const updatedProduct = await productModel.findOneAndUpdate(
        { _id: id },
        req.body,
        { new: true }
      );

      return res.json({
        success: true,
        status: 200,
        message: "product updated successfully",
        data: updatedProduct,
      });
    } else {
      return res.json({
        success: false,
        status: 400,
        message: "product does not exist",
      });
    }
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};

export const deleteProduct = async (req: any, res: any): Promise<any> => {
  try {
    const { id } = req.query;

    const product = await productModel.findOneAndDelete({ _id: id });
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "product does not exist",
      });
    }
    return res.json({
      success: true,
      message: "product deleted successfully",
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};

export const getAllProducts = async (req: any, res: any): Promise<any> => {
  try {
    const { search = "", category } = req.query;

    const lowest = req.query.lowestPrice;
    const highest = req.query.highestPrice;

    const query: any = {
      title: { $regex: search, $options: "i" },
    };
    if (category) {
      query.category = new mongoose.Types.ObjectId(category);
    }

    if (lowest !== undefined || highest !== undefined) {
      const priceFilter: any = {};

      if (lowest !== undefined) {
        const min = parseFloat(lowest as string);
        if (!isNaN(min)) priceFilter.$gte = min;
      }

      if (highest !== undefined) {
        const max = parseFloat(highest as string);
        if (!isNaN(max)) priceFilter.$lte = max;
      }

      if (Object.keys(priceFilter).length > 0) {
        query.price = priceFilter;
      }
    }

    const products = await productModel.find(query).populate("category");

    return res.status(200).json({
      success: true,
      status: 200,
      message: "list of products",
      data: products,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      status: 400,
      message: error.message,
    });
  }
};
export const getProduct = async (req: any, res: any): Promise<any> => {
  try {
    var { id } = req.params;
    const product = await productModel
      .findOne({ _id: id })
      .populate("category")
      .populate("reviews.user");

    return res.json({
      success: true,
      status: 200,
      message: "detail of products",
      data: product,
    });
  } catch (error: any) {
    return res.json({
      success: false,
      status: 400,
      message: error.message,
    });
  }
};
