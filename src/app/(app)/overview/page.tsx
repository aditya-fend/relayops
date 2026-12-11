import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/shared/page-header";
import { AttentionQueue } from "@/features/overview/components/attention-queue";
import { DistributionPanel } from "@/features/overview/components/distribution-panel";
import { KpiCard } from "@/features/overview/components/kpi-card";
import { getAttentionQueue, getOverviewMetrics } from "@/features/overview/queries/get-overview-metrics";
import { SYNTHETIC_SNAPSHOT_LABEL, SYNTHETIC_SNAPSHOT_TIME } from "@/features/incidents/server/synthetic-incidents";

export const metadata: Metadata = {
  title: "Overview",
};

function formatShipmentStatusLabel(status: string): string {
  return status
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function formatSeverityLabel(severity: string): string {
  return severity.charAt(0) + severity.slice(1).toLowerCase();
}

export default function OverviewPage() {
  const metrics = getOverviewMetrics();
  const attentionQueue = getAttentionQueue(5);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <PageHeader
          title="Overview"
          description="Operational snapshot of active shipments and incidents derived from synthetic demo fixtures."
        />
        <div className="rounded-xl border border-border bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
          <p>
            <span className="font-medium text-foreground">Synthetic snapshot:</span>{" "}
            {SYNTHETIC_SNAPSHOT_LABEL} (UTC). Dashboard values are fixed demo data, not live
            operational monitoring.
          </p>
          <p className="mt-1">
            SLA and overdue indicators are evaluated against the fixed snapshot time{" "}
            <span className="font-medium text-foreground tabular-nums">{SYNTHETIC_SNAPSHOT_TIME}</span>.
          </p>
        </div>
      </div>

      <section aria-labelledby="shipment-kpis-title" className="space-y-3">
        <div>
          <h2 id="shipment-kpis-title" className="text-base font-semibold text-foreground">
            Shipment overview
          </h2>
          <p className="text-sm text-muted-foreground">Counts calculated from all synthetic shipment fixtures.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <KpiCard
            label="Total shipments"
            value={metrics.totalShipments}
            description="All shipments in the synthetic dataset."
            href="/shipments"
            linkLabel="View all shipments"
          />
          <KpiCard
            label="In transit"
            value={metrics.inTransitShipments}
            description="Shipments currently moving toward destination."
            href="/shipments?status=IN_TRANSIT"
            linkLabel="View in-transit shipments"
          />
          <KpiCard
            label="Delivered"
            value={metrics.deliveredShipments}
            description="Shipments marked as delivered."
            href="/shipments?status=DELIVERED"
            linkLabel="View delivered shipments"
          />
          <KpiCard
            label="On hold"
            value={metrics.onHoldShipments}
            description="Shipments paused pending action."
            href="/shipments?status=ON_HOLD"
            linkLabel="View on-hold shipments"
          />
        </div>
      </section>

      <section aria-labelledby="incident-kpis-title" className="space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="incident-kpis-title" className="text-base font-semibold text-foreground">
              Incident overview
            </h2>
            <p className="text-sm text-muted-foreground">
              Active incidents exclude resolved and closed statuses.
            </p>
          </div>
          <Link
            href="/incidents"
            className="inline-flex text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
          >
            View all incidents
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <KpiCard
            label="Total incidents"
            value={metrics.totalIncidents}
            description="All incidents in the synthetic dataset."
            href="/incidents"
            linkLabel="View all incidents"
          />
          <KpiCard
            label="Active incidents"
            value={metrics.activeIncidents}
            description="Open, acknowledged, investigating, or pending approval."
            note="Exact subset not filterable by current URL contract."
          />
          <KpiCard
            label="Active critical"
            value={metrics.activeCriticalIncidents}
            description="Critical incidents that are still active."
            note="Exact subset not filterable by current URL contract."
          />
          <KpiCard
            label="Active overdue"
            value={metrics.activeOverdueIncidents}
            description="Active incidents with due time at or before the synthetic snapshot."
            note="Exact subset not filterable by current URL contract."
          />
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        <DistributionPanel
          title="Shipment status distribution"
          description="All shipment statuses from the full synthetic dataset. Counts sum to total shipments."
          total={metrics.totalShipments}
          rows={metrics.shipmentStatusCounts.map((item) => ({
            key: item.status,
            label: formatShipmentStatusLabel(item.status),
            count: item.count,
            href: `/shipments?status=${item.status}`,
          }))}
        />
        <DistributionPanel
          title="Incident severity distribution"
          description="All incident severities across all statuses (including resolved and closed). Counts sum to total incidents."
          total={metrics.totalIncidents}
          rows={metrics.incidentSeverityCounts.map((item) => ({
            key: item.severity,
            label: formatSeverityLabel(item.severity),
            count: item.count,
            href: `/incidents?severity=${item.severity}`,
          }))}
        />
      </div>

      <AttentionQueue items={attentionQueue} />
    </div>
  );
}
