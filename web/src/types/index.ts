export interface Apartment {
  id: number;
  name: string;
  city: string;
  country: string;
  type: string;
  pricePerNight: number;
  maxGuests: number;
  rating: number;
  shortDescription: string;
  description: string;
  amenities: string[];
  images: string[];
  featured: boolean;
  createdAt: string;
}

export interface Review {
  id: number;
  apartmentId: number;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ApartmentDetail extends Apartment {
  reviews: Review[];
}

export interface Destination {
  id: number;
  name: string;
  country: string;
  image: string;
  apartmentCount: number;
}

export type BookingStatus = "pending" | "confirmed" | "cancelled";

export interface Booking {
  id: number;
  bookingNumber: string;
  apartmentId: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: BookingStatus;
  createdAt: string;
  apartment: Apartment;
}
