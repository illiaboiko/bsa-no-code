import type { Request, Response } from "express";
import { bookingsService } from "../services/bookings.service";
import { asyncHandler } from "../utils/asyncHandler";
import { NotFoundError } from "../utils/errors";

export const bookingsController = {
  create: asyncHandler(async (req: Request, res: Response) => {
    const booking = await bookingsService.create(req.body);
    res.status(201).json(booking);
  }),

  getByNumber: asyncHandler(async (req: Request, res: Response) => {
    const booking = await bookingsService.getByBookingNumber(req.params.bookingNumber);
    if (!booking) {
      throw new NotFoundError("Booking not found");
    }
    res.json(booking);
  }),
};
