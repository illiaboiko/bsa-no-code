import type { BookingStatus } from "../types";

const STYLE_BY_STATUS: Record<BookingStatus, string> = {
  confirmed: "badge-confirmed",
  pending: "badge-pending",
  cancelled: "badge-cancelled",
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  return <span className={`badge ${STYLE_BY_STATUS[status]}`}>{status}</span>;
}
