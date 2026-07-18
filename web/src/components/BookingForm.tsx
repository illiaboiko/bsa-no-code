import { useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import type { ApartmentDetail } from "../types";
import { bookingsApi } from "../api/bookings";
import { ApiError } from "../api/client";
import { formatPrice, nightsBetween, todayISO } from "../utils/format";
import styles from "./BookingForm.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface BookingFormProps {
  apartment: ApartmentDetail;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
}

interface FormErrors {
  guestName?: string;
  guestEmail?: string;
  guestPhone?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
}

export function BookingForm({ apartment, initialCheckIn, initialCheckOut, initialGuests }: BookingFormProps) {
  const navigate = useNavigate();

  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [checkIn, setCheckIn] = useState(initialCheckIn ?? "");
  const [checkOut, setCheckOut] = useState(initialCheckOut ?? "");
  const [guests, setGuests] = useState(initialGuests ?? 1);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const nights = useMemo(() => (checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0), [checkIn, checkOut]);
  const totalPrice = nights * apartment.pricePerNight;

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (guestName.trim().length < 2) next.guestName = "Enter your full name";
    if (!EMAIL_PATTERN.test(guestEmail)) next.guestEmail = "Enter a valid email address";
    if (guestPhone.trim().length < 6) next.guestPhone = "Enter a valid phone number";
    if (!checkIn) next.checkIn = "Select a check-in date";
    if (!checkOut) next.checkOut = "Select a check-out date";
    if (checkIn && checkOut && new Date(checkOut) <= new Date(checkIn)) {
      next.checkOut = "Check-out must be after check-in";
    }
    if (guests < 1 || guests > apartment.maxGuests) {
      next.guests = `Guests must be between 1 and ${apartment.maxGuests}`;
    }
    return next;
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const booking = await bookingsApi.create({
        apartmentId: apartment.id,
        guestName: guestName.trim(),
        guestEmail: guestEmail.trim(),
        guestPhone: guestPhone.trim(),
        checkIn,
        checkOut,
        guests,
      });
      navigate(`/booking-confirmation/${booking.bookingNumber}`);
    } catch (err) {
      setSubmitError(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h2 className={styles.title}>Book this apartment</h2>

      <div className={styles.row}>
        <div className={`field ${errors.checkIn ? "has-error" : ""}`}>
          <label htmlFor="booking-checkin">Check-in</label>
          <input
            id="booking-checkin"
            type="date"
            min={todayISO()}
            value={checkIn}
            onChange={(event) => setCheckIn(event.target.value)}
          />
          {errors.checkIn && <span className="field-error">{errors.checkIn}</span>}
        </div>

        <div className={`field ${errors.checkOut ? "has-error" : ""}`}>
          <label htmlFor="booking-checkout">Check-out</label>
          <input
            id="booking-checkout"
            type="date"
            min={checkIn || todayISO()}
            value={checkOut}
            onChange={(event) => setCheckOut(event.target.value)}
          />
          {errors.checkOut && <span className="field-error">{errors.checkOut}</span>}
        </div>
      </div>

      <div className={`field ${errors.guests ? "has-error" : ""}`}>
        <label htmlFor="booking-guests">Guests (max {apartment.maxGuests})</label>
        <input
          id="booking-guests"
          type="number"
          min={1}
          max={apartment.maxGuests}
          value={guests}
          onChange={(event) => setGuests(Number(event.target.value))}
        />
        {errors.guests && <span className="field-error">{errors.guests}</span>}
      </div>

      <div className={`field ${errors.guestName ? "has-error" : ""}`}>
        <label htmlFor="booking-name">Full name</label>
        <input
          id="booking-name"
          type="text"
          placeholder="Jane Doe"
          value={guestName}
          onChange={(event) => setGuestName(event.target.value)}
        />
        {errors.guestName && <span className="field-error">{errors.guestName}</span>}
      </div>

      <div className={`field ${errors.guestEmail ? "has-error" : ""}`}>
        <label htmlFor="booking-email">Email</label>
        <input
          id="booking-email"
          type="email"
          placeholder="jane@example.com"
          value={guestEmail}
          onChange={(event) => setGuestEmail(event.target.value)}
        />
        {errors.guestEmail && <span className="field-error">{errors.guestEmail}</span>}
      </div>

      <div className={`field ${errors.guestPhone ? "has-error" : ""}`}>
        <label htmlFor="booking-phone">Phone number</label>
        <input
          id="booking-phone"
          type="tel"
          placeholder="+1 555 123 4567"
          value={guestPhone}
          onChange={(event) => setGuestPhone(event.target.value)}
        />
        {errors.guestPhone && <span className="field-error">{errors.guestPhone}</span>}
      </div>

      <div className={styles.summary}>
        <div className={styles.summaryRow}>
          <span>
            {formatPrice(apartment.pricePerNight)} × {nights || 0} {nights === 1 ? "night" : "nights"}
          </span>
          <span>{formatPrice(totalPrice)}</span>
        </div>
        <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
          <span>Total</span>
          <span>{formatPrice(totalPrice)}</span>
        </div>
      </div>

      {submitError && <p className={styles.submitError}>{submitError}</p>}

      <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
        {submitting ? "Booking..." : "Confirm booking"}
      </button>
    </form>
  );
}
