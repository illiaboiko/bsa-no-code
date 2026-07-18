import { Link, useParams } from "react-router-dom";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { EmptyState } from "../components/EmptyState";
import { StatusBadge } from "../components/StatusBadge";
import { useApi } from "../hooks/useApi";
import { bookingsApi } from "../api/bookings";
import { formatDateDisplay, formatPrice, nightsBetween } from "../utils/format";
import styles from "./BookingConfirmationPage.module.css";

export function BookingConfirmationPage() {
  const { bookingNumber } = useParams<{ bookingNumber: string }>();
  const { data: booking, loading, error } = useApi(() => bookingsApi.getByNumber(bookingNumber!), [bookingNumber]);

  if (loading) {
    return <LoadingSpinner label="Loading your booking..." />;
  }

  if (error || !booking) {
    return (
      <div className="container">
        <EmptyState
          icon="❓"
          title="Booking not found"
          description="We couldn't find a booking with this reference. Double-check the link or start a new search."
          action={
            <Link to="/search" className="btn btn-primary">
              Search apartments
            </Link>
          }
        />
      </div>
    );
  }

  const nights = nightsBetween(booking.checkIn, booking.checkOut);

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.successBanner}>
        <span className={styles.successIcon} aria-hidden="true">
          ✓
        </span>
        <h1>Booking confirmed!</h1>
        <p>A confirmation has been sent to {booking.guestEmail}. We look forward to hosting you.</p>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div>
            <span className={styles.label}>Booking number</span>
            <span className={styles.bookingNumber}>{booking.bookingNumber}</span>
          </div>
          <StatusBadge status={booking.status} />
        </div>

        <div className={styles.apartment}>
          <img src={booking.apartment.images[0]} alt={booking.apartment.name} className={styles.apartmentImage} />
          <div>
            <h2 className={styles.apartmentName}>{booking.apartment.name}</h2>
            <p className={styles.apartmentLocation}>
              {booking.apartment.city}, {booking.apartment.country}
            </p>
            <Link to={`/apartments/${booking.apartment.id}`} className={styles.apartmentLink}>
              View apartment
            </Link>
          </div>
        </div>

        <div className={styles.detailsGrid}>
          <div>
            <span className={styles.label}>Guest</span>
            <span className={styles.value}>{booking.guestName}</span>
          </div>
          <div>
            <span className={styles.label}>Email</span>
            <span className={styles.value}>{booking.guestEmail}</span>
          </div>
          <div>
            <span className={styles.label}>Phone</span>
            <span className={styles.value}>{booking.guestPhone}</span>
          </div>
          <div>
            <span className={styles.label}>Guests</span>
            <span className={styles.value}>{booking.guests}</span>
          </div>
          <div>
            <span className={styles.label}>Check-in</span>
            <span className={styles.value}>{formatDateDisplay(booking.checkIn)}</span>
          </div>
          <div>
            <span className={styles.label}>Check-out</span>
            <span className={styles.value}>{formatDateDisplay(booking.checkOut)}</span>
          </div>
        </div>

        <div className={styles.totalRow}>
          <span>
            Total for {nights} {nights === 1 ? "night" : "nights"}
          </span>
          <span className={styles.total}>{formatPrice(booking.totalPrice)}</span>
        </div>
      </div>

      <div className={styles.actions}>
        <Link to="/" className="btn btn-secondary">
          Back to home
        </Link>
        <Link to="/search" className="btn btn-primary">
          Browse more apartments
        </Link>
      </div>
    </div>
  );
}
