
import bannerModel from "../../models/banner";
export const getAllBanners = async (req: any, res: any): Promise<any> => {
    try {

        const banners = await bannerModel.find();

        return res.status(200).json({
            success: true,
            status: 200,
            message: "list of banners",
            data: banners,
        });
    } catch (error: any) {
        return res.status(400).json({
            success: false,
            status: 400,
            message: error.message,
        });
    }
};

export const addBanner = async (req: any, res: any): Promise<any> => {
    try {
        const { image } = req.body;

        const banner = new bannerModel({ image });
        await banner.save();

        return res.status(200).json({
            success: true,
            status: 200,
            message: "banner added successfully",
            data: banner,
        });
    } catch (error: any) {
        return res.status(400).json({
            success: false,
            status: 400,
            message: error.message,
        });
    }
};

export const updateBanner = async (req: any, res: any): Promise<any> => {
    try {
        const { id } = req.query;
        const { image } = req.body;

        const banner = await bannerModel.findOneAndUpdate({ _id: id }, { image }, { new: true });

        return res.status(200).json({
            success: true,
            status: 200,
            message: "banner updated successfully",
            data: banner,
        });
    } catch (error: any) {
        return res.status(400).json({
            success: false,
            status: 400,
            message: error.message,
        });
    }
};

export const deleteBanner = async (req: any, res: any): Promise<any> => {
    try {
        const { id } = req.query;

        const banner = await bannerModel.findOneAndDelete({ _id: id });

        return res.status(200).json({
            success: true,
            status: 200,
            message: "banner deleted successfully",
            data: banner,
        });
    } catch (error: any) {
        return res.status(400).json({
            success: false,
            status: 400,
            message: error.message,
        });
    }
};
