import { getSlaPresentation, SYNTHETIC_NOW } from "@/features/incidents/queries/list-incidents";
import { syntheticIncidents } from "@/features/incidents/server/synthetic-incidents";
import { syntheticShipments } from "@/features/shipments/server/synthetic-shipments";
import type { Incident, IncidentSeverity, IncidentStatus } from "@/features/incidents/types/incident";
import type { ShipmentStatus } from "@/features/shipments/types/shipment";

export type ShipmentStatusCount = {
  readonly status: ShipmentStatus;
  readonly count: number;
};

export type IncidentSeverityCount = {
  readonly severity: IncidentSeverity;
  readonly count: number;
};

export type OverviewMetrics = {
  readonly totalShipments: number;
  readonly inTransitShipments: number;
  readonly deliveredShipments: number;
  readonly onHoldShipments: number;
  readonly totalIncidents: number;
  readonly activeIncidents: number;
  readonly activeCriticalIncidents: number;
  readonly activeOverdueIncidents: number;
  readonly shipmentStatusCounts: readonly ShipmentStatusCount[];
  readonly incidentSeverityCounts: readonly IncidentSeverityCount[];
};

export type AttentionQueueItem = {
  readonly incident: Incident;
  readonly shipmentReference: string | null;
  readonly isOverdue: boolean;
  readonly slaLabel: string;
  readonly slaTone: "critical" | "warning" | "success" | "info" | "neutral";
};

const SHIPMENT_STATUSES: readonly ShipmentStatus[] = [
  "PLANNED",
  "IN_TRANSIT",
  "ARRIVED",
  "DELIVERED",
  "ON_HOLD",
  "CANCELLED",
];

const INCIDENT_SEVERITIES: readonly IncidentSeverity[] = [
  "CRITICAL",
  "HIGH",
  "MEDIUM",
  "LOW",
];

const ACTIVE_INCIDENT_STATUSES: ReadonlySet<IncidentStatus> = new Set([
  "OPEN",
  "ACKNOWLEDGED",
  "INVESTIGATING",
  "PENDING_APPROVAL",
]);

const SEVERITY_RANK: Record<IncidentSeverity, number> = {
  CRITICAL: 0,
  HIGH: 1,
  MEDIUM: 2,
  LOW: 3,
};

const STATUS_URGENCY_RANK: Record<IncidentStatus, number> = {
  OPEN: 0,
  ACKNOWLEDGED: 1,
  INVESTIGATING: 2,
  PENDING_APPROVAL: 3,
  RESOLVED: 4,
  CLOSED: 5,
};

export function isActiveIncident(status: IncidentStatus): boolean {
  return ACTIVE_INCIDENT_STATUSES.has(status);
}

function getValidDueTime(dueAt: string | null): number | null {
  if (!dueAt) return null;
  const time = Date.parse(dueAt);
  return Number.isNaN(time) ? null : time;
}

export function isOverdueIncident(incident: Incident): boolean {
  if (!isActiveIncident(incident.status)) return false;
  const dueTime = getValidDueTime(incident.dueAt);
  if (dueTime === null) return false;
  return dueTime <= SYNTHETIC_NOW.getTime();
}

export function getOverviewMetrics(): OverviewMetrics {
  const shipmentStatusCounts = SHIPMENT_STATUSES.map((status) => ({
    status,
    count: syntheticShipments.filter((shipment) => shipment.status === status).length,
  }));

  const incidentSeverityCounts = INCIDENT_SEVERITIES.map((severity) => ({
    severity,
    count: syntheticIncidents.filter((incident) => incident.severity === severity).length,
  }));

  const activeIncidents = syntheticIncidents.filter((incident) =>
    isActiveIncident(incident.status),
  );

  return {
    totalShipments: syntheticShipments.length,
    inTransitShipments: shipmentStatusCounts.find((item) => item.status === "IN_TRANSIT")?.count ?? 0,
    deliveredShipments: shipmentStatusCounts.find((item) => item.status === "DELIVERED")?.count ?? 0,
    onHoldShipments: shipmentStatusCounts.find((item) => item.status === "ON_HOLD")?.count ?? 0,
    totalIncidents: syntheticIncidents.length,
    activeIncidents: activeIncidents.length,
    activeCriticalIncidents: activeIncidents.filter(
      (incident) => incident.severity === "CRITICAL",
    ).length,
    activeOverdueIncidents: activeIncidents.filter((incident) => isOverdueIncident(incident)).length,
    shipmentStatusCounts,
    incidentSeverityCounts,
  };
}

export function getAttentionQueue(limit = 5): readonly AttentionQueueItem[] {
  return syntheticIncidents
    .filter((incident) => isActiveIncident(incident.status))
    .map((incident) => {
      const sla = getSlaPresentation(incident.dueAt);
      const shipment = incident.shipmentId
        ? syntheticShipments.find((item) => item.id === incident.shipmentId)
        : undefined;
      return {
        incident,
        shipmentReference: shipment?.reference ?? incident.shipmentId ?? null,
        isOverdue: isOverdueIncident(incident),
        slaLabel: sla.label,
        slaTone: sla.tone,
      };
    })
    .sort((a, b) => {
      if (a.isOverdue !== b.isOverdue) return a.isOverdue ? -1 : 1;

      const severityDiff = SEVERITY_RANK[a.incident.severity] - SEVERITY_RANK[b.incident.severity];
      if (severityDiff !== 0) return severityDiff;

      const statusDiff =
        STATUS_URGENCY_RANK[a.incident.status] - STATUS_URGENCY_RANK[b.incident.status];
      if (statusDiff !== 0) return statusDiff;

      const aDue = getValidDueTime(a.incident.dueAt);
      const bDue = getValidDueTime(b.incident.dueAt);
      if (aDue !== null && bDue !== null && aDue !== bDue) return aDue - bDue;
      if (aDue !== null && bDue === null) return -1;
      if (aDue === null && bDue !== null) return 1;

      const createdDiff = Date.parse(a.incident.createdAt) - Date.parse(b.incident.createdAt);
      if (createdDiff !== 0) return createdDiff;

      return a.incident.reference.localeCompare(b.incident.reference);
    })
    .slice(0, limit);
}
