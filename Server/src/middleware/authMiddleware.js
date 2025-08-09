import jwt from "jsonwebtoken";
import user from "../model/userModel.js";

export const Protect = async (req, res, next) => {
  try {
    const token = req.cookies.secret;
    if (!token) {
      const error = new Error("You are not authorized, please login first.");
      error.statusCode = 401;
      return next(error);
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const currentUser = await user.findById(decoded.user_ID);

    if (!currentUser) {
      const error = new Error("User not found.");
      error.statusCode = 404;
      return next(error);
    }

    req.user = currentUser;
    next();
  } catch (error) {
    next(error);
  }
};
