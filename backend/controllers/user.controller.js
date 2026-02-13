import mongoose from "mongoose";
import throwError from "../config/err.js";
import User from "../models/users.model.js";
import bcrypt from "bcryptjs";

export const getUsers = async (req, res, next) => {
  try {
    const roles = ["admin", "user"];
    const users = await User.find({}, "-__v -password");
    return res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

export const getUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const isValid = mongoose.isValidObjectId(id);

    const user = isValid
      ? await User.findById(id, "-__v -password")
      : await User.findOne({ username: id }, "-__v -password");

    if (!user) throwError("User not found", 404);

    return res.status(200).json({
      success: true,
      message: "User found",
      user,
    });
  } catch (error) {
    next(error);
  }
};

export const getCurrentUser = async (req, res, next) => {
  try {
    const { id } = req.user;
    const user = await User.findById(id, "-__v -password");
    return res.status(200).json({
      success: true,
      message: "Current User Data Fetched",
      user,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCurrentUser = async (req, res, next) => {
  try {
    const { id } = req.user;
    const { name, email } = req.body;
    if (!name && !email) throwError("One field is required", 400);

    if (email) {
      const alreadyExists = await User.findOne({ email });
      if (alreadyExists) throwError("Email already exists");
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { $set: { name, email } },
      { new: true },
      "-__v -password",
    );

    return res.status(200).json({
      success: true,
      message: "User info updated",
      updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

export const updateUserPassword = async (req, res, next) => {
  try {
    const { id } = req.user;
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) throwError("All fields are required", 400);

    const user = await User.findById(id);

    const isValid = await bcrypt.compare(currentPassword, user.password);
    if (!isValid) throwError("Invalid current password");

    const salt = await bcrypt.genSalt(12);
    const hashed = await bcrypt.hash(newPassword, salt);
    const isNewValid = newPassword.length >= 6;
    if (!isNewValid) throwError("New password is not valid");

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { $set: { password: hashed } },
      { new: true },
      "-__v -password",
    );

    return res.status(200).json({
      success: true,
      message: "Password updated !!",
      updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

export const promoteUser = async (req, res, next) => {
  try {
    const { id: currentUserId, role } = req.user;
    const { id } = req.params;
    const isValid = mongoose.isValidObjectId(id);
    const session = await mongoose.startSession();

    const user = isValid ? await User.findById(id) : await User.findOne({ username: id });
    if (!user) throwError("User not found", 404);

    switch (user.role) {
      case role:
        throwError("You cannot modify this user", 401);
        break;
      case "user":
        user.role = "admin";
        user.save();
        break;
      case "admin":
        const currentUser = await User.findById(currentUserId);

        session.startTransaction();
        currentUser.role = "admin";
        user.role = "superadmin";
        currentUser.save();
        user.save();
        session.commitTransaction();
        break;
      case "superadmin":
        throwError("Cannot promote a superadmin", 400);
        break;
    }
  } catch (error) {
    next(error);
  }
};

export const demoteUser = async (req, res, next) => {
  try {
    const { role } = req.user;
    const { id } = req.params;
    const isValid = mongoose.isValidObjectId(id);

    const user = isValid ? await User.findById(id) : await User.findOne({ username: id });
    if (!user) throwError("User not found", 404);

    switch (user.role) {
      case role:
        throwError("You cannot modify this user", 401);
        break;
      case "user":
        throwError("Cannot demote a user", 400);
        break;
      case "admin":
        user.role = "user";
        user.save();
        break;
      case "superadmin":
        throwError("Cannot modify a superadmin", 401);
        break;
    }
  } catch (error) {
    next(error);
  }
};
