import { PageHeader } from "@/components/shared/page-header";
import { ShipmentStatusBadge } from "@/features/shipments/components/shipment-status-badge";
import { formatDateTime } from "@/lib/format";
import type { Shipment } from "@/features/shipments/types/shipment";

function RouteText({ route }: { route: Shipment["route"] }) {
  return (
    <>
      {route.origin}
      <span aria-hidden="true" className="text-muted-foreground">
        {" → "}
      </span>
      <span className="sr-only">{" to "}</span>
      {route.destination}
    </>
  );
}

export function ShipmentDetail({ shipment }: { shipment: Shipment }) {
  return (
    <dl className="flex flex-col gap-4 md:gap-6">
      {/* Breadcrumb is rendered by the page; this component starts from the header */}
      <div>
        <PageHeader title={shipment.reference} description={shipment.productLabel} />
        <div className="mt-3 flex items-center gap-2">
          <ShipmentStatusBadge status={shipment.status} />
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-4 md:p-6">
        <div className="mb-4">
          <dt className="text-sm font-medium text-muted-foreground">Route</dt>
          <dd className="mt-1 text-foreground">
            <RouteText route={shipment.route} />
          </dd>
        </div>

        <div className="grid gap-x-4 gap-y-3 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Shipment ID</dt>
            <dd className="mt-1 text-foreground font-mono tabular-nums">{shipment.id}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Vehicle</dt>
            <dd className="mt-1 text-foreground tabular-nums">{shipment.vehicleReference}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-muted-foreground">Estimated arrival (UTC)</dt>
            <dd className="mt-1 text-foreground tabular-nums">
              <time dateTime={shipment.estimatedArrivalAt}>
                {formatDateTime(shipment.estimatedArrivalAt)}
              </time>
            </dd>
          </div>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        Telemetry, timeline, and linked incidents will appear here when the data
        layer is connected.
      </p>
    </dl>
  );
}