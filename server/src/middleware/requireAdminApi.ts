import type { NextFunction, Request, Response } from "express";

export function requireAdminApi(req: Request, res: Response, next: NextFunction) {
  if (req.session.isAdmin) {
    next();
    return;
  }
  res.status(401).json({ error: "Admin authentication required" });
}
