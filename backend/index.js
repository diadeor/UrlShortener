import express from "express";
import { PORT } from "./config/env.js";
import cookieParser from "cookie-parser";
import DbConnection from "./config/db.js";

const app = express();

// Middlewares
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Listening on
app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
  DbConnection();
});
