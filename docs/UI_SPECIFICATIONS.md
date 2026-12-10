# UI Specifications

## Global shell
- Sidebar navigation with active route state and role-aware visibility.
- Top bar includes page context, optional global search, notifications placeholder only if implemented, and profile menu.
- Main content has consistent page header.
- Mobile sidebar becomes an accessible Sheet/drawer.
- Show a persistent or clearly visible synthetic-data notice in demo environments.

## Overview
Sections:
1. Page header and selected time window.
2. KPI summary: Active Shipments, Active Incidents, Critical Incidents, SLA at Risk.
3. Priority attention queue.
4. Recent operational activity.
5. Optional telemetry summary only when useful.

States:
- Loading skeleton matching final layout.
- Empty state with explanation and route to shipments/simulation.
- Error state with retry.
- Stale data indicator if freshness metadata exists.

## Shipment list
- Page title and concise description.
- Search field.
- Filters: status, exception presence, route/destination.
- Sortable columns: reference, product, origin/destination, status, ETA, latest telemetry, active incidents.
- Pagination with current range and total.
- Row action menu only for actions that are valid for the current role.
- Mobile: prioritize reference, status, destination, exception; provide detail view rather than squeezing all columns.

## Shipment detail
- Header: shipment reference, status, synthetic badge, contextual actions.
- Summary: product label, route, vehicle, ETA, assigned coordinator.
- Telemetry chart with configured band, unit, time range, and missing-data behavior.
- Event timeline.
- Linked incidents.
- No map integration is required for MVP; a simplified route summary is sufficient.

## Incident queue
- Filter by severity, status, owner, type, SLA state.
- Table columns: incident reference, type, severity, shipment, owner, status, age, SLA.
- Distinguish unassigned and overdue incidents.
- Bulk actions are out of MVP unless separately approved.

## Incident detail / investigation workspace
- Header with incident reference, severity, status, owner, and shipment link.
- Summary of trigger and detection time.
- Evidence panel: sensor readings, timeline, policy match.
- Investigation notes.
- Corrective action form.
- Approval panel when action requires approval.
- Audit history.
- Keep evidence and action context visible; avoid hiding critical evidence in decorative tabs.

## Policies
- Read-only list of synthetic rules for P1.
- Each rule shows ID, title, version, condition summary, and required human action.
- Explicit disclaimer: illustrative rules, not medical or regulatory guidance.

## Simulation Lab
- Scenario cards/list with name, description, expected events, expected resulting incident.
- Controls: Run, Pause, Replay, Reset.
- Live event list with timestamp and event type.
- Linked shipment/incident links.
- Clearly visible SIMULATED label.
- Prevent accidental repeated execution and handle partial failures.

## Audit log
- Chronological table/timeline.
- Actor, action, entity, timestamp, summary.
- Filters by entity/action/actor where useful.
- No edit/delete controls.

## Settings
- Admin-only demo users/roles and simulation configuration if implemented.
- Do not expose secrets or environment configuration.
