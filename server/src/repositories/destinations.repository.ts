import { prisma } from "../config/prisma";

export const destinationsRepository = {
  findAll: () => prisma.destination.findMany({ orderBy: { apartmentCount: "desc" } }),
};
