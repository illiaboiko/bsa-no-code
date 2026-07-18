import type { NextFunction, Request, Response } from "express";
import { validationResult } from "express-validator";

export function validateRequest(req: Request, res: Response, next: NextFunction) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    res.status(400).json({ error: "Invalid request", details: result.array() });
    return;
  }
  next();
}
