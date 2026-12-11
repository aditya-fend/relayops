import { PageHeader } from "@/components/shared/page-header";
import { IncidentSeverityBadge } from "@/features/incidents/components/incident-severity-badge";
import { IncidentWorkflowPanel } from "@/features/incidents/components/incident-workflow-panel";
import { formatDateTime } from "@/lib/format";
import { getSlaPresentation } from "@/features/incidents/queries/list-incidents";
import type { Incident } from "@/features/incidents/types/incident";

export function IncidentDetail({ incident }: { incident: Incident }) {
  const sla = getSlaPresentation(incident.dueAt);
  const typeLabel = incident.type.replace(/_/g, " ");
  const ownerLabel = incident.ownerId ? "Assigned" : "Unassigned";
  const shipmentDisplay = incident.shipmentId ? (
    <a
      href={`/shipments/${incident.shipmentId}`}
      className="text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
    >
      {incident.shipmentId}
    </a>
  ) : (
    "—"
  );
  const triggerEventDisplay = incident.triggerEventId ? (
    <code className="font-mono text-sm">{incident.triggerEventId}</code>
  ) : (
    "—"
  );

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      {/* Header */}
      <div>
        <PageHeader title={incident.reference} description={typeLabel} />
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <IncidentSeverityBadge severity={incident.severity} />
          <span className="text-sm text-muted-foreground">Owner:</span>
          <span className="font-medium text-foreground">{ownerLabel}</span>
        </div>
      </div>

      {/* Summary */}
      <div className="rounded-xl border border-border bg-card p-4 md:p-6">
        <dl className="flex flex-col gap-4">
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Summary</dt>
            <dd className="mt-1 text-foreground">{incident.summary}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Detected (UTC)</dt>
            <dd className="mt-1 text-foreground tabular-nums">
              <time dateTime={incident.createdAt}>{formatDateTime(incident.createdAt)}</time>
            </dd>
          </div>
        </dl>
      </div>

      {/* Workflow (client component, local synthetic demo state) */}
      <IncidentWorkflowPanel incident={incident} />

      {/* Details grid */}
      <div className="rounded-xl border border-border bg-card p-4 md:p-6">
        <dl className="grid gap-x-4 gap-y-3 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Incident ID</dt>
            <dd className="mt-1 text-foreground font-mono tabular-nums">{incident.id}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Type</dt>
            <dd className="mt-1 text-foreground">{typeLabel}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Severity</dt>
            <dd className="mt-1 text-foreground">
              <IncidentSeverityBadge severity={incident.severity} />
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Shipment</dt>
            <dd className="mt-1 text-foreground">{shipmentDisplay}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Trigger event</dt>
            <dd className="mt-1 text-foreground">{triggerEventDisplay}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Owner</dt>
            <dd className="mt-1 text-foreground">{ownerLabel}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Due / SLA</dt>
            <dd className="mt-1 text-foreground font-medium">{sla.label}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Created (UTC)</dt>
            <dd className="mt-1 text-foreground tabular-nums">
              <time dateTime={incident.createdAt}>{formatDateTime(incident.createdAt)}</time>
            </dd>
          </div>
        </dl>
      </div>

      {/* Evidence placeholder */}
      <p className="text-sm text-muted-foreground">
        Evidence timeline, sensor readings, and policy matches will appear here when the
        evidence data layer is connected.
      </p>
    </div>
  );
}