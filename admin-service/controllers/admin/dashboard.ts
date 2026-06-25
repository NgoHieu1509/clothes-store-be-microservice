import orderModel from "../../models/order";
import userModel from "../../models/user";
import productModel from "../../models/product";
import categoryModel from "../../models/category";

export const dashboardData = async (req: any, res: any) => {
  try {
    const yearFilter = req.query.year
      ? parseInt(req.query.year, 10)
      : new Date().getFullYear();

    const ordersCount = await orderModel.find().countDocuments();
    const usersCount = await userModel.find().countDocuments();
    const productsCount = await productModel.find().countDocuments();
    const categoriesCount = await categoryModel.find().countDocuments();

    const match: any = { status: "delivered" };
    match.$expr = { $eq: [{ $year: "$createdAt" }, yearFilter] };

    const rawStats = await orderModel.aggregate([
      { $match: match },
      { $unwind: "$items" },
      {
        $lookup: {
          from: "products",
          localField: "items.product",
          foreignField: "_id",
          as: "itemProduct",
        },
      },
      { $unwind: "$itemProduct" },
      {
        $group: {
          _id: { month: { $month: "$createdAt" } },
          totalRevenue: {
            $sum: { $multiply: ["$itemProduct.price", "$items.quantity"] },
          },
        },
      },
      {
        $project: {
          _id: 0,
          month: "$_id.month",
          totalRevenue: 1,
        },
      },
    ]);

    const revenueStats = Array.from({ length: 12 }, (_, i) => {
      const m = i + 1;
      const found = rawStats.find((r) => r.month === m);
      return {
        year: yearFilter,
        month: m,
        totalRevenue: found ? found.totalRevenue : 0,
      };
    });

    return res.json({
      success: true,
      message: "dashboard data",
      data: {
        ordersCount,
        usersCount,
        productsCount,
        categoriesCount,
        revenueStats,
      },
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};

export const getAllUsers = async (req: any, res: any) => {
  try {
    const users = await userModel.find().select("-password -token");

    return res.json({
      success: true,
      message: "all users",
      data: users,
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};
