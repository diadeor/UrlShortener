import express from "express";
import { PORT } from "./config/env.js";
import cookieParser from "cookie-parser";
import DbConnection from "./config/db.js";
import urlRouter from "./routes/url.route.js";
import authRouter from "./routes/auth.route.js";
import userRouter from "./routes/user.route.js";
import shortenRouter from "./routes/shorten.route.js";
import errorHandler from "./middlewares/error.middleware.js";
import authUser from "./middlewares/auth.middleware.js";

const app = express();

// Middlewares
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use("/", urlRouter);
app.use("/api/auth", authRouter);
app.use("/api/users", authUser, userRouter);
app.use("/api/shorten", shortenRouter);

// Error Middleware
app.use(errorHandler);

// Listening on
app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
  DbConnection();
});
