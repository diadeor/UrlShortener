import User from "../models/users.model.js";
import jwt from "jsonwebtoken";
import { JWT_SECRET, JWT_EXPIRES_IN } from "../config/env.js";
import bcrypt from "bcryptjs";
import throwError from "../config/err.js";

export const signUp = async (req, res, next) => {
  try {
    const { username, name, email, password } = req.body;

    if (!username || !name || !email || !password) throwError("All fields are required", 400);

    const emailExists = await User.findOne({ email });
    const userNameExists = await User.findOne({ username });

    if (emailExists) throwError("User already exists", 400);
    if (userNameExists) throwError("Username already exists", 400);

    const salt = await bcrypt.genSalt(12);
    const hashed = await bcrypt.hash(password, salt);

    const user = await User.create({
      username,
      name,
      email,
      password: hashed,
    });

    const { _id: id, role } = user;

    const token = jwt.sign({ id, role }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 1000 * 60 * 60 * 24,
    });

    return res.status(201).json({
      success: true,
      message: "New user created",
      data: {
        token,
        user: {
          id,
          username,
          name,
          email,
          role,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const signIn = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    console.log(req.body);

    if (!password || (!email && !username)) throwError("All fields are required", 400);

    const user = email ? await User.findOne({ email }) : await User.findOne({ username });

    if (!user) throwError("User with that email/username does not exist", 404);

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) throwError("Invalid password");

    const { name, role, _id: id } = user;

    const token = jwt.sign({ id, role }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

    res.cookie("token", token, {
      maxAge: 1000 * 60 * 60 * 24,
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });

    return res.status(200).json({
      success: true,
      message: "User logged in successfully !!",
      data: {
        token,
        user: {
          id,
          username,
          name,
          email,
          role,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const signOut = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) throwError("User not logged in !!", 400);

    const valid = jwt.verify(token, JWT_SECRET);
    if (!valid) throwError("Invalid token");

    res.cookie("token", token, {
      maxAge: 10,
      secure: true,
      sameSite: "none",
      httpOnly: true,
    });

    return res.status(200).json({
      success: true,
      message: "User logged out successfully.",
    });
  } catch (error) {
    next(error);
  }
};
