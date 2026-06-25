import "../../models/category";
import ordersModel from "../../models/order";

export const orders = async (req: any, res: any) => {
  try {
    const user = req.user;
    const orders = await ordersModel
      .find({ user: user._id })
      .populate({ path: "user", select: "-password -token" })
      .populate("items.product")
      .populate("items.category");

    return res.json({
      success: true,
      message: "orders",
      data: orders,
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};

export const cancelOrder = async (req: any, res: any) => {
  try {
    const { orderId } = req.query;

    const order = await ordersModel.findOne({ _id: orderId });
    if (!order) {
      return res.status(404).json({ msg: "Order not found", err: "" });
    }
    if (order.status !== "pending") {
      return res.status(400).json({ msg: "Order cannot be canceled", err: "" });
    }

    order.status = "canceled";
    await order.save();

    return res.json({
      success: true,
      message: "Order canceled successfully",
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};