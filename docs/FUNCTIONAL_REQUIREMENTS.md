# Functional Requirements

Priority: P0 = MVP, P1 = differentiator, P2 = optional. These IDs should be referenced in issues and pull requests.

## Application shell
- FR-SHELL-01 (P0): Provide authenticated application shell with sidebar, top bar, page title, breadcrumbs where useful.
- FR-SHELL-02 (P0): Navigation reflects role permissions.
- FR-SHELL-03 (P0): Provide responsive navigation for narrow screens.
- FR-SHELL-04 (P0): Provide profile menu and sign-out action.

## Overview
- FR-OV-01 (P0): Show active shipment, active incident, critical incident, and SLA-risk summaries.
- FR-OV-02 (P0): Show recent operational activity.
- FR-OV-03 (P0): KPI cards navigate to relevant filtered lists.
- FR-OV-04 (P0): Show loading, empty, error, and stale-data states.
- FR-OV-05 (P1): Show trend comparisons only when seeded data supports honest comparisons.

## Shipments
- FR-SHP-01 (P0): List shipments with pagination.
- FR-SHP-02 (P0): Search by shipment reference, destination, or product label.
- FR-SHP-03 (P0): Filter by status, route, and exception presence.
- FR-SHP-04 (P0): Sort by supported columns.
- FR-SHP-05 (P0): Show shipment detail, route summary, assigned vehicle, ETA, and status.
- FR-SHP-06 (P0): Show telemetry chart and event timeline when data exists.
- FR-SHP-07 (P0): Clearly indicate missing, stale, or simulated telemetry.

## Incidents
- FR-INC-01 (P0): List incidents with severity, type, status, owner, age, SLA, and shipment reference.
- FR-INC-02 (P0): Filter and sort incidents.
- FR-INC-03 (P0): Show incident detail and linked evidence.
- FR-INC-04 (P0): Assign/reassign incident with authorization.
- FR-INC-05 (P0): Support defined status transitions only.
- FR-INC-06 (P0): Record internal notes with author and timestamp.
- FR-INC-07 (P0): Show clear unassigned and overdue states.
- FR-INC-08 (P1): Escalate incident with a required reason.

## Investigation and approval
- FR-INV-01 (P0): Show evidence timeline in chronological order.
- FR-INV-02 (P0): Show telemetry around the incident trigger.
- FR-INV-03 (P0): Allow authorized investigator to record findings.
- FR-INV-04 (P0): Allow corrective action proposal with rationale.
- FR-INV-05 (P0): Route configured high-impact action to approval.
- FR-INV-06 (P0): Allow authorized reviewer to approve or reject with reason.
- FR-INV-07 (P0): Prevent requester from approving their own action unless a future approved policy explicitly allows it; default is separation of duties.
- FR-INV-08 (P0): Show decision and audit history.

## Policies
- FR-POL-01 (P1): Display active synthetic policies and version.
- FR-POL-02 (P1): Show the rule matched, evidence, and suggested next steps.
- FR-POL-03 (P1): Explain that rule-based suggestions are not authoritative decisions.
- FR-POL-04 (P1): Do not allow arbitrary rule editing in MVP.

## Simulation Lab
- FR-SIM-01 (P1): List available deterministic scenarios.
- FR-SIM-02 (P1): Run, pause, replay, and reset a scenario.
- FR-SIM-03 (P1): Emit synthetic events in deterministic order.
- FR-SIM-04 (P1): Display event feed and resulting incidents.
- FR-SIM-05 (P1): Label all output as simulated.
- FR-SIM-06 (P1): Reset must require confirmation and must not destroy unrelated user data.

## Audit
- FR-AUD-01 (P0): Record significant state changes.
- FR-AUD-02 (P0): Display actor, action, target, timestamp, and summary.
- FR-AUD-03 (P0): Audit events are append-only through application behavior.
- FR-AUD-04 (P0): Audit records cannot be edited or deleted by normal application roles.
