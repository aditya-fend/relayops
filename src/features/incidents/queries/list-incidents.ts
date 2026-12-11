import { syntheticIncidents, SYNTHETIC_SNAPSHOT_TIME } from "@/features/incidents/server/synthetic-incidents";
import type {
  Incident,
  IncidentSeverity,
  IncidentStatus,
  IncidentListResult,
} from "@/features/incidents/types/incident";
import { formatDateTime } from "@/lib/format";

export type IncidentSortField =
  | "reference"
  | "severity"
  | "type"
  | "shipment"
  | "status"
  | "age"
  | "dueAt";

export type SortOrder = "asc" | "desc";

export type IncidentQueryParams = {
  readonly q: string;
  readonly severity: IncidentSeverity | "";
  readonly status: IncidentStatus | "";
  readonly type: string;
  readonly sort: IncidentSortField;
  readonly order: SortOrder;
};

export type IncidentRouteOption = {
  readonly value: string;
  readonly label: string;
};

export const DEFAULT_INCIDENT_QUERY_PARAMS: IncidentQueryParams = {
  q: "",
  severity: "",
  status: "",
  type: "",
  sort: "dueAt",
  order: "asc",
};

const VALID_SEVERITIES: ReadonlySet<string> = new Set<IncidentSeverity>([
  "LOW",
  "MEDIUM",
  "HIGH",
  "CRITICAL",
]);

const VALID_STATUSES: ReadonlySet<string> = new Set<IncidentStatus>([
  "OPEN",
  "ACKNOWLEDGED",
  "INVESTIGATING",
  "PENDING_APPROVAL",
  "RESOLVED",
  "CLOSED",
]);

const SEVERITY_ORDER: Record<IncidentSeverity, number> = {
  CRITICAL: 0,
  HIGH: 1,
  MEDIUM: 2,
  LOW: 3,
};

const STATUS_ORDER: Record<IncidentStatus, number> = {
  OPEN: 0,
  ACKNOWLEDGED: 1,
  INVESTIGATING: 2,
  PENDING_APPROVAL: 3,
  RESOLVED: 4,
  CLOSED: 5,
};

const VALID_SORT_FIELDS: ReadonlySet<string> = new Set<IncidentSortField>([
  "reference",
  "severity",
  "type",
  "shipment",
  "status",
  "age",
  "dueAt",
]);

/**
 * The canonical synthetic snapshot time used for SLA evaluation.
 * All SLA states are computed against this fixed moment, not the viewer's current time.
 * This ensures deterministic, reproducible rendering for the portfolio demo.
 */
export const SYNTHETIC_NOW = new Date(SYNTHETIC_SNAPSHOT_TIME);

/**
 * SLA presentation result for an incident.
 */
export type SlaPresentation = {
  readonly label: string;
  readonly tone: "critical" | "warning" | "success" | "info" | "neutral";
};

/**
 * Computes the SLA presentation for a given due date against the synthetic snapshot.
 *
 * @param dueAt - ISO 8601 UTC timestamp or null
 * @returns Presentation label and semantic tone
 */
export function getSlaPresentation(dueAt: string | null): SlaPresentation {
  if (!dueAt) {
    return { label: "No SLA", tone: "neutral" };
  }

  const dueTime = Date.parse(dueAt);
  if (Number.isNaN(dueTime)) {
    return { label: "Invalid date", tone: "neutral" };
  }

  if (dueTime <= SYNTHETIC_NOW.getTime()) {
    return { label: "Overdue", tone: "critical" };
  }

  return { label: `Due ${formatDateTime(dueAt)}`, tone: "neutral" };
}

/**
 * Parses URLSearchParams into a normalized IncidentQueryParams object.
 * - Duplicate params: uses the first value (standard `URLSearchParams.get`).
 * - Invalid severity/status/sort/order: falls back to defaults.
 */
export function parseIncidentQueryParams(
  searchParams: Pick<URLSearchParams, "get">,
): IncidentQueryParams {
  const rawQ = searchParams.get("q") ?? "";
  const q = rawQ.trim();

  const rawSeverity = searchParams.get("severity") ?? "";
  const severity = VALID_SEVERITIES.has(rawSeverity)
    ? (rawSeverity as IncidentSeverity)
    : "";

  const rawStatus = searchParams.get("status") ?? "";
  const status = VALID_STATUSES.has(rawStatus)
    ? (rawStatus as IncidentStatus)
    : "";

  const type = searchParams.get("type") ?? "";

  const rawSort = searchParams.get("sort") ?? "";
  const sort = VALID_SORT_FIELDS.has(rawSort)
    ? (rawSort as IncidentSortField)
    : DEFAULT_INCIDENT_QUERY_PARAMS.sort;

  const rawOrder = searchParams.get("order") ?? "";
  const order: SortOrder =
    rawOrder === "desc" ? "desc" : DEFAULT_INCIDENT_QUERY_PARAMS.order;

  return { q, severity, status, type, sort, order };
}

