/**
 * Shipment domain types.
 *
 * These mirror the shipment fields defined in `docs/DOMAIN_MODEL_AND_ERD.md`.
 * Presentation concerns (labels, badge tones, formatting) deliberately live
 * outside this module.
 */

export type ShipmentStatus =
  | "PLANNED"
  | "IN_TRANSIT"
  | "ARRIVED"
  | "DELIVERED"
  | "ON_HOLD"
  | "CANCELLED";

export type ShipmentRoute = {
  readonly origin: string;
  readonly destination: string;
};

export type Shipment = {
  readonly id: string;
  readonly reference: string;
  readonly productLabel: string;
  readonly route: ShipmentRoute;
  readonly status: ShipmentStatus;
  /** ISO 8601 timestamp in UTC. */
  readonly estimatedArrivalAt: string;
  readonly vehicleReference: string;
};
