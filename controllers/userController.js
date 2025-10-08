import userModel from "../models/userModel.js";

export const getAllUser = async (req, res, next) => {
  try {
    const user = await userModel.find();

    res.status(200).json({
      success: true,
      message: "All user",
      data: {
        user,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await userModel.findById(id).select("-password");
    if (!user) {
      const error = new Error("User not found with this id");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
