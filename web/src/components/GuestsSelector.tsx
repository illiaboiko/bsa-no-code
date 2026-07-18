import { useEffect, useRef, useState } from "react";
import styles from "./GuestsSelector.module.css";

interface GuestsSelectorProps {
  value: number;
  onChange: (value: number) => void;
  max?: number;
}

export function GuestsSelector({ value, onChange, max = 16 }: GuestsSelectorProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <span className={styles.label}>Guests</span>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="true"
      >
        {value} {value === 1 ? "guest" : "guests"}
      </button>

      {open && (
        <div className={styles.popover} role="dialog" aria-label="Select number of guests">
          <span className={styles.popoverLabel}>Guests</span>
          <div className={styles.stepper}>
            <button
              type="button"
              className={styles.stepperBtn}
              onClick={() => onChange(Math.max(1, value - 1))}
              disabled={value <= 1}
              aria-label="Decrease guests"
            >
              −
            </button>
            <span className={styles.stepperValue}>{value}</span>
            <button
              type="button"
              className={styles.stepperBtn}
              onClick={() => onChange(Math.min(max, value + 1))}
              disabled={value >= max}
              aria-label="Increase guests"
            >
              +
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
