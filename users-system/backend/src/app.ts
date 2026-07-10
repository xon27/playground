import express from "express";
import cors from "cors";
import { usersRouter } from "./routes/users.routes.js";
import { authRouter } from "./routes/auth.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, service: "users-system" });
  });

  app.use("/api/users", usersRouter);
  app.use("/api/auth", authRouter);

  app.use(errorHandler);
  return app;
}
