import { api, buildQuery } from "./client";
import type { Apartment, ApartmentDetail } from "../types";

export interface ApartmentSearchParams {
  destination?: string;
  guests?: number;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  type?: string;
  [key: string]: string | number | undefined;
}

export const apartmentsApi = {
  search: (params: ApartmentSearchParams) => api.get<Apartment[]>(`/apartments${buildQuery(params)}`),
  featured: () => api.get<Apartment[]>("/apartments/featured"),
  getById: (id: number | string) => api.get<ApartmentDetail>(`/apartments/${id}`),
};
