import { apartmentsRepository, type ApartmentFilters } from "../repositories/apartments.repository";

export interface ApartmentSearchQuery {
  destination?: string;
  guests?: string;
  minPrice?: string;
  maxPrice?: string;
  minRating?: string;
  type?: string;
}

function toNumber(value: string | undefined): number | undefined {
  if (value === undefined || value === "") return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

export const apartmentsService = {
  search(query: ApartmentSearchQuery) {
    const filters: ApartmentFilters = {
      city: query.destination || undefined,
      guests: toNumber(query.guests),
      minPrice: toNumber(query.minPrice),
      maxPrice: toNumber(query.maxPrice),
      minRating: toNumber(query.minRating),
      type: query.type || undefined,
    };
    return apartmentsRepository.findMany(filters);
  },

  getFeatured() {
    return apartmentsRepository.findFeatured();
  },

  getById(id: number) {
    return apartmentsRepository.findById(id);
  },
};
