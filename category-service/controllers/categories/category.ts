import categoryModel from "../../models/category";
import mongoose from "mongoose";

export const addCategory = async (req: any, res: any): Promise<any> => {
  try {
    const { title, description, image } = req.body;

    if (!title)
      return res.status(400).json({ msg: "Fields are empty", err: "" });

    let category = new categoryModel({
      ...req.body,
      numberProduct: 0,
    });
    category.save();

    return res.json({
      success: true,
      message: "category inserted successfully",
      data: category,
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};

export const getCategories = async (req: any, res: any): Promise<any> => {
  try {
    const categories = await categoryModel.find().lean();
    const categoriesCount = await categoryModel.find().countDocuments();

    return res.json({
      success: true,
      status: 400,
      message: "list of all categories",
      data: categories,
      count: categoriesCount,
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};

export const updateCategory = async (req: any, res: any): Promise<any> => {
  try {
    const { title, description, image, id } = req.body;

    const category = await categoryModel.findOne({ _id: id });

    if (category) {
      const updatedCategory = await categoryModel.findOneAndUpdate(
        { _id: id },
        req.body,
        { new: true }
      );

      return res.json({
        success: true,
        status: 200,
        message: "category updated successfully",
        data: updatedCategory,
      });
    } else {
      return res.json({
        success: false,
        status: 400,
        message: "category does not exist",
      });
    }
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};

export const deleteCategory = async (req: any, res: any): Promise<any> => {
  try {
    const { id } = req.query;

    const category = await categoryModel.findOneAndDelete({ _id: id });
    if (!category) {
      return res.json({
        success: false,
        message: "category does not exist",
      });
    }
    return res.json({
      success: true,
      message: "category deleted successfully",
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};

export const getCategoryById = async (req: any, res: any): Promise<any> => {
  try {
    const { id } = req.params;
    const category = await categoryModel.findOne({
      _id: new mongoose.Types.ObjectId(id),
    });
    if (!category) {
      return res.json({
        success: false,
        message: "category does not exist",
      });
    }
    return res.json({
      success: true,
      message: "category found successfully",
      data: category,
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};
