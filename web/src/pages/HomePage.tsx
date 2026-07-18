import { Link } from "react-router-dom";
import { SearchForm } from "../components/SearchForm";
import { ApartmentCard } from "../components/ApartmentCard";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { EmptyState } from "../components/EmptyState";
import { useApi } from "../hooks/useApi";
import { apartmentsApi } from "../api/apartments";
import { destinationsApi } from "../api/destinations";
import styles from "./HomePage.module.css";

const BENEFITS = [
  {
    icon: "🛡️",
    title: "Verified listings",
    description: "Every apartment is reviewed by our team so you know exactly what to expect on arrival.",
  },
  {
    icon: "💳",
    title: "Best price guarantee",
    description: "Transparent pricing with no hidden fees, plus flexible cancellation on most bookings.",
  },
  {
    icon: "💬",
    title: "24/7 support",
    description: "Our support team is available around the clock before, during, and after your stay.",
  },
  {
    icon: "⭐",
    title: "Loved by travelers",
    description: "Thousands of verified reviews help you book with confidence every time.",
  },
];

export function HomePage() {
  const { data: destinations, loading: destinationsLoading } = useApi(() => destinationsApi.list(), []);
  const { data: apartments, loading: apartmentsLoading } = useApi(() => apartmentsApi.featured(), []);

  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <h1 className={styles.heroTitle}>Find your perfect stay, anywhere in the world</h1>
          <p className={styles.heroSubtitle}>
            Discover handpicked apartments in the world's most exciting destinations.
          </p>
          <SearchForm />
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <div className={styles.sectionHeader}>
          <h2>Featured destinations</h2>
          <p>Explore our most popular cities for apartment stays.</p>
        </div>

        {destinationsLoading && <LoadingSpinner label="Loading destinations..." />}

        {!destinationsLoading && destinations && destinations.length === 0 && (
          <EmptyState title="No destinations available yet" />
        )}

        {!destinationsLoading && destinations && destinations.length > 0 && (
          <div className={styles.destinationGrid}>
            {destinations.map((destination) => (
              <Link
                key={destination.id}
                to={`/search?destination=${encodeURIComponent(destination.name)}`}
                className={styles.destinationCard}
              >
                <img src={destination.image} alt={destination.name} loading="lazy" />
                <div className={styles.destinationOverlay}>
                  <span className={styles.destinationName}>{destination.name}</span>
                  <span className={styles.destinationCount}>
                    {destination.apartmentCount} {destination.apartmentCount === 1 ? "apartment" : "apartments"}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className={`container ${styles.section}`}>
        <div className={styles.sectionHeader}>
          <h2>Popular apartments</h2>
          <p>Highly rated stays our guests keep coming back to.</p>
        </div>

        {apartmentsLoading && <LoadingSpinner label="Loading apartments..." />}

        {!apartmentsLoading && apartments && apartments.length === 0 && (
          <EmptyState title="No apartments available yet" description="Check back soon for new listings." />
        )}

        {!apartmentsLoading && apartments && apartments.length > 0 && (
          <div className={styles.apartmentGrid}>
            {apartments.map((apartment) => (
              <ApartmentCard key={apartment.id} apartment={apartment} />
            ))}
          </div>
        )}

        <div className={styles.sectionCta}>
          <Link to="/search" className="btn btn-outline">
            Browse all apartments
          </Link>
        </div>
      </section>

      <section className={styles.benefits}>
        <div className={`container ${styles.section}`}>
          <div className={styles.sectionHeader}>
            <h2>Why book with StayFinder</h2>
            <p>We make finding and booking your next stay simple and worry-free.</p>
          </div>

          <div className={styles.benefitsGrid}>
            {BENEFITS.map((benefit) => (
              <div key={benefit.title} className={styles.benefitCard}>
                <span className={styles.benefitIcon} aria-hidden="true">
                  {benefit.icon}
                </span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
