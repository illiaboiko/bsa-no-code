import { apartmentsRepository } from "../repositories/apartments.repository";
import { bookingsRepository, type BookingFilters } from "../repositories/bookings.repository";
import { generateBookingNumber } from "../utils/bookingNumber";
import { NotFoundError, ValidationError } from "../utils/errors";
import { parseApartmentJson } from "../utils/parseApartmentJson";

function withParsedApartment<T extends { apartment: { amenities: string; images: string } }>(booking: T) {
  return { ...booking, apartment: parseApartmentJson(booking.apartment) };
}

const MS_PER_DAY = 1000 * 60 * 60 * 24;

export interface CreateBookingInput {
  apartmentId: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

function startOfToday(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export const bookingsService = {
  async create(input: CreateBookingInput) {
    const apartment = await apartmentsRepository.findById(input.apartmentId);
    if (!apartment) {
      throw new NotFoundError("Apartment not found");
    }

    const checkIn = new Date(input.checkIn);
    const checkOut = new Date(input.checkOut);

    if (Number.isNaN(checkIn.getTime()) || Number.isNaN(checkOut.getTime())) {
      throw new ValidationError("Invalid check-in or check-out date");
    }
    if (checkIn < startOfToday()) {
      throw new ValidationError("Check-in date cannot be in the past");
    }
    if (checkOut <= checkIn) {
      throw new ValidationError("Check-out date must be after check-in date");
    }
    if (input.guests < 1 || input.guests > apartment.maxGuests) {
      throw new ValidationError(`Guests must be between 1 and ${apartment.maxGuests} for this apartment`);
    }

    const nights = Math.round((checkOut.getTime() - checkIn.getTime()) / MS_PER_DAY);
    const totalPrice = Math.round(nights * apartment.pricePerNight * 100) / 100;

    const booking = await bookingsRepository.create({
      bookingNumber: generateBookingNumber(),
      apartmentId: apartment.id,
      guestName: input.guestName,
      guestEmail: input.guestEmail,
      guestPhone: input.guestPhone,
      checkIn,
      checkOut,
      guests: input.guests,
      totalPrice,
      status: "confirmed",
    });
    return withParsedApartment(booking);
  },

  async getByBookingNumber(bookingNumber: string) {
    const booking = await bookingsRepository.findByBookingNumber(bookingNumber);
    return booking ? withParsedApartment(booking) : null;
  },

  async getAllForAdmin(filters: BookingFilters) {
    const bookings = await bookingsRepository.findMany(filters);
    return bookings.map(withParsedApartment);
  },
};
