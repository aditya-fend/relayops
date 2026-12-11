import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { ShipmentStatusBadge } from "@/features/shipments/components/shipment-status-badge";
import type { Shipment, ShipmentRoute } from "@/features/shipments/types/shipment";
import { formatDateTime } from "@/lib/format";

function RouteText({ route }: { route: ShipmentRoute }) {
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

export function ShipmentsTable({
  shipments,
  total,
  hasActiveFilters = false,
  onClearFilters,
  returnTo = "/shipments",
}: {
  shipments: readonly Shipment[];
  total: number;
  hasActiveFilters?: boolean;
  onClearFilters?: () => void;
  returnTo?: string;
}) {
  if (shipments.length === 0) {
    if (hasActiveFilters) {
      return (
        <div className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-border bg-card p-6">
          <div>
            <p className="text-sm font-medium text-foreground">
              No shipments match the current filters.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Adjust your search query, status, or route selection to view
              shipments.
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
        title="No shipments in this synthetic snapshot."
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
              Shipments in the synthetic snapshot. Columns: shipment reference,
              product, route, status, estimated arrival (UTC) and vehicle.
            </caption>
            <thead>
              <tr className="border-b border-border bg-muted/60 text-xs tracking-wide text-muted-foreground uppercase">
                <th scope="col" className="px-3 py-2.5 font-medium">
                  Shipment
                </th>
                <th scope="col" className="px-3 py-2.5 font-medium">
                  Product
                </th>
                <th scope="col" className="px-3 py-2.5 font-medium">
                  Route
                </th>
                <th scope="col" className="px-3 py-2.5 font-medium">
                  Status
                </th>
                <th scope="col" className="px-3 py-2.5 font-medium">
                  ETA (UTC)
                </th>
                <th scope="col" className="px-3 py-2.5 font-medium">
                  Vehicle
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {shipments.map((shipment) => (
                <tr key={shipment.id} className="align-top">
                  <td className="px-3 py-3 font-medium whitespace-nowrap text-foreground tabular-nums">
                    <a
                      href={`/shipments/${shipment.id}?returnTo=${encodeURIComponent(returnTo)}`}
                      className="text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
                    >
                      {shipment.reference}
                    </a>
                  </td>
                  <td className="px-3 py-3 text-foreground">
                    {shipment.productLabel}
                  </td>
                  <td className="px-3 py-3 text-foreground">
                    <RouteText route={shipment.route} />
                  </td>
                  <td className="px-3 py-3">
                    <ShipmentStatusBadge status={shipment.status} />
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap text-muted-foreground tabular-nums">
                    <time dateTime={shipment.estimatedArrivalAt}>
                      {formatDateTime(shipment.estimatedArrivalAt)}
                    </time>
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap text-muted-foreground tabular-nums">
                    {shipment.vehicleReference}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="border-t border-border px-3 py-2.5 text-xs text-muted-foreground">
          Showing {shipments.length} of {total} shipments
        </p>
      </div>

      {/* Mobile: stacked entries with every field visible. Hidden from md up. */}
      <ul className="flex flex-col gap-3 md:hidden">
        {shipments.map((shipment) => (
          <li
            key={shipment.id}
            className="rounded-xl border border-border bg-card p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <span className="font-medium text-foreground tabular-nums">
                <a
                  href={`/shipments/${shipment.id}?returnTo=${encodeURIComponent(returnTo)}`}
                  className="text-primary underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded"
                >
                  {shipment.reference}
                </a>
              </span>
              <ShipmentStatusBadge status={shipment.status} />
            </div>
            <p className="mt-2 text-sm leading-snug text-foreground">
              {shipment.productLabel}
            </p>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-sm">
              <dt className="text-muted-foreground">Route</dt>
              <dd className="text-foreground">
                <RouteText route={shipment.route} />
              </dd>
              <dt className="text-muted-foreground">ETA (UTC)</dt>
              <dd className="text-foreground tabular-nums">
                <time dateTime={shipment.estimatedArrivalAt}>
                  {formatDateTime(shipment.estimatedArrivalAt)}
                </time>
              </dd>
              <dt className="text-muted-foreground">Vehicle</dt>
              <dd className="text-foreground tabular-nums">
                {shipment.vehicleReference}
              </dd>
            </dl>
          </li>
        ))}
      </ul>

      <p className="text-xs text-muted-foreground md:hidden">
        Showing {shipments.length} of {total} shipments
      </p>
    </>
  );
}
