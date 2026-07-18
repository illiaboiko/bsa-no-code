import { api } from "./client";
import type { Booking } from "../types";

export interface CreateBookingPayload {
  apartmentId: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export const bookingsApi = {
  create: (payload: CreateBookingPayload) => api.post<Booking>("/bookings", payload),
  getByNumber: (bookingNumber: string) => api.get<Booking>(`/bookings/${bookingNumber}`),
};
