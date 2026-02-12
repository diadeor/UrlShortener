import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";
import throwError from "../config/err.js";

const authUser = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) throwError("Unauthorized: User not logged in !!", 401);

    const valid = jwt.verify(token, JWT_SECRET);
    if (!valid) throwError("Unauthorized: Invalid token !!", 401);

    req.user = valid;
    next();
  } catch (error) {
    next(error);
  }
};

export const authAdmin = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) throwError("Unauthorized: User not logged in !!", 401);

    const valid = jwt.verify(token, JWT_SECRET);
    if (!valid) throwError("Unauthorized: Invalid token", 401);

    const { role } = valid;
    if (role !== "admin" && role !== "superadmin") {
      throwError("Unauthorized: User is not admin !!", 401);
    }

    req.user = valid;
    next();
  } catch (error) {
    next(error);
  }
};

export default authUser;
