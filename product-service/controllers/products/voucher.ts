
import voucherModel from "../../models/voucher";
export const getAllVouchers = async (req: any, res: any): Promise<any> => {
    try {

        const vouchers = await voucherModel.find();

        return res.status(200).json({
            success: true,
            status: 200,
            message: "list of vouchers",
            data: vouchers,
        });
    } catch (error: any) {
        return res.status(400).json({
            success: false,
            status: 400,
            message: error.message,
        });
    }
};

export const addVoucher = async (req: any, res: any): Promise<any> => {
    try {
        const { code, discountValue } = req.body;

        const voucher = new voucherModel({ code, discountValue });
        await voucher.save();

        return res.status(200).json({
            success: true,
            status: 200,
            message: "voucher added successfully",
            data: voucher,
        });
    } catch (error: any) {
        return res.status(400).json({
            success: false,
            status: 400,
            message: error.message,
        });
    }
};

export const updateVoucher = async (req: any, res: any): Promise<any> => {
    try {
        const { id } = req.query;
        const { code, discountValue } = req.body;

        const voucher = await voucherModel.findOneAndUpdate({ _id: id }, { code, discountValue }, { new: true });

        return res.status(200).json({
            success: true,
            status: 200,
            message: "voucher updated successfully",
            data: voucher,
        });
    } catch (error: any) {
        return res.status(400).json({
            success: false,
            status: 400,
            message: error.message,
        });
    }
};

export const deleteVoucher = async (req: any, res: any): Promise<any> => {
    try {
        const { id } = req.query;

        const voucher = await voucherModel.findOneAndDelete({ _id: id });

        return res.status(200).json({
            success: true,
            status: 200,
            message: "voucher deleted successfully",
            data: voucher,
        });
    } catch (error: any) {
        return res.status(400).json({
            success: false,
            status: 400,
            message: error.message,
        });
    }
};
