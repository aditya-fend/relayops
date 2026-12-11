import { StatusBadge, type StatusTone } from "@/components/shared/status-badge";
import type { ShipmentStatus } from "@/features/shipments/types/shipment";

type ShipmentStatusPresentation = {
  readonly label: string;
  readonly tone: StatusTone;
};

/**
 * Exhaustive mapping: adding a `ShipmentStatus` without a presentation entry is
 * a type error.
 */
const shipmentStatusPresentation: Record<
  ShipmentStatus,
  ShipmentStatusPresentation
> = {
  PLANNED: { label: "Planned", tone: "neutral" },
  IN_TRANSIT: { label: "In transit", tone: "info" },
  ARRIVED: { label: "Arrived", tone: "info" },
  DELIVERED: { label: "Delivered", tone: "success" },
  ON_HOLD: { label: "On hold", tone: "warning" },
  CANCELLED: { label: "Cancelled", tone: "critical" },
};

export function ShipmentStatusBadge({ status }: { status: ShipmentStatus }) {
  const { label, tone } = shipmentStatusPresentation[status];

  return <StatusBadge tone={tone} label={label} />;
}
