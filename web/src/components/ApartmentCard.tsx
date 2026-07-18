import { Link } from "react-router-dom";
import type { Apartment } from "../types";
import { formatPrice } from "../utils/format";
import styles from "./ApartmentCard.module.css";

export function ApartmentCard({ apartment }: { apartment: Apartment }) {
  return (
    <article className={styles.card}>
      <Link to={`/apartments/${apartment.id}`} className={styles.imageLink}>
        <img src={apartment.images[0]} alt={apartment.name} className={styles.image} loading="lazy" />
        <span className={styles.type}>{apartment.type}</span>
      </Link>

      <div className={styles.body}>
        <div className={styles.headerRow}>
          <h3 className={styles.name}>{apartment.name}</h3>
          <span className={styles.rating} aria-label={`Rated ${apartment.rating} out of 5`}>
            ★ {apartment.rating.toFixed(1)}
          </span>
        </div>

        <p className={styles.location}>
          {apartment.city}, {apartment.country}
        </p>

        <p className={styles.description}>{apartment.shortDescription}</p>

        <div className={styles.footer}>
          <span className={styles.price}>
            {formatPrice(apartment.pricePerNight)} <span className={styles.perNight}>/ night</span>
          </span>
          <Link to={`/apartments/${apartment.id}`} className="btn btn-secondary">
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
