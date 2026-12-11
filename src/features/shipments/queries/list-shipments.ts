import { syntheticShipments } from "@/features/shipments/server/synthetic-shipments";
import type {
  Shipment,
  ShipmentRoute,
  ShipmentStatus,
} from "@/features/shipments/types/shipment";

export type ShipmentSortField = "eta" | "reference" | "status";
export type SortOrder = "asc" | "desc";

export type ShipmentQueryParams = {
  readonly q: string;
  readonly status: ShipmentStatus | "";
  readonly route: string;
  readonly sort: ShipmentSortField;
  readonly order: SortOrder;
};

export type ShipmentRouteOption = {
  readonly value: string;
  readonly label: string;
};

export type ShipmentListResult = {
  readonly items: readonly Shipment[];
  readonly total: number;
};

export const DEFAULT_SHIPMENT_QUERY_PARAMS: ShipmentQueryParams = {
  q: "",
  status: "",
  route: "",
  sort: "eta",
  order: "asc",
};

const VALID_STATUSES: ReadonlySet<string> = new Set<ShipmentStatus>([
  "PLANNED",
  "IN_TRANSIT",
  "ARRIVED",
  "DELIVERED",
  "ON_HOLD",
  "CANCELLED",
]);

const STATUS_ORDER: Record<ShipmentStatus, number> = {
  PLANNED: 0,
  IN_TRANSIT: 1,
  ARRIVED: 2,
  DELIVERED: 3,
  ON_HOLD: 4,
  CANCELLED: 5,
};

const VALID_SORT_FIELDS: ReadonlySet<string> = new Set<ShipmentSortField>([
  "eta",
  "reference",
  "status",
]);

export function encodeRouteValue(route: ShipmentRoute): string {
  return `${route.origin}|${route.destination}`;
}

/**
 * Derives unique, alphabetically sorted route options from a shipment list.
 */
export function getRouteOptions(
  items: readonly Shipment[],
): readonly ShipmentRouteOption[] {
  const seen = new Map<string, ShipmentRouteOption>();

  for (const shipment of items) {
    const value = encodeRouteValue(shipment.route);
    if (!seen.has(value)) {
      seen.set(value, {
        value,
        label: `${shipment.route.origin} → ${shipment.route.destination}`,
      });
    }
  }

  return [...seen.values()].sort((a, b) => a.label.localeCompare(b.label));
}

/**
 * Parses URLSearchParams into a normalized ShipmentQueryParams object.
 * - Duplicate params: uses the first value (standard `URLSearchParams.get`).
 * - Invalid status/sort/order: falls back to defaults.
 * - Unknown route (when `validRoutes` is provided): falls back to "".
 */
export function parseShipmentQueryParams(
  searchParams: Pick<URLSearchParams, "get">,
  validRoutes?: ReadonlySet<string>,
): ShipmentQueryParams {
  const rawQ = searchParams.get("q") ?? "";
  const q = rawQ.trim();

  const rawStatus = searchParams.get("status") ?? "";
  const status = VALID_STATUSES.has(rawStatus)
    ? (rawStatus as ShipmentStatus)
    : "";

  const rawRoute = searchParams.get("route") ?? "";
  const route =
    rawRoute && (!validRoutes || validRoutes.has(rawRoute)) ? rawRoute : "";

  const rawSort = searchParams.get("sort") ?? "";
  const sort = VALID_SORT_FIELDS.has(rawSort)
    ? (rawSort as ShipmentSortField)
    : DEFAULT_SHIPMENT_QUERY_PARAMS.sort;

  const rawOrder = searchParams.get("order") ?? "";
  const order: SortOrder =
    rawOrder === "desc" ? "desc" : DEFAULT_SHIPMENT_QUERY_PARAMS.order;

  return { q, status, route, sort, order };
}

/**
 * Filters and sorts shipments without mutating the input array.
 * Descending order reverses only the primary comparison; tie-breakers
 * remain ascending for deterministic results.
 */
export function filterAndSortShipments(
  items: readonly Shipment[],
  params: ShipmentQueryParams,
): readonly Shipment[] {
  const query = params.q.trim().toLowerCase();

  const filtered = items.filter((shipment) => {
    if (params.status && shipment.status !== params.status) {
      return false;
    }

    if (params.route && encodeRouteValue(shipment.route) !== params.route) {
      return false;
    }

    if (query) {
      const haystack = [
        shipment.reference,
        shipment.productLabel,
        shipment.route.origin,
        shipment.route.destination,
      ];
      const matches = haystack.some((field) =>
        field.toLowerCase().includes(query),
      );
      if (!matches) return false;
    }

    return true;
  });

  const direction = params.order === "desc" ? -1 : 1;

  return [...filtered].sort((a, b) => {
    if (params.sort === "eta") {
      const primary =
        Date.parse(a.estimatedArrivalAt) - Date.parse(b.estimatedArrivalAt);
      if (primary !== 0) return primary * direction;
      return a.reference.localeCompare(b.reference);
    }

    if (params.sort === "reference") {
      const primary = a.reference.localeCompare(b.reference);
      if (primary !== 0) return primary * direction;
      return a.id.localeCompare(b.id);
    }

    // params.sort === "status"
    const primary = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
    if (primary !== 0) return primary * direction;

    const etaTie =
      Date.parse(a.estimatedArrivalAt) - Date.parse(b.estimatedArrivalAt);
    if (etaTie !== 0) return etaTie;

    return a.reference.localeCompare(b.reference);
  });
}

