import type { Request, Response } from "express";
import { destinationsService } from "../services/destinations.service";
import { asyncHandler } from "../utils/asyncHandler";

export const destinationsController = {
  list: asyncHandler(async (_req: Request, res: Response) => {
    const destinations = await destinationsService.getAll();
    res.json(destinations);
  }),
};
