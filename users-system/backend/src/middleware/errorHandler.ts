import type { NextFunction, Request, Response } from "express";

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  console.error(err);

  if (
    typeof err === "object" &&
    err !== null &&
    "status" in err &&
    typeof (err as { status: unknown }).status === "number"
  ) {
    const status = (err as { status: number; message?: string }).status;
    const message =
      status === 400
        ? "Invalid JSON body. In PowerShell use single quotes around -d '{\"email\":\"...\"}'"
        : ((err as { message?: string }).message ?? "Request error");
    res.status(status).json({ error: message });
    return;
  }

  res.status(500).json({ error: "Internal server error" });
}
