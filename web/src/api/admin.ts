import { api, buildQuery } from "./client";
import type { Booking } from "../types";

export interface AdminBookingFilters {
  search?: string;
  status?: string;
  [key: string]: string | undefined;
}

export const adminApi = {
  login: (email: string, password: string) => api.post<{ success: boolean }>("/admin/login", { email, password }),
  logout: () => api.post<{ success: boolean }>("/admin/logout", {}),
  session: () => api.get<{ isAdmin: boolean; email?: string }>("/admin/session"),
  bookings: (filters: AdminBookingFilters) => api.get<Booking[]>(`/admin/bookings${buildQuery(filters)}`),
};
