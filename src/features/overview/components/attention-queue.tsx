import Link from "next/link";

import { EmptyState } from "@/components/shared/empty-state";
import { IncidentSeverityBadge } from "@/features/incidents/components/incident-severity-badge";
import { IncidentStatusBadge } from "@/features/incidents/components/incident-status-badge";
import type { AttentionQueueItem } from "@/features/overview/queries/get-overview-metrics";
import { cn } from "@/lib/utils";

type AttentionQueueProps = {
  readonly items: readonly AttentionQueueItem[];
};

export function AttentionQueue({ items }: AttentionQueueProps) {
  return (
    <section className="rounded-xl border border-border bg-card p-5" aria-labelledby="attention-queue-title">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 id="attention-queue-title" className="text-base font-semibold text-foreground">
            Attention queue
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Active incidents prioritized by overdue state, severity, status urgency, and due time (synthetic snapshot).
          </p>
        </div>
        <Link
          href="/incidents"
          className="inline-flex text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
        >
          View all incidents
        </Link>
      </div>

      {items.length === 0 ? (
        <EmptyState
          className="mt-5"
          title="No active incidents need attention"
          description="All incidents are resolved or closed in the current synthetic snapshot."
        />
      ) : (
        <ul className="mt-5 divide-y divide-border rounded-lg border border-border">
          {items.map(({ incident, shipmentReference, isOverdue, slaLabel, slaTone }) => (
            <li key={incident.id} className="p-4">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/incidents/${incident.id}`}
                      className="font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
                    >
                      {incident.reference}
                    </Link>
                    <IncidentSeverityBadge severity={incident.severity} />
                    <IncidentStatusBadge status={incident.status} />
                    {isOverdue ? (
                      <span className="inline-flex items-center rounded-full border border-destructive/20 bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">
                        Overdue
                      </span>
                    ) : null}
                  </div>
                  <p className="text-sm text-foreground">{incident.summary}</p>
                  <p className="text-sm text-muted-foreground">
                    Shipment:{" "}
                    <span className="font-medium text-foreground">
                      {shipmentReference ?? "No linked shipment"}
                    </span>
                  </p>
                </div>

                <div className="shrink-0 text-sm lg:text-right">
                  <p className="font-medium text-muted-foreground">SLA</p>
                  <p
                    className={cn(
                      "mt-1 font-medium",
                      slaTone === "critical" ? "text-destructive" : "text-foreground",
                    )}
                  >
                    {slaLabel}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
