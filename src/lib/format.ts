/**
 * Deterministic absolute date-time formatting.
 *
 * The locale and timezone are fixed so server-rendered output stays stable
 * across builds and identical on every client, regardless of the viewer's
 * local timezone. Relative time is intentionally not provided: the shipment
 * snapshot is static and would drift.
 */
const dateTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "UTC",
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

/**
 * Formats an ISO timestamp as e.g. `11 Dec 2026, 07:45`. The value is always
 * UTC; surrounding UI labels state the timezone explicitly.
 */
export function formatDateTime(isoTimestamp: string): string {
  return dateTimeFormatter.format(new Date(isoTimestamp));
}
