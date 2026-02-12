import mongoose from "mongoose";

const shortenSchema = new mongoose.Schema(
  {
    short: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    original: {
      type: String,
      required: true,
      trim: true,
    },
    clicks: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true },
);

const Shorten = mongoose.model("Shorten", shortenSchema);

export default Shorten;
