import { Router } from "express";
import {
  getShortUrl,
  updateShortUrl,
  getOriginal,
  getAll,
} from "../controllers/shorten.controller.js";
import authUser, { authAdmin } from "../middlewares/auth.middleware.js";

const shortenRouter = Router();

shortenRouter.get("/", authAdmin, getAll);
shortenRouter.post("/", getShortUrl);
shortenRouter.get("/:short", getOriginal);
shortenRouter.put("/:short", updateShortUrl);

export default shortenRouter;
