import type { Request, Response } from "express";
import { apartmentsService } from "../services/apartments.service";
import { asyncHandler } from "../utils/asyncHandler";
import { NotFoundError, ValidationError } from "../utils/errors";

export const apartmentsController = {
  search: asyncHandler(async (req: Request, res: Response) => {
    const apartments = await apartmentsService.search(req.query as Record<string, string>);
    res.json(apartments);
  }),

  featured: asyncHandler(async (_req: Request, res: Response) => {
    const apartments = await apartmentsService.getFeatured();
    res.json(apartments);
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
      throw new ValidationError("Invalid apartment id");
    }
    const apartment = await apartmentsService.getById(id);
    if (!apartment) {
      throw new NotFoundError("Apartment not found");
    }
    res.json(apartment);
  }),
};
