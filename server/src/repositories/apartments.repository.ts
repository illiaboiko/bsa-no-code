import type { Apartment as PrismaApartment, Review } from "@prisma/client";
import { prisma } from "../config/prisma";
import { parseApartmentJson } from "../utils/parseApartmentJson";

export interface ParsedApartment extends Omit<PrismaApartment, "amenities" | "images"> {
  amenities: string[];
  images: string[];
}

export interface ApartmentDetail extends ParsedApartment {
  reviews: Review[];
}

export interface ApartmentFilters {
  city?: string;
  guests?: number;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  type?: string;
}

const parseApartment = parseApartmentJson<PrismaApartment>;

export const apartmentsRepository = {
  async findMany(filters: ApartmentFilters): Promise<ParsedApartment[]> {
    const apartments = await prisma.apartment.findMany({
      where: {
        city: filters.city ? { contains: filters.city } : undefined,
        maxGuests: filters.guests ? { gte: filters.guests } : undefined,
        pricePerNight: { gte: filters.minPrice, lte: filters.maxPrice },
        rating: filters.minRating ? { gte: filters.minRating } : undefined,
        type: filters.type ? { equals: filters.type } : undefined,
      },
      orderBy: { rating: "desc" },
    });
    return apartments.map(parseApartment);
  },

  async findFeatured(limit = 6): Promise<ParsedApartment[]> {
    const apartments = await prisma.apartment.findMany({
      where: { featured: true },
      orderBy: { rating: "desc" },
      take: limit,
    });
    return apartments.map(parseApartment);
  },

  async findById(id: number): Promise<ApartmentDetail | null> {
    const apartment = await prisma.apartment.findUnique({
      where: { id },
      include: { reviews: { orderBy: { createdAt: "desc" } } },
    });
    if (!apartment) return null;
    return { ...parseApartment(apartment), reviews: apartment.reviews };
  },
};
