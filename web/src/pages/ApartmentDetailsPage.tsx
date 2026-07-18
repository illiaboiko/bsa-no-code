import { Link, useParams, useSearchParams } from "react-router-dom";
import { Gallery } from "../components/Gallery";
import { ReviewsList } from "../components/ReviewsList";
import { BookingForm } from "../components/BookingForm";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { EmptyState } from "../components/EmptyState";
import { useApi } from "../hooks/useApi";
import { apartmentsApi } from "../api/apartments";
import { formatPrice } from "../utils/format";
import styles from "./ApartmentDetailsPage.module.css";

export function ApartmentDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const { data: apartment, loading, error } = useApi(() => apartmentsApi.getById(id!), [id]);

  if (loading) {
    return <LoadingSpinner label="Loading apartment..." />;
  }

  if (error || !apartment) {
    return (
      <div className="container">
        <EmptyState
          icon="🏚️"
          title="Apartment not found"
          description="This listing may have been removed. Try browsing our other stays."
          action={
            <Link to="/search" className="btn btn-primary">
              Back to search
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.breadcrumbs}>
        <Link to="/search">Search</Link> <span>/</span> <span>{apartment.name}</span>
      </div>

      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.title}>{apartment.name}</h1>
          <p className={styles.location}>
            {apartment.city}, {apartment.country} &middot; {apartment.type}
          </p>
        </div>
        <div className={styles.ratingBadge}>
          ★ {apartment.rating.toFixed(1)} <span>({apartment.reviews.length} reviews)</span>
        </div>
      </div>

      <Gallery images={apartment.images} alt={apartment.name} />

      <div className={styles.layout}>
        <div className={styles.main}>
          <section className={styles.section}>
            <h2>About this apartment</h2>
            <p className={styles.description}>{apartment.description}</p>
          </section>

          <section className={styles.section}>
            <h2>Amenities</h2>
            <ul className={styles.amenities}>
              {apartment.amenities.map((amenity) => (
                <li key={amenity}>
                  <span aria-hidden="true">✓</span> {amenity}
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Availability</h2>
            <ul className={styles.availability}>
              <li>Instant confirmation &mdash; your booking is confirmed as soon as you submit it.</li>
              <li>Free cancellation up to 48 hours before check-in.</li>
              <li>Check-in from 3:00 PM, check-out by 11:00 AM.</li>
              <li>Select your dates in the booking form to see the total price for your stay.</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Reviews</h2>
            <ReviewsList reviews={apartment.reviews} rating={apartment.rating} />
          </section>
        </div>

        <div className={styles.sidebar}>
          <div className={styles.priceSummary}>
            <span className={styles.price}>{formatPrice(apartment.pricePerNight)}</span>
            <span className={styles.perNight}>/ night</span>
          </div>
          <BookingForm
            apartment={apartment}
            initialCheckIn={searchParams.get("checkIn") ?? undefined}
            initialCheckOut={searchParams.get("checkOut") ?? undefined}
            initialGuests={searchParams.get("guests") ? Number(searchParams.get("guests")) : undefined}
          />
        </div>
      </div>
    </div>
  );
}
