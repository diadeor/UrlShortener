import mongoose from "mongoose";
import { DB_URL } from "./env.js";

const DbConnection = async () => {
  try {
    await mongoose.connect(DB_URL);
    console.log("Database Connection Successful !!");
  } catch (error) {
    console.log("Database Connection Failed.");
  }
};

export default DbConnection;
