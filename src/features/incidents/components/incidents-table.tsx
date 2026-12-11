"use client";

import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { IncidentSeverityBadge } from "@/features/incidents/components/incident-severity-badge";
import { IncidentStatusBadge } from "@/features/incidents/components/incident-status-badge";
import { formatDateTime } from "@/lib/format";
import type { Incident } from "@/features/incidents/types/incident";
import type { SlaPresentation } from "@/features/incidents/queries/list-incidents";

export function IncidentsTable({
  incidents,
  total,
  slaPresentations,
  hasActiveFilters = false,
  onClearFilters,
  returnTo,
}: {
  incidents: readonly Incident[];
  total: number;
  slaPresentations: readonly SlaPresentation[];
  hasActiveFilters?: boolean;
  onClearFilters?: () => void;
  returnTo: string;
}) {
  if (incidents.length === 0) {
    if (hasActiveFilters) {
      return (
        <div className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-border bg-card p-6">
          <div>
            <p className="text-sm font-medium text-foreground">
              No incidents match the current filters.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Adjust your search query, severity, status, or type selection to view
              incidents.
            </p>
          </div>
          {onClearFilters ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClearFilters}
            >
              Clear filters
            </Button>
          ) : null}
        </div>
      );
    }

    return (
      <EmptyState
        title="No incidents in this synthetic snapshot."
        description="This snapshot is fixed at build time. Records appear here when the synthetic fixture is extended."
      />
    );
  }

  return (
    <>
      {/* Desktop: semantic table. Hidden below md. */}
      <div className="hidden overflow-hidden rounded-xl border border-border bg-card md:block">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">
              Incidents in the synthetic snapshot. Columns: incident reference, type,
              severity, shipment, owner, status, age, and SLA.
            </caption>
            <thead>
              <tr className="border-b border-border bg-muted/60 text-xs tracking-wide text-muted-foreground uppercase">
                <th scope="col" className="px-3 py-2.5 font-medium">
                  Reference
                </th>
                <th scope="col" className="px-3 py-2.5 font-medium">
                  Type
                </th>
                <th scope="col" className="px-3 py-2.5 font-medium">
                  Severity
                </th>
                <th scope="col" className="px-3 py-2.5 font-medium">
                  Shipment
                </th>
                <th scope="col" className="px-3 py-2.5 font-medium">
                  Owner
                </th>
                <th scope="col" className="px-3 py-2.5 font-medium">
                  Status
                </th>
                <th scope="col" className="px-3 py-2.5 font-medium">
                  Age
                </th>
                <th scope="col" className="px-3 py-2.5 font-medium">
                  SLA
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {incidents.map((incident, index) => {
                const sla = slaPresentations[index];
                const detailHref = `/incidents/${incident.id}?returnTo=${encodeURIComponent(returnTo)}`;
                return (
                  <tr key={incident.id} className="align-top">
                    <td className="px-3 py-3 font-medium whitespace-nowrap text-foreground tabular-nums">
                      <a
                        href={detailHref}
                        className="text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
                      >
                        {incident.reference}
                      </a>
                    </td>
                    <td className="px-3 py-3 text-foreground">
                      {incident.type.replace(/_/g, " ")}
                    </td>
                    <td className="px-3 py-3">
                      <IncidentSeverityBadge severity={incident.severity} />
                    </td>
                    <td className="px-3 py-3 text-foreground">
                      {incident.shipmentId ? incident.shipmentId : "—"}
                    </td>
                    <td className="px-3 py-3 text-foreground">
                      {incident.ownerId ? "Assigned" : "Unassigned"}
                    </td>
                    <td className="px-3 py-3">
                      <IncidentStatusBadge status={incident.status} />
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap text-muted-foreground tabular-nums">
                      <time dateTime={incident.createdAt}>
                        {formatDateTime(incident.createdAt)}
                      </time>
                    </td>
                    <td className="px-3 py-3">
                      <span className="font-medium">{sla.label}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="border-t border-border px-3 py-2.5 text-xs text-muted-foreground">
          Showing {incidents.length} of {total} incidents
        </p>
      </div>

      {/* Mobile: stacked entries with every field visible. Hidden from md up. */}
      <ul className="flex flex-col gap-3 md:hidden">
        {incidents.map((incident, index) => {
          const sla = slaPresentations[index];
          return (
            <li
              key={incident.id}
              className="rounded-xl border border-border bg-card p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <span className="font-medium text-foreground tabular-nums">
                  <a
                    href={`/incidents/${incident.id}?returnTo=${encodeURIComponent(returnTo)}`}
                    className="text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
                  >
                    {incident.reference}
                  </a>
                </span>
                <div className="flex items-center gap-2">
                  <IncidentSeverityBadge severity={incident.severity} />
                  <IncidentStatusBadge status={incident.status} />
                </div>
              </div>
              <p className="mt-2 text-sm leading-snug text-foreground">
                {incident.type.replace(/_/g, " ")}
              </p>
              <p className="mt-1 text-sm leading-snug text-muted-foreground">
                {incident.summary}
              </p>
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-sm">
                <dt className="text-muted-foreground">Shipment</dt>
                <dd className="text-foreground">{incident.shipmentId ?? "—"}</dd>
                <dt className="text-muted-foreground">Owner</dt>
                <dd className="text-foreground">{incident.ownerId ? "Assigned" : "Unassigned"}</dd>
                <dt className="text-muted-foreground">Created (UTC)</dt>
                <dd className="text-foreground tabular-nums">
                  <time dateTime={incident.createdAt}>
                    {formatDateTime(incident.createdAt)}
                  </time>
                </dd>
                <dt className="text-muted-foreground">SLA</dt>
                <dd className="text-foreground font-medium">{sla.label}</dd>
              </dl>
            </li>
          );
        })}
      </ul>

      <p className="text-xs text-muted-foreground md:hidden">
        Showing {incidents.length} of {total} incidents
      </p>
    </>
  );
}