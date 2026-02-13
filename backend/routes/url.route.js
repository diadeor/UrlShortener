import { Router } from "express";
import { getToUrl } from "../controllers/url.controller.js";

const urlRouter = Router();

urlRouter.get("/:short", getToUrl);

export default urlRouter;
