import type { Shipment } from "@/features/shipments/types/shipment";

/**
 * SYNTHETIC DATA — NOT PRODUCTION DATA.
 *
 * These twelve records are fictional fixtures for the RELAYOPS portfolio demo.
 * Product names, references, routes, vehicles and timestamps are invented; no
 * real organisation, shipment, medical product or telemetry is represented.
 * Every value is fixed so the rendered page is reproducible and deterministic.
 */

export const SYNTHETIC_SNAPSHOT_DATE = "2026-12-11";

export const SYNTHETIC_SNAPSHOT_LABEL = new Intl.DateTimeFormat("en-GB", {
  timeZone: "UTC",
  day: "numeric",
  month: "long",
  year: "numeric",
}).format(new Date(`${SYNTHETIC_SNAPSHOT_DATE}T00:00:00.000Z`));

/** Intentionally not in ETA order: the query is responsible for sorting. */
export const syntheticShipments: readonly Shipment[] = Object.freeze([
  {
    id: "shp_01hx4821",
    reference: "RLY-4850",
    productLabel: "Clinical trial plasma samples",
    route: { origin: "Leiden", destination: "Hamburg" },
    status: "IN_TRANSIT",
    estimatedArrivalAt: "2026-12-11T16:40:00.000Z",
    vehicleReference: "VH-114",
  },
  {
    id: "shp_01hx4834",
    reference: "RLY-4834",
    productLabel: "mRNA vaccine doses, 2–8 °C",
    route: { origin: "Basel", destination: "Zurich" },
    status: "ON_HOLD",
    estimatedArrivalAt: "2026-12-11T11:05:00.000Z",
    vehicleReference: "VH-207",
  },
  {
    id: "shp_01hx4802",
    reference: "RLY-4802",
    productLabel: "Whole blood units, O-negative",
    route: { origin: "Utrecht", destination: "Eindhoven" },
    status: "DELIVERED",
    estimatedArrivalAt: "2026-12-11T07:45:00.000Z",
    vehicleReference: "VH-032",
  },
  {
    id: "shp_01hx4863",
    reference: "RLY-4863",
    productLabel: "Recombinant factor VIII",
    route: { origin: "Cologne", destination: "Frankfurt" },
    status: "ARRIVED",
    estimatedArrivalAt: "2026-12-11T13:10:00.000Z",
    vehicleReference: "VH-148",
  },
  {
    id: "shp_01hx4871",
    reference: "RLY-4871",
    productLabel: "Organ transport kit, kidney",
    route: { origin: "Groningen", destination: "Nijmegen" },
    status: "PLANNED",
    estimatedArrivalAt: "2026-12-12T06:30:00.000Z",
    vehicleReference: "VH-256",
  },
  {
    id: "shp_01hx4880",
    reference: "RLY-4880",
    productLabel: "Frozen cell cultures, −70 °C",
    route: { origin: "Munich", destination: "Vienna" },
    status: "PLANNED",
    estimatedArrivalAt: "2026-12-12T10:15:00.000Z",
    vehicleReference: "VH-311",
  },
  {
    id: "shp_01hx4886",
    reference: "RLY-4886",
    productLabel: "Botulinum toxin vials",
    route: { origin: "Brussels", destination: "Lille" },
    status: "IN_TRANSIT",
    estimatedArrivalAt: "2026-12-12T14:00:00.000Z",
    vehicleReference: "VH-207",
  },
  {
    id: "shp_01hx4891",
    reference: "RLY-4891",
    productLabel: "Dialysis solution, 5 L",
    route: { origin: "Antwerp", destination: "Ghent" },
    status: "CANCELLED",
    estimatedArrivalAt: "2026-12-12T18:25:00.000Z",
    vehicleReference: "VH-174",
  },
  {
    id: "shp_01hx4902",
    reference: "RLY-4902",
    productLabel: "Monoclonal antibody infusion kits",
    route: { origin: "Paris", destination: "Lyon" },
    status: "IN_TRANSIT",
    estimatedArrivalAt: "2026-12-13T08:50:00.000Z",
    vehicleReference: "VH-118",
  },
  {
    id: "shp_01hx4907",
    reference: "RLY-4907",
    productLabel: "Platelet concentrate, apheresis",
    route: { origin: "Copenhagen", destination: "Aarhus" },
    status: "ON_HOLD",
    estimatedArrivalAt: "2026-12-13T12:35:00.000Z",
    vehicleReference: "VH-093",
  },
  {
    id: "shp_01hx4915",
    reference: "RLY-4915",
    productLabel: "Vaccine adjuvant batches",
    route: { origin: "Milan", destination: "Turin" },
    status: "PLANNED",
    estimatedArrivalAt: "2026-12-14T09:05:00.000Z",
    vehicleReference: "VH-266",
  },
  {
    id: "shp_01hx4901",
    reference: "RLY-4901",
    productLabel: "Insulin cartridges, 3 mL",
    route: { origin: "Amsterdam", destination: "Rotterdam" },
    status: "IN_TRANSIT",
    estimatedArrivalAt: "2026-12-11T09:20:00.000Z",
    vehicleReference: "VH-114",
  },
]);
