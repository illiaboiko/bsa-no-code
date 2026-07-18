export function parseApartmentJson<T extends { amenities: string; images: string }>(
  apartment: T
): Omit<T, "amenities" | "images"> & { amenities: string[]; images: string[] } {
  return {
    ...apartment,
    amenities: JSON.parse(apartment.amenities),
    images: JSON.parse(apartment.images),
  };
}
