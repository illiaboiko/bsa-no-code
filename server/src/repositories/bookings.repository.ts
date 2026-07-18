import { prisma } from "../config/prisma";

export interface CreateBookingData {
  bookingNumber: string;
  apartmentId: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  totalPrice: number;
  status: string;
}

export interface BookingFilters {
  search?: string;
  status?: string;
}

const withApartment = { apartment: true } as const;

export const bookingsRepository = {
  create: (data: CreateBookingData) =>
    prisma.booking.create({ data, include: withApartment }),

  findByBookingNumber: (bookingNumber: string) =>
    prisma.booking.findUnique({ where: { bookingNumber }, include: withApartment }),

  findMany: (filters: BookingFilters) =>
    prisma.booking.findMany({
      where: {
        status: filters.status ? { equals: filters.status } : undefined,
        OR: filters.search
          ? [
              { guestName: { contains: filters.search } },
              { apartment: { name: { contains: filters.search } } },
            ]
          : undefined,
      },
      include: withApartment,
      orderBy: { createdAt: "desc" },
    }),
};

export type BookingWithApartment = Awaited<ReturnType<typeof bookingsRepository.findByBookingNumber>>;
