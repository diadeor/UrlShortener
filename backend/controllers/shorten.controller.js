import { randomBytes } from "crypto";
import Shorten from "../models/shorten.model.js";
import throwError from "../config/err.js";

export const getAll = async (req, res, next) => {
  try {
    const records = await Shorten.find({}, "-__v");
    return res.status(200).json({
      success: true,
      data: records,
    });
  } catch (error) {
    next(error);
  }
};

export const getShortUrl = async (req, res, next) => {
  try {
    const { url } = req.body;

    const generateShortUrl = () => randomBytes(4).toString("base64url").slice(0, 6);

    const alreadyExists = await Shorten.findOne({ original: url.trim() });
    if (alreadyExists) {
      return res.status(200).json({
        success: true,
        shortenedUrl: alreadyExists.short,
        message: "Shortened url already exists",
      });
    } else {
      const generated = generateShortUrl();
      const newData = await Shorten.create({
        short: generated,
        original: url,
      });
      return res.status(201).json({
        success: true,
        shortenedUrl: newData.short,
        originalUrl: newData.original,
        message: "Shortened url created",
      });
    }
  } catch (error) {
    next(error);
  }
};

export const getOriginal = async (req, res, next) => {
  try {
    const { short } = req.params;

    const exists = await Shorten.findOne({ short });
    if (exists) {
      const { original, clicks, createdAt } = exists;
      return res.status(200).json({
        success: true,
        short,
        original,
        clicks,
        createdAt,
        message: "Short URL found",
      });
    } else {
      throwError("No such short url", 404);
    }
  } catch (error) {
    next(error);
  }
};

export const updateShortUrl = async (req, res, next) => {
  try {
    const { short } = req.params;
    const { url: original } = req.body;
    const alreadyExists = await Shorten.findOne({ short });
    if (alreadyExists) {
      alreadyExists.original === original.trim() && throwError("No changes made");
      const url = await Shorten.findOneAndUpdate({ short }, { $set: { original } }, { new: true });
      return res.status(200).json({
        success: true,
        short,
        original: url.original,
        updatedAt: url.updatedAt,
        message: "Original url updated",
      });
    } else {
      throwError("No such short url", 404);
    }
  } catch (error) {
    next(error);
  }
};