/**
 * Reads the shipment list for the current snapshot.
 *
 * Today this reads the synthetic fixture. When a real data source is
 * introduced, only this function changes: the returned projection stays the
 * same, so page and table components do not need to be rewritten.
 */
export function listShipments(): ShipmentListResult {
  const items = filterAndSortShipments(
    syntheticShipments,
    DEFAULT_SHIPMENT_QUERY_PARAMS,
  );

  return { items, total: items.length };
}

/**
 * Retrieves a single shipment by its ID from the synthetic fixture.
 * Returns null if no shipment matches the given ID.
 */
export function getShipmentById(id: string): Shipment | null {
  const shipment = syntheticShipments.find((s) => s.id === id);
  return shipment ?? null;
}

const VALID_RETURN_TO_STATUSES: ReadonlySet<string> = new Set([
  "PLANNED",
  "IN_TRANSIT",
  "ARRIVED",
  "DELIVERED",
  "ON_HOLD",
  "CANCELLED",
]);

const VALID_RETURN_TO_SORT_FIELDS: ReadonlySet<string> = new Set([
  "eta",
  "reference",
  "status",
]);

const VALID_RETURN_TO_ORDERS: ReadonlySet<string> = new Set(["asc", "desc"]);

const ALLOWED_RETURN_TO_PARAMS: ReadonlySet<string> = new Set([
  "q",
  "status",
  "route",
  "sort",
  "order",
]);

/**
 * Validates and sanitizes a `returnTo` query parameter.
 *
 * Only accepts a same-origin relative URL targeting `/shipments` with
 * an allowlist of known list parameters. All other inputs fall back to
 * the clean list URL `/shipments`.
 */
export function validateReturnTo(
  raw: string | string[] | undefined | null,
): string {
  // Reject array input (duplicate returnTo parameters)
  if (Array.isArray(raw)) return "/shipments";

  // Handle empty / missing
  if (!raw || typeof raw !== "string") return "/shipments";

  // Bound input length
  if (raw.length > 2048) return "/shipments";

  // Must be a relative path starting with /shipments
  if (!raw.startsWith("/shipments")) return "/shipments";

  // Reject protocol-relative (//evil.com) and absolute (https://) URLs
  if (raw.startsWith("//") || raw.match(/^[a-z][a-z0-9+.-]*:/i)) {
    return "/shipments";
  }

  // Explicit malformed percent-encoding validation
  try {
    decodeURIComponent(raw);
  } catch {
    return "/shipments";
  }

  // Parse and allowlist-filter
  try {
    const url = new URL(raw, "http://localhost");

    // Origin must be the local base (defense against edge cases)
    if (url.origin !== "http://localhost") return "/shipments";

    // Pathname must be exactly /shipments (no trailing segments)
    if (url.pathname !== "/shipments") return "/shipments";

    // Reject credentials
    if (url.username || url.password) return "/shipments";

    const cleaned = new URLSearchParams();
    const seen = new Set<string>();

    for (const [key, value] of url.searchParams.entries()) {
      // First-occurrence-wins: skip if we've already processed this key (valid or invalid)
      if (seen.has(key)) continue;

      // Mark as seen immediately — first occurrence decides, no fall-through
      seen.add(key);

      // Skip unknown parameters entirely
      if (!ALLOWED_RETURN_TO_PARAMS.has(key)) continue;

      // Per-parameter validation with separate normalizedValue variable
      let normalizedValue: string;

      switch (key) {
        case "status": {
          if (!VALID_RETURN_TO_STATUSES.has(value)) continue;
          normalizedValue = value;
          break;
        }
        case "sort": {
          if (!VALID_RETURN_TO_SORT_FIELDS.has(value)) continue;
          normalizedValue = value;
          break;
        }
        case "order": {
          if (!VALID_RETURN_TO_ORDERS.has(value)) continue;
          normalizedValue = value;
          break;
        }
        case "q": {
          normalizedValue = value.length > 500 ? value.slice(0, 500) : value;
          break;
        }
        case "route": {
          // Route is validated by the list page at runtime; preserve as-is
          normalizedValue = value;
          break;
        }
        default: {
          // Defensive fallback — allowlist check above already rejects unknown keys
          continue;
        }
      }

      cleaned.set(key, normalizedValue);
    }

    const search = cleaned.toString();
    return search ? `/shipments?${search}` : "/shipments";
  } catch {
    // Any unexpected parsing failure → safe default
    return "/shipments";
  }
}