/**
 * Derives unique, alphabetically sorted incident type options from an incident list.
 */
export function getIncidentTypeOptions(
  items: readonly Incident[],
): readonly IncidentRouteOption[] {
  const seen = new Map<string, IncidentRouteOption>();

  for (const incident of items) {
    const value = incident.type;
    if (!seen.has(value)) {
      seen.set(value, {
        value,
        label: incident.type.replace(/_/g, " "),
      });
    }
  }

  return [...seen.values()].sort((a, b) => a.label.localeCompare(b.label));
}

/**
 * Filters and sorts incidents without mutating the input array.
 * Descending order reverses only the primary comparison; tie-breakers
 * remain ascending for deterministic results.
 */
export function filterAndSortIncidents(
  items: readonly Incident[],
  params: IncidentQueryParams,
): readonly Incident[] {
  const query = params.q.trim().toLowerCase();

  const filtered = items.filter((incident) => {
    if (params.severity && incident.severity !== params.severity) {
      return false;
    }

    if (params.status && incident.status !== params.status) {
      return false;
    }

    if (params.type && !incident.type.toLowerCase().includes(params.type.toLowerCase())) {
      return false;
    }

    if (query) {
      const haystack = [
        incident.reference,
        incident.type,
        incident.summary,
        incident.shipmentId ?? "",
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
    if (params.sort === "reference") {
      const primary = a.reference.localeCompare(b.reference);
      if (primary !== 0) return primary * direction;
      return a.id.localeCompare(b.id);
    }

    if (params.sort === "severity") {
      const primary = SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity];
      if (primary !== 0) return primary * direction;
      const createdTie =
        Date.parse(a.createdAt) - Date.parse(b.createdAt);
      if (createdTie !== 0) return createdTie;
      return a.reference.localeCompare(b.reference);
    }

    if (params.sort === "type") {
      const primary = a.type.localeCompare(b.type);
      if (primary !== 0) return primary * direction;
      return a.reference.localeCompare(b.reference);
    }

    if (params.sort === "shipment") {
      const aShipment = a.shipmentId ?? "";
      const bShipment = b.shipmentId ?? "";
      const primary = aShipment.localeCompare(bShipment);
      if (primary !== 0) return primary * direction;
      return a.reference.localeCompare(b.reference);
    }

    if (params.sort === "status") {
      const primary = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
      if (primary !== 0) return primary * direction;
      const createdTie =
        Date.parse(a.createdAt) - Date.parse(b.createdAt);
      if (createdTie !== 0) return createdTie;
      return a.reference.localeCompare(b.reference);
    }

    if (params.sort === "age") {
      const primary = Date.parse(a.createdAt) - Date.parse(b.createdAt);
      if (primary !== 0) return primary * direction;
      return a.reference.localeCompare(b.reference);
    }

    // params.sort === "dueAt"
    const aDue = a.dueAt ? Date.parse(a.dueAt) : Infinity;
    const bDue = b.dueAt ? Date.parse(b.dueAt) : Infinity;
    const primary = aDue - bDue;
    if (primary !== 0) return primary * direction;
    return a.reference.localeCompare(b.reference);
  });
}

/**
 * Reads the incident list for the current snapshot.
 *
 * Today this reads the synthetic fixture. When a real data source is
 * introduced, only this function changes: the returned projection stays the
 * same, so page and table components do not need to be rewritten.
 */
export function listIncidents(): IncidentListResult {
  const items = filterAndSortIncidents(
    syntheticIncidents,
    DEFAULT_INCIDENT_QUERY_PARAMS,
  );

  return { items, total: items.length };
}

/**
 * Retrieves a single incident by its ID from the synthetic fixture.
 * Returns null if no incident matches the given ID.
 */
export function getIncidentById(id: string): Incident | null {
  const incident = syntheticIncidents.find((i) => i.id === id);
  return incident ?? null;
}

const ALLOWED_INCIDENT_RETURN_TO_PARAMS: ReadonlySet<string> = new Set([
  "q",
  "severity",
  "status",
  "type",
  "sort",
  "order",
]);

const VALID_INCIDENT_SEVERITIES: ReadonlySet<string> = new Set<IncidentSeverity>([
  "LOW",
  "MEDIUM",
  "HIGH",
  "CRITICAL",
]);

const VALID_INCIDENT_STATUSES: ReadonlySet<string> = new Set<IncidentStatus>([
  "OPEN",
  "ACKNOWLEDGED",
  "INVESTIGATING",
  "PENDING_APPROVAL",
  "RESOLVED",
  "CLOSED",
]);

const VALID_INCIDENT_SORT_FIELDS: ReadonlySet<string> = new Set<IncidentSortField>([
  "reference",
  "severity",
  "type",
  "shipment",
  "status",
  "age",
  "dueAt",
]);

const VALID_INCIDENT_ORDERS: ReadonlySet<string> = new Set<SortOrder>([
  "asc",
  "desc",
]);

/**
 * Allowed status transitions for the synthetic demo workflow.
 * This is a provisional frontend-only map; it is not server-enforced.
 */
export const ALLOWED_INCIDENT_TRANSITIONS: Record<
  IncidentStatus,
  readonly IncidentStatus[]
> = {
  OPEN: ["ACKNOWLEDGED", "INVESTIGATING"],
  ACKNOWLEDGED: ["INVESTIGATING", "OPEN"],
  INVESTIGATING: ["RESOLVED", "OPEN"],
  PENDING_APPROVAL: ["INVESTIGATING"],
  RESOLVED: ["INVESTIGATING", "CLOSED"],
  CLOSED: [],
};

export function getAllowedIncidentTransitions(
  status: IncidentStatus,
): readonly IncidentStatus[] {
  return ALLOWED_INCIDENT_TRANSITIONS[status];
}

export function isAllowedIncidentTransition(
  from: IncidentStatus,
  to: IncidentStatus,
): boolean {
  return ALLOWED_INCIDENT_TRANSITIONS[from].includes(to);
}

/**
 * Validates and sanitizes a `returnTo` query parameter for the incident list.
 *
 * Only accepts a same-origin relative URL targeting `/incidents` with
 * an allowlist of known list parameters. All other inputs fall back to
 * the clean list URL `/incidents`.
 */
export function validateIncidentReturnTo(
  raw: string | string[] | undefined | null,
): string {
  // Reject array input (duplicate returnTo parameters)
  if (Array.isArray(raw)) return "/incidents";

  // Handle empty / missing
  if (!raw || typeof raw !== "string") return "/incidents";

  // Bound input length
  if (raw.length > 2048) return "/incidents";

  // Must be a relative path starting with /incidents
  if (!raw.startsWith("/incidents")) return "/incidents";

  // Reject protocol-relative (//evil.com) and absolute (https://) URLs
  if (raw.startsWith("//") || raw.match(/^[a-z][a-z0-9+.-]*:/i)) {
    return "/incidents";
  }

  // Explicit malformed percent-encoding validation
  try {
    decodeURIComponent(raw);
  } catch {
    return "/incidents";
  }

  // Parse and allowlist-filter
  try {
    const url = new URL(raw, "http://localhost");

    // Origin must be the local base (defense against edge cases)
    if (url.origin !== "http://localhost") return "/incidents";

    // Pathname must be exactly /incidents (no trailing segments)
    if (url.pathname !== "/incidents") return "/incidents";

    // Reject credentials
    if (url.username || url.password) return "/incidents";

    const cleaned = new URLSearchParams();
    const seen = new Set<string>();

    for (const [key, value] of url.searchParams.entries()) {
      // First-occurrence-wins: skip if we've already processed this key (valid or invalid)
      if (seen.has(key)) continue;

      // Mark as seen immediately — first occurrence decides, no fall-through
      seen.add(key);

      // Skip unknown parameters entirely
      if (!ALLOWED_INCIDENT_RETURN_TO_PARAMS.has(key)) continue;

      // Per-parameter validation with separate normalizedValue variable
      let normalizedValue: string;

      switch (key) {
        case "severity": {
          if (!VALID_INCIDENT_SEVERITIES.has(value)) continue;
          normalizedValue = value;
          break;
        }
        case "status": {
          if (!VALID_INCIDENT_STATUSES.has(value)) continue;
          normalizedValue = value;
          break;
        }
        case "sort": {
          if (!VALID_INCIDENT_SORT_FIELDS.has(value)) continue;
          normalizedValue = value;
          break;
        }
        case "order": {
          if (!VALID_INCIDENT_ORDERS.has(value)) continue;
          normalizedValue = value;
          break;
        }
        case "q": {
          normalizedValue = value;
          break;
        }
        case "type": {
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
    return search ? `/incidents?${search}` : "/incidents";
  } catch {
    // Any unexpected parsing failure → safe default
    return "/incidents";
  }
}