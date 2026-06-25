import orderModel from "../../models/order";
import productModel from "../../models/product";

export const checkout = async (req: any, res: any) => {
  try {
    var body = req.body;
    const user = req.user;

    body.user = user?._id;
    body.orderId = Math.floor(Math.random() * 1000000000).toString();

    if (body?.items.length) {
      let checkout = new orderModel(body);
      checkout.save();

      let items = body?.items;

      items.forEach(async (item: any) => {
        await productModel.findOneAndUpdate({ _id: item.product }, [
          {
            $set: {
              quantity: {
                $subtract: ["$quantity", item.quantity],
              },
            },
          },
        ]);
      });

      return res.json({
        success: true,
        message: "successful checkout",
        data: checkout,
      });
    } else {
      return res.json({
        success: false,
        message: "pass correct parameters",
      });
    }
  } catch (error: any) {
    return res.status(400).json({ msg: "Bad Request", err: error.message });
  }
};
