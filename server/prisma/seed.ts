import { PrismaClient } from "@prisma/client";
import { generateBookingNumber } from "../src/utils/bookingNumber";

const prisma = new PrismaClient();

const img = (folder: string, file: string) => `/images/${folder}/${file}`;

const apartments = [
  {
    name: "Sunny Loft on Khreshchatyk",
    city: "Kyiv",
    country: "Ukraine",
    type: "Loft",
    pricePerNight: 65,
    maxGuests: 3,
    rating: 4.7,
    shortDescription: "Bright open-plan loft steps from Khreshchatyk with skyline views.",
    description:
      "This sun-drenched loft sits on the 6th floor of a renovated building just two minutes from Khreshchatyk street. Exposed brick, tall windows, and a fully equipped kitchenette make it perfect for a couple or small family exploring central Kyiv. Wake up to city views and walk to cafes, parks, and the metro in minutes.",
    amenities: ["WiFi", "Kitchen", "Air Conditioning", "Washer", "Dedicated Workspace", "TV", "Heating"],
    images: [img("apartments", "apt-01.jpg"), img("apartments", "apt-19.jpg")],
    featured: true,
    reviews: [
      { authorName: "Olena K.", rating: 5, comment: "Stunning light in the mornings and the location can't be beat." },
      { authorName: "Marco T.", rating: 4.5, comment: "Very clean, host was responsive. Would stay again." },
      { authorName: "Priya S.", rating: 4.5, comment: "Loved the exposed brick and the walk to Khreshchatyk." },
    ],
  },
  {
    name: "Cozy Studio near Golden Gate",
    city: "Kyiv",
    country: "Ukraine",
    type: "Studio",
    pricePerNight: 42,
    maxGuests: 2,
    rating: 4.5,
    shortDescription: "Compact, stylish studio a five-minute walk from the Golden Gate.",
    description:
      "A thoughtfully designed studio with a queen bed, small kitchen corner, and rainfall shower. Located in a quiet residential courtyard just off Zoloti Vorota, it's an ideal base for solo travelers or couples who want to be close to the historic center without the noise.",
    amenities: ["WiFi", "Kitchen", "Heating", "TV", "Washer"],
    images: [img("apartments", "apt-20.jpg"), img("apartments", "apt-14.jpg")],
    featured: false,
    reviews: [
      { authorName: "Dmytro V.", rating: 4.5, comment: "Small but perfectly formed. Great value for the location." },
      { authorName: "Anna B.", rating: 4.5, comment: "Quiet courtyard, comfy bed, exactly as pictured." },
    ],
  },
  {
    name: "Old Town Historic Apartment",
    city: "Lviv",
    country: "Ukraine",
    type: "Apartment",
    pricePerNight: 55,
    maxGuests: 4,
    rating: 4.8,
    shortDescription: "Restored 19th-century apartment on a cobblestone street in Old Town.",
    description:
      "Original wooden beams meet modern comfort in this two-bedroom apartment inside a landmark building on Lviv's UNESCO-listed Old Town square. High ceilings, antique furniture, and a fully stocked kitchen make this a favorite for families and groups of friends.",
    amenities: ["WiFi", "Kitchen", "Heating", "Washer", "TV", "Elevator"],
    images: [img("apartments", "apt-09.jpg"), img("apartments", "apt-06.jpg")],
    featured: true,
    reviews: [
      { authorName: "Sofia R.", rating: 5, comment: "Felt like staying in a museum, but with a great kitchen." },
      { authorName: "James P.", rating: 4.5, comment: "Perfect base for exploring Old Town on foot." },
      { authorName: "Kateryna M.", rating: 5, comment: "Spacious, spotless, and the host left great local tips." },
    ],
  },
  {
    name: "Riverside Apartment with Castle View",
    city: "Prague",
    country: "Czech Republic",
    type: "Apartment",
    pricePerNight: 89,
    maxGuests: 4,
    rating: 4.9,
    shortDescription: "Riverside apartment with unobstructed views of Prague Castle.",
    description:
      "Floor-to-ceiling windows frame views of the Vltava River and Prague Castle from this elegant two-bedroom apartment. Just a ten-minute walk from Charles Bridge, it combines a prime location with a calm, residential street. Perfect for couples or families wanting to be at the heart of the city.",
    amenities: ["WiFi", "Kitchen", "Air Conditioning", "Dedicated Workspace", "TV", "Elevator", "Heating"],
    images: [img("apartments", "apt-11.jpg"), img("apartments", "apt-04.jpg")],
    featured: true,
    reviews: [
      { authorName: "Elena F.", rating: 5, comment: "Woke up to castle views every morning. Unreal." },
      { authorName: "Tom H.", rating: 5, comment: "Immaculate apartment, better than the photos." },
      { authorName: "Nadia G.", rating: 4.5, comment: "Great walkability, very quiet at night." },
    ],
  },
  {
    name: "Modern Studio in Old Town",
    city: "Prague",
    country: "Czech Republic",
    type: "Studio",
    pricePerNight: 58,
    maxGuests: 2,
    rating: 4.4,
    shortDescription: "Sleek studio steps from Old Town Square and the Astronomical Clock.",
    description:
      "A newly renovated studio with a kitchenette, smart TV, and blackout curtains for a good night's sleep after a day exploring. The location can't be beat, tucked on a quiet side street just two minutes from Old Town Square.",
    amenities: ["WiFi", "Kitchen", "TV", "Heating", "Washer"],
    images: [img("apartments", "apt-07.jpg"), img("apartments", "apt-16.jpg")],
    featured: false,
    reviews: [
      { authorName: "Lucas B.", rating: 4.5, comment: "You genuinely cannot get closer to the square." },
      { authorName: "Mia W.", rating: 4, comment: "Small space but very well laid out." },
    ],
  },
  {
    name: "Beachfront Villa Retreat",
    city: "Barcelona",
    country: "Spain",
    type: "Villa",
    pricePerNight: 210,
    maxGuests: 8,
    rating: 4.9,
    shortDescription: "Private villa with pool, terrace, and direct beach access.",
    description:
      "Space, sunshine, and privacy define this four-bedroom villa just steps from the Mediterranean. Enjoy the private pool, outdoor dining terrace, and floor-to-ceiling glass doors that open the living area to the garden. Ideal for groups and families who want a resort feel with the freedom of a private home.",
    amenities: ["WiFi", "Kitchen", "Pool", "Free Parking", "Air Conditioning", "Beach Access", "Pet Friendly", "TV"],
    images: [img("apartments", "apt-17.jpg"), img("apartments", "apt-13.jpg"), img("apartments", "apt-18.jpg")],
    featured: true,
    reviews: [
      { authorName: "Carlos D.", rating: 5, comment: "The pool and terrace made the whole trip. Incredible villa." },
      { authorName: "Julia N.", rating: 5, comment: "Ten of us stayed comfortably. Spotless and huge." },
      { authorName: "Ben O.", rating: 4.5, comment: "Beach access is real — five minute walk, no exaggeration." },
    ],
  },
  {
    name: "Gothic Quarter Boutique Apartment",
    city: "Barcelona",
    country: "Spain",
    type: "Apartment",
    pricePerNight: 95,
    maxGuests: 3,
    rating: 4.6,
    shortDescription: "Boutique apartment tucked in the heart of the Gothic Quarter.",
    description:
      "This beautifully furnished apartment sits above a quiet plaza in the Barri Gòtic, moments from La Rambla and the Cathedral. A compact, well-equipped kitchen and a sun-filled living room make it easy to settle in and live like a local.",
    amenities: ["WiFi", "Kitchen", "Air Conditioning", "TV", "Heating", "Dedicated Workspace"],
    images: [img("apartments", "apt-03.jpg"), img("apartments", "apt-05.jpg")],
    featured: false,
    reviews: [
      { authorName: "Ines A.", rating: 4.5, comment: "Charming building, quiet at night despite the location." },
      { authorName: "Rafael Q.", rating: 4.5, comment: "Loved being able to walk everywhere from here." },
    ],
  },
  {
    name: "Pastel Alfama Apartment",
    city: "Lisbon",
    country: "Portugal",
    type: "Apartment",
    pricePerNight: 72,
    maxGuests: 4,
    rating: 4.7,
    shortDescription: "Charming apartment in the pastel-hued streets of Alfama.",
    description:
      "Set inside a traditional tiled building in Lisbon's oldest neighborhood, this two-bedroom apartment blends classic Portuguese character with modern comfort. Enjoy tram views from the balcony and a five-minute walk to miradouros overlooking the Tagus River.",
    amenities: ["WiFi", "Kitchen", "Balcony", "TV", "Heating", "Washer"],
    images: [img("apartments", "apt-08.jpg"), img("apartments", "apt-10.jpg")],
    featured: true,
    reviews: [
      { authorName: "Fatima L.", rating: 5, comment: "Fell asleep to the sound of the trams. Magical." },
      { authorName: "Peter K.", rating: 4.5, comment: "Tiled walls, great balcony, very Lisbon." },
      { authorName: "Grace Y.", rating: 4.5, comment: "Steep walk up but totally worth it for the views." },
    ],
  },
  {
    name: "Tagus View Penthouse Loft",
    city: "Lisbon",
    country: "Portugal",
    type: "Loft",
    pricePerNight: 130,
    maxGuests: 5,
    rating: 4.8,
    shortDescription: "Split-level penthouse loft with sweeping views of the Tagus.",
    description:
      "A dramatic split-level loft with a spiral staircase, floor-to-ceiling windows, and a private rooftop terrace overlooking the river. The open living area and designer furnishings make this one of the city's most photographed rentals.",
    amenities: ["WiFi", "Kitchen", "Air Conditioning", "Dedicated Workspace", "TV", "Elevator", "Balcony"],
    images: [img("apartments", "apt-02.jpg"), img("apartments", "apt-21.jpg")],
    featured: false,
    reviews: [
      { authorName: "Henrique S.", rating: 5, comment: "The staircase and the view are worth the price alone." },
      { authorName: "Chloe M.", rating: 4.5, comment: "Beautifully designed, felt like a boutique hotel." },
    ],
  },
  {
    name: "Canal House Apartment",
    city: "Amsterdam",
    country: "Netherlands",
    type: "Apartment",
    pricePerNight: 145,
    maxGuests: 4,
    rating: 4.9,
    shortDescription: "17th-century canal house apartment overlooking the water.",
    description:
      "Live like a local in this beautifully restored canal house apartment featuring original wood beams, a steep Dutch staircase, and large windows overlooking the canal. Cafes, museums, and bike rental are all within a five-minute walk.",
    amenities: ["WiFi", "Kitchen", "Heating", "TV", "Washer", "Dedicated Workspace"],
    images: [img("apartments", "apt-12.jpg"), img("apartments", "apt-15.jpg"), img("apartments", "apt-22.jpg")],
    featured: true,
    reviews: [
      { authorName: "Willem D.", rating: 5, comment: "Iconic canal view, exactly the Amsterdam experience we wanted." },
      { authorName: "Sara E.", rating: 5, comment: "Gorgeous restoration, mind the steep stairs though!" },
      { authorName: "Noah F.", rating: 4.5, comment: "Bikes just outside the door, could not be more central." },
    ],
  },
];

