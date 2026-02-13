import { Router } from "express";
import {
  demoteUser,
  getCurrentUser,
  getUser,
  getUsers,
  promoteUser,
  updateCurrentUser,
  updateUserPassword,
} from "../controllers/user.controller.js";
import { authAdmin } from "../middlewares/auth.middleware.js";

const userRouter = Router();

userRouter.get("/", authAdmin, getUsers);
userRouter.get("/me", getCurrentUser);
userRouter.put("/update", updateCurrentUser);
userRouter.put("/update/password", updateUserPassword);
userRouter.get("/promote/:id", authAdmin, promoteUser);
userRouter.get("/demote/:id", authAdmin, demoteUser);
userRouter.get("/:id", authAdmin, getUser);

export default userRouter;
