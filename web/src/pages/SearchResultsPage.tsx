import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SearchForm } from "../components/SearchForm";
import { FilterPanel, EMPTY_FILTERS, type FilterValues } from "../components/FilterPanel";
import { ApartmentCard } from "../components/ApartmentCard";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { EmptyState } from "../components/EmptyState";
import { useApi } from "../hooks/useApi";
import { apartmentsApi } from "../api/apartments";
import styles from "./SearchResultsPage.module.css";

export function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const destination = searchParams.get("destination") ?? "";
  const checkIn = searchParams.get("checkIn") ?? "";
  const checkOut = searchParams.get("checkOut") ?? "";
  const urlGuests = searchParams.get("guests") ?? "";

  const [filters, setFilters] = useState<FilterValues>({ ...EMPTY_FILTERS, guests: urlGuests });

  const query = useMemo(
    () => ({
      destination: destination || undefined,
      guests: filters.guests ? Number(filters.guests) : undefined,
      minPrice: filters.minPrice ? Number(filters.minPrice) : undefined,
      maxPrice: filters.maxPrice ? Number(filters.maxPrice) : undefined,
      minRating: filters.minRating ? Number(filters.minRating) : undefined,
      type: filters.type || undefined,
    }),
    [destination, filters]
  );

  const { data: apartments, loading, error } = useApi(() => apartmentsApi.search(query), [JSON.stringify(query)]);

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.searchBar}>
        <SearchForm compact initialValues={{ destination, checkIn, checkOut, guests: urlGuests ? Number(urlGuests) : 2 }} />
      </div>

      <div className={styles.layout}>
        <FilterPanel values={filters} onChange={setFilters} />

        <div className={styles.results}>
          <div className={styles.resultsHeader}>
            <h1 className={styles.title}>{destination ? `Stays in ${destination}` : "All apartments"}</h1>
            {!loading && apartments && (
              <span className={styles.count}>
                {apartments.length} {apartments.length === 1 ? "apartment" : "apartments"} found
              </span>
            )}
          </div>

          {loading && <LoadingSpinner label="Searching apartments..." />}

          {!loading && error && (
            <EmptyState title="Something went wrong" description={error} icon="⚠️" />
          )}

          {!loading && !error && apartments && apartments.length === 0 && (
            <EmptyState
              icon="🔍"
              title="No apartments match your filters"
              description="Try adjusting your destination, dates, or filters to see more results."
              action={
                <button type="button" className="btn btn-outline" onClick={() => setFilters(EMPTY_FILTERS)}>
                  Reset filters
                </button>
              }
            />
          )}

          {!loading && !error && apartments && apartments.length > 0 && (
            <div className={styles.grid}>
              {apartments.map((apartment) => (
                <ApartmentCard key={apartment.id} apartment={apartment} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
