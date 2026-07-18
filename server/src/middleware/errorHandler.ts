import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/errors";

// Express only recognizes this as an error handler if it has 4 params, so `next` must stay even if unused.
export function errorHandler(err: unknown, req: Request, res: Response, next: NextFunction) {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
}
