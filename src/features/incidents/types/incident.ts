/**
 * Incident domain types.
 *
 * These mirror the incident fields defined in `docs/DOMAIN_MODEL_AND_ERD.md`.
 * Presentation concerns (labels, badge tones, formatting) deliberately live
 * outside this module.
 */

export type IncidentSeverity =
  | "LOW"
  | "MEDIUM"
  | "HIGH"
  | "CRITICAL";

export type IncidentStatus =
  | "OPEN"
  | "ACKNOWLEDGED"
  | "INVESTIGATING"
  | "PENDING_APPROVAL"
  | "RESOLVED"
  | "CLOSED";

export type IncidentType =
  | "TEMPERATURE_EXCURSION"
  | "DELAY"
  | "DOCUMENTATION_GAP"
  | "VEHICLE_ISSUE"
  | "SENSOR_MALFUNCTION"
  | "CUSTOMS_HOLD";

export type Incident = {
  readonly id: string;
  readonly organizationId: string;
  readonly shipmentId: string | null;
  readonly reference: string;
  readonly type: IncidentType;
  readonly severity: IncidentSeverity;
  readonly status: IncidentStatus;
  readonly summary: string;
  readonly triggerEventId: string | null;
  readonly ownerId: string | null;
  /** ISO 8601 timestamp in UTC. */
  readonly dueAt: string | null;
  /** ISO 8601 timestamp in UTC. */
  readonly createdAt: string;
  /** ISO 8601 timestamp in UTC. */
  readonly updatedAt: string;
  /** ISO 8601 timestamp in UTC. */
  readonly resolvedAt: string | null;
};

export type IncidentListResult = {
  readonly items: readonly Incident[];
  readonly total: number;
};