import ordersModel from "../../models/order";

export const getAllOrders = async (req: any, res: any) => {
  try {
    const orders = await ordersModel
      .find()
      .populate({ path: "user", select: "-password -token" })
      .populate("items.product")
      .populate("items.category");

    const ordersCount = await ordersModel.find().countDocuments();

    return res.json({
      success: true,
      message: "all orders",
      status: 200,
      data: orders,
      ordersCount,
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Error", err: error.message });
  }
};

export const getOrderById = async (req: any, res: any) => {
  try {
    const { id } = req.params;

    const order = await ordersModel
      .findOne({ _id: id })
      .populate({ path: "user", select: "-password -token" })
      .populate("items.product")
      .populate("items.category");
    if (!order)
      return res.status(404).json({ data: null, status: "not found" });

    return res.json({
      success: true,
      message: "order fetched successfully",
      data: order,
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Error", err: error.message });
  }
};

export const getCurrentDate = async () => {
  var today = new Date();
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  let day = String(today.getDate()).padStart(2, "0");
  let month = months[today.getMonth()];
  let year = today.getFullYear();
  return month + " " + day + ", " + year;
};

export const changeStatusOfOrder = async (req: any, res: any) => {
  try {
    const { status, orderId } = req.query;

    const order = await ordersModel.findOne({ _id: orderId });
    if (!order) {
      return res.status(404).json({ msg: "Order not found", err: "" });
    }
    if (!orderId || !status) {
      return res.json({
        success: false,
        message: "status or order Id is missing",
      });
    }
    if (!["delivered", "pending", "shipping", "canceled"].includes(status)) {
      return res.json({
        success: false,
        message: "wrong status",
      });
    }

    var today = await getCurrentDate();

    var statusUpdate;
    if (status == "shipping") {
      statusUpdate = await ordersModel.findOneAndUpdate(
        { _id: orderId },
        { status: status, shippedOn: today },
        { new: true }
      );
    } else if (status == "delivered") {
      statusUpdate = await ordersModel.findOneAndUpdate(
        { _id: orderId },
        { status: status, deliveredOn: today },
        { new: true }
      );
    } else if (status == "canceled") {
      if (order.status == "canceled") {
        return res.json({
          success: false,
          message: "Order is already canceled",
        });
      }
      statusUpdate = await ordersModel.findOneAndUpdate(
        { _id: orderId },
        { status: status },
        { new: true }
      );
    }
    else {
      statusUpdate = await ordersModel.findOneAndUpdate(
        { _id: orderId },
        { status: status },
        { new: true }
      );
    }

    return res.json({
      success: true,
      message: "status updated successfully",
      status: 200,
      data: statusUpdate,
    });
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};