const destinations = [
  { name: "Prague", country: "Czech Republic", image: img("destinations", "prague.jpg") },
  { name: "Barcelona", country: "Spain", image: img("destinations", "barcelona.jpg") },
  { name: "Lisbon", country: "Portugal", image: img("destinations", "lisbon.jpg") },
  { name: "Amsterdam", country: "Netherlands", image: img("destinations", "amsterdam.jpg") },
];

async function main() {
  const existing = await prisma.apartment.count();
  if (existing > 0) {
    console.log(`Database already has ${existing} apartments, skipping seed.`);
    return;
  }

  const createdApartments = [];
  for (const apt of apartments) {
    const created = await prisma.apartment.create({
      data: {
        name: apt.name,
        city: apt.city,
        country: apt.country,
        type: apt.type,
        pricePerNight: apt.pricePerNight,
        maxGuests: apt.maxGuests,
        rating: apt.rating,
        shortDescription: apt.shortDescription,
        description: apt.description,
        amenities: JSON.stringify(apt.amenities),
        images: JSON.stringify(apt.images),
        featured: apt.featured,
        reviews: { create: apt.reviews },
      },
    });
    createdApartments.push(created);
  }

  for (const dest of destinations) {
    const apartmentCount = createdApartments.filter((a) => a.city === dest.name).length;
    await prisma.destination.create({ data: { ...dest, apartmentCount } });
  }

  const byName = (name: string) => createdApartments.find((a) => a.name === name)!;

  const seededBookings = [
    {
      apartment: byName("Riverside Apartment with Castle View"),
      guestName: "Sarah Jenkins",
      guestEmail: "sarah.jenkins@example.com",
      guestPhone: "+1 555 0134",
      checkIn: new Date("2026-08-10"),
      checkOut: new Date("2026-08-14"),
      guests: 2,
      status: "confirmed",
    },
    {
      apartment: byName("Beachfront Villa Retreat"),
      guestName: "Michael Osei",
      guestEmail: "michael.osei@example.com",
      guestPhone: "+44 7700 900123",
      checkIn: new Date("2026-09-02"),
      checkOut: new Date("2026-09-09"),
      guests: 6,
      status: "pending",
    },
    {
      apartment: byName("Cozy Studio near Golden Gate"),
      guestName: "Anastasiia Kovalenko",
      guestEmail: "anastasiia.k@example.com",
      guestPhone: "+380 67 123 4567",
      checkIn: new Date("2026-07-25"),
      checkOut: new Date("2026-07-27"),
      guests: 1,
      status: "cancelled",
    },
  ];

  for (const b of seededBookings) {
    const nights = Math.round((b.checkOut.getTime() - b.checkIn.getTime()) / (1000 * 60 * 60 * 24));
    await prisma.booking.create({
      data: {
        bookingNumber: generateBookingNumber(),
        apartmentId: b.apartment.id,
        guestName: b.guestName,
        guestEmail: b.guestEmail,
        guestPhone: b.guestPhone,
        checkIn: b.checkIn,
        checkOut: b.checkOut,
        guests: b.guests,
        totalPrice: nights * b.apartment.pricePerNight,
        status: b.status,
      },
    });
  }

  console.log(`Seeded ${createdApartments.length} apartments, ${destinations.length} destinations, ${seededBookings.length} bookings.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
