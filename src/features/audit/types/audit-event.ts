/**
 * Synthetic audit timeline types (frontend demo only).
 *
 * These records are illustrative UI data for the RELAYOPS portfolio.
 * They are NOT persisted audit records and do NOT represent a real,
 * complete, or compliance-grade audit trail.
 */

export type AuditEventType =
  | "SHIPMENT_STATUS_CHANGED"
  | "INCIDENT_ACKNOWLEDGED"
  | "INCIDENT_ASSIGNED"
  | "INVESTIGATION_NOTE_ADDED"
  | "INCIDENT_STATUS_CHANGED";

export type AuditEntityType = "SHIPMENT" | "INCIDENT";

export type AuditEvent = {
  readonly id: string;
  readonly eventType: AuditEventType;
  readonly summary: string;
  readonly description: string;
  /** ISO 8601 timestamp in UTC. */
  readonly occurredAt: string;
  readonly actorLabel: "Synthetic operator" | "Demo system";
  readonly entityType: AuditEntityType;
  readonly entityId: string;
  readonly entityReference: string;
  readonly previousValue?: string;
  readonly newValue?: string;
};
