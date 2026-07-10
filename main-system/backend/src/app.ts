import express from "express";
import cors from "cors";
import { authRouter } from "./routes/auth.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, service: "main-system" });
  });

  app.use("/api", authRouter);

  app.use(errorHandler);
  return app;
}
