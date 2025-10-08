import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";
import userModel from "../models/userModel.js";

const authorization = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ message: "authorization" });
    }

    const decode = jwt.verify(token, JWT_SECRET);

    const user = await userModel.findById(decode.userId);

    if (!user) {
      return res.status(401).json({ message: "authorization" });
    }
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: "Unauthorization", error: error.message });
  }
};

export default authorization;
