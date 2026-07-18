import styles from "./FilterPanel.module.css";

export interface FilterValues {
  minPrice: string;
  maxPrice: string;
  guests: string;
  minRating: string;
  type: string;
}

export const EMPTY_FILTERS: FilterValues = {
  minPrice: "",
  maxPrice: "",
  guests: "",
  minRating: "",
  type: "",
};

const APARTMENT_TYPES = ["Apartment", "Studio", "Villa", "Loft"];
const RATING_OPTIONS = [
  { value: "", label: "Any rating" },
  { value: "4", label: "4.0 & up" },
  { value: "4.5", label: "4.5 & up" },
  { value: "4.8", label: "4.8 & up" },
];

interface FilterPanelProps {
  values: FilterValues;
  onChange: (values: FilterValues) => void;
}

export function FilterPanel({ values, onChange }: FilterPanelProps) {
  function update<K extends keyof FilterValues>(key: K, value: FilterValues[K]) {
    onChange({ ...values, [key]: value });
  }

  const hasActiveFilters = Object.values(values).some((value) => value !== "");

  return (
    <aside className={styles.panel} aria-label="Filters">
      <div className={styles.header}>
        <h2 className={styles.title}>Filters</h2>
        {hasActiveFilters && (
          <button type="button" className={styles.reset} onClick={() => onChange(EMPTY_FILTERS)}>
            Reset
          </button>
        )}
      </div>

      <div className={`field ${styles.field}`}>
        <label htmlFor="filter-min-price">Min price / night</label>
        <input
          id="filter-min-price"
          type="number"
          min={0}
          placeholder="$0"
          value={values.minPrice}
          onChange={(event) => update("minPrice", event.target.value)}
        />
      </div>

      <div className={`field ${styles.field}`}>
        <label htmlFor="filter-max-price">Max price / night</label>
        <input
          id="filter-max-price"
          type="number"
          min={0}
          placeholder="Any"
          value={values.maxPrice}
          onChange={(event) => update("maxPrice", event.target.value)}
        />
      </div>

      <div className={`field ${styles.field}`}>
        <label htmlFor="filter-guests">Guests</label>
        <input
          id="filter-guests"
          type="number"
          min={1}
          placeholder="Any"
          value={values.guests}
          onChange={(event) => update("guests", event.target.value)}
        />
      </div>

      <div className={`field ${styles.field}`}>
        <label htmlFor="filter-rating">Rating</label>
        <select id="filter-rating" value={values.minRating} onChange={(event) => update("minRating", event.target.value)}>
          {RATING_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className={`field ${styles.field}`}>
        <label htmlFor="filter-type">Apartment type</label>
        <select id="filter-type" value={values.type} onChange={(event) => update("type", event.target.value)}>
          <option value="">All types</option>
          {APARTMENT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>
    </aside>
  );
}
