import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminApi } from "../api/admin";
import { useAdminSession } from "../hooks/useAdminSession";
import { useApi } from "../hooks/useApi";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { EmptyState } from "../components/EmptyState";
import { StatusBadge } from "../components/StatusBadge";
import { formatDateDisplay, formatPrice } from "../utils/format";
import type { BookingStatus } from "../types";
import styles from "./AdminDashboardPage.module.css";

const STATUS_OPTIONS: { value: BookingStatus | ""; label: string }[] = [
  { value: "", label: "All statuses" },
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "cancelled", label: "Cancelled" },
];

export function AdminDashboardPage() {
  const session = useAdminSession();
  const navigate = useNavigate();

  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [status, setStatus] = useState<BookingStatus | "">("");

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedSearch(searchInput.trim()), 300);
    return () => clearTimeout(timeout);
  }, [searchInput]);

  const {
    data: bookings,
    loading,
    error,
  } = useApi(() => adminApi.bookings({ search: debouncedSearch || undefined, status: status || undefined }), [
    debouncedSearch,
    status,
  ]);

  async function handleLogout() {
    await adminApi.logout();
    navigate("/admin/login", { replace: true });
  }

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <div className={`container ${styles.topbarInner}`}>
          <div className={styles.brand}>
            <img src="/logo.svg" alt="" className={styles.logo} />
            <span>StayFinder Admin</span>
          </div>
          <div className={styles.topbarRight}>
            {session?.email && <span className={styles.email}>{session.email}</span>}
            <button type="button" className="btn btn-secondary" onClick={handleLogout}>
              Log out
            </button>
          </div>
        </div>
      </header>

      <div className={`container ${styles.content}`}>
        <div className={styles.heading}>
          <h1>Bookings</h1>
          <p>Search and filter every booking submitted through StayFinder.</p>
        </div>

        <div className={styles.toolbar}>
          <div className="field">
            <label htmlFor="admin-search" className="visually-hidden">
              Search by guest or apartment name
            </label>
            <input
              id="admin-search"
              type="text"
              placeholder="Search by guest or apartment name"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="admin-status" className="visually-hidden">
              Filter by status
            </label>
            <select id="admin-status" value={status} onChange={(event) => setStatus(event.target.value as BookingStatus | "")}>
              {STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading && <LoadingSpinner label="Loading bookings..." />}

        {!loading && error && <EmptyState icon="⚠️" title="Something went wrong" description={error} />}

        {!loading && !error && bookings && bookings.length === 0 && (
          <EmptyState icon="📋" title="No bookings found" description="Try a different search term or status filter." />
        )}

        {!loading && !error && bookings && bookings.length > 0 && (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Booking #</th>
                  <th>Apartment</th>
                  <th>Guest</th>
                  <th>Check-in</th>
                  <th>Check-out</th>
                  <th>Guests</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td className={styles.mono}>{booking.bookingNumber}</td>
                    <td>{booking.apartment.name}</td>
                    <td>{booking.guestName}</td>
                    <td>{formatDateDisplay(booking.checkIn)}</td>
                    <td>{formatDateDisplay(booking.checkOut)}</td>
                    <td>{booking.guests}</td>
                    <td>{formatPrice(booking.totalPrice)}</td>
                    <td>
                      <StatusBadge status={booking.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
