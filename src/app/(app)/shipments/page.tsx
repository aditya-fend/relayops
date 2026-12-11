import type { Metadata } from "next";
import { Suspense } from "react";

import { PageHeader } from "@/components/shared/page-header";
import { ShipmentsView } from "@/features/shipments/components/shipments-view";
import { listShipments } from "@/features/shipments/queries/list-shipments";
import { SYNTHETIC_SNAPSHOT_LABEL } from "@/features/shipments/server/synthetic-shipments";

export const metadata: Metadata = {
  title: "Shipments",
};

function ShipmentsFallback() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-4">
      <div className="rounded-xl border border-border bg-card p-4">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="space-y-2">
            <div className="h-4 w-16 rounded bg-muted" />
            <div className="h-8 w-full rounded-lg bg-muted" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-14 rounded bg-muted" />
            <div className="h-8 w-full rounded-lg bg-muted" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-12 rounded bg-muted" />
            <div className="h-8 w-full rounded-lg bg-muted" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-10 rounded bg-muted" />
            <div className="h-8 w-full rounded-lg bg-muted" />
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="border-b border-border bg-muted/30 px-4 py-3">
          <div className="grid grid-cols-4 gap-4">
            <div className="h-4 w-20 rounded bg-muted" />
            <div className="h-4 w-16 rounded bg-muted" />
            <div className="h-4 w-14 rounded bg-muted" />
            <div className="h-4 w-12 rounded bg-muted" />
          </div>
        </div>
        <div className="divide-y divide-border">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="grid grid-cols-4 gap-4 px-4 py-4">
              <div className="h-4 w-24 max-w-full rounded bg-muted" />
              <div className="h-4 w-28 max-w-full rounded bg-muted" />
              <div className="h-4 w-20 max-w-full rounded bg-muted" />
              <div className="h-4 w-16 max-w-full rounded bg-muted" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ShipmentsPage() {
  const { items, total } = listShipments();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Shipments"
        description="Temperature-sensitive shipments, their routes, and current status."
      />
      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">Synthetic snapshot</span>
        <span aria-hidden="true">·</span>
        <span>{SYNTHETIC_SNAPSHOT_LABEL}</span>
        <span aria-hidden="true">·</span>
        <span>
          {total} {total === 1 ? "shipment" : "shipments"}
        </span>
      </p>
      <Suspense fallback={<ShipmentsFallback />}>
        <ShipmentsView shipments={items} total={total} />
      </Suspense>
    </div>
  );
}
