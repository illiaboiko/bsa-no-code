export const APARTMENT_TYPES = ["Apartment", "Studio", "Villa", "Loft"] as const;
export type ApartmentType = (typeof APARTMENT_TYPES)[number];

export const BOOKING_STATUSES = ["pending", "confirmed", "cancelled"] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];
