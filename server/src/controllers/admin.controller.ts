import type { Request, Response } from "express";
import { adminService } from "../services/admin.service";
import { bookingsService } from "../services/bookings.service";
import { asyncHandler } from "../utils/asyncHandler";
import { UnauthorizedError } from "../utils/errors";

export const adminController = {
  login: asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body as { email: string; password: string };
    if (!adminService.verifyCredentials(email, password)) {
      throw new UnauthorizedError("Invalid email or password");
    }
    req.session.isAdmin = true;
    req.session.adminEmail = email;
    res.json({ success: true });
  }),

  logout: (req: Request, res: Response) => {
    req.session.destroy(() => {
      res.clearCookie("stayfinder.sid");
      res.json({ success: true });
    });
  },

  session: (req: Request, res: Response) => {
    res.json({ isAdmin: Boolean(req.session.isAdmin), email: req.session.adminEmail });
  },

  bookings: asyncHandler(async (req: Request, res: Response) => {
    const { search, status } = req.query as { search?: string; status?: string };
    const bookings = await bookingsService.getAllForAdmin({ search, status });
    res.json(bookings);
  }),
};
