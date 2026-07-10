import { Router } from "express";
import * as usersController from "../controllers/users.controller.js";
import { limiter } from "../middleware/ratelimit.js";

export const authRouter = Router();

authRouter.post("/verify", limiter, usersController.verifyUser);
