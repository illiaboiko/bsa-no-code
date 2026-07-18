import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { GuestsSelector } from "./GuestsSelector";
import { todayISO } from "../utils/format";
import styles from "./SearchForm.module.css";

export interface SearchFormValues {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

interface SearchFormProps {
  initialValues?: Partial<SearchFormValues>;
  compact?: boolean;
}

export function SearchForm({ initialValues, compact }: SearchFormProps) {
  const navigate = useNavigate();
  const [destination, setDestination] = useState(initialValues?.destination ?? "");
  const [checkIn, setCheckIn] = useState(initialValues?.checkIn ?? "");
  const [checkOut, setCheckOut] = useState(initialValues?.checkOut ?? "");
  const [guests, setGuests] = useState(initialValues?.guests ?? 2);
  const [checkOutError, setCheckOutError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (checkIn && checkOut && new Date(checkOut) <= new Date(checkIn)) {
      setCheckOutError("Check-out must be after check-in");
      return;
    }
    setCheckOutError(null);

    const params = new URLSearchParams();
    if (destination.trim()) params.set("destination", destination.trim());
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    params.set("guests", String(guests));

    navigate(`/search?${params.toString()}`);
  }

  return (
    <form className={`${styles.form} ${compact ? styles.compact : ""}`} onSubmit={handleSubmit} noValidate>
      <div className={`field ${styles.field}`}>
        <label htmlFor="search-destination">Destination</label>
        <input
          id="search-destination"
          type="text"
          placeholder="Where are you going?"
          value={destination}
          onChange={(event) => setDestination(event.target.value)}
        />
      </div>

      <div className={`field ${styles.field}`}>
        <label htmlFor="search-checkin">Check-in</label>
        <input
          id="search-checkin"
          type="date"
          min={todayISO()}
          value={checkIn}
          onChange={(event) => {
            setCheckIn(event.target.value);
            setCheckOutError(null);
          }}
        />
      </div>

      <div className={`field ${styles.field} ${checkOutError ? "has-error" : ""}`}>
        <label htmlFor="search-checkout">Check-out</label>
        <input
          id="search-checkout"
          type="date"
          min={checkIn || todayISO()}
          value={checkOut}
          onChange={(event) => {
            setCheckOut(event.target.value);
            setCheckOutError(null);
          }}
        />
        {checkOutError && <span className="field-error">{checkOutError}</span>}
      </div>

      <div className={styles.field}>
        <GuestsSelector value={guests} onChange={setGuests} />
      </div>

      <button type="submit" className={`btn btn-primary ${styles.submit}`}>
        Search
      </button>
    </form>
  );
}
