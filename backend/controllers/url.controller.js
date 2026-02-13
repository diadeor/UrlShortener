import throwError from "../config/err.js";
import Shorten from "../models/shorten.model.js";

export const getToUrl = async (req, res, next) => {
  try {
    const { short } = req.params;
    const record = await Shorten.findOne({ short });
    if (record) {
      const { original, clicks } = record;
      const updateClicks = await Shorten.findOneAndUpdate(
        { short },
        { $set: { clicks: clicks + 1 } },
        { new: true },
      );
      return res.redirect(original);
    } else {
      throwError("Page not found", 404);
    }
    console.log("Redirecting to the url");
  } catch (error) {
    next(error);
  }
};
