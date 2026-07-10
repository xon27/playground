import { Router } from "express";
import * as usersController from "../controllers/users.controller.js";

export const usersRouter = Router();

usersRouter.get("/", usersController.listUsers);
usersRouter.get("/:id", usersController.getUser);
usersRouter.post("/", usersController.createUser);
usersRouter.put("/:id", usersController.updateUser);
usersRouter.delete("/:id", usersController.deleteUser);
