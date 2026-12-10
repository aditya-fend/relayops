# Product Requirements Document

## 1. Product summary

RELAYOPS is a web application for monitoring synthetic cold-chain shipments and managing operational exceptions through evidence-based, human-reviewed workflows.

## 2. Objectives

1. Provide a clear operations control tower.
2. Allow users to search, filter, inspect, and understand shipments.
3. Convert simulated abnormal events into actionable incidents.
4. Support assignment, investigation, corrective action, approval, and resolution.
5. Provide a policy reference and explainable rule-based decision support.
6. Demonstrate reproducible event scenarios.
7. Meet strong frontend quality standards: accessibility, responsive behavior, robust state handling, tests, and maintainability.

## 3. Non-goals

See `PRODUCT_OVERVIEW.md`. In particular, no real IoT integration, no medical advice, no autonomous disposition, no real patient data, and no production compliance claims.

## 4. User roles

- **Operations Coordinator:** view shipments, triage incidents, assign owners, add operational notes.
- **Quality Officer:** inspect evidence, record investigation findings, recommend corrective action, approve/reject actions within permission.
- **Operations Supervisor:** oversee workload, escalate incidents, reassign owners, review operational performance.
- **Administrator:** manage demo users, role assignments, policies and simulation configuration.

Authorization details are in `SECURITY_AND_AUTHORIZATION.md`.

## 5. Core user stories

- As an operations coordinator, I can see active shipments and exceptions so I know where attention is needed.
- As an operations coordinator, I can filter and search shipments and incidents.
- As an operations coordinator, I can open a shipment and inspect its route, telemetry, and event history.
- As an operations coordinator, I can assign an incident to an eligible user.
- As a quality officer, I can inspect the evidence linked to an incident.
- As a quality officer, I can record findings and a corrective action.
- As a quality officer, I can submit a controlled action for approval.
- As an authorized reviewer, I can approve or reject a pending action with a reason.
- As a supervisor, I can identify incidents approaching or exceeding their SLA.
- As a reviewer, I can trigger a deterministic simulation and observe the resulting workflow.
- As an auditor/reviewer, I can inspect a chronological audit history.

## 6. MVP feature scope

### P0 — required for credible core product
- Application shell and role-aware navigation.
- Operations overview with KPI summaries and recent activity.
- Shipment list with search, filters, sorting, pagination, and detail.
- Shipment telemetry chart and chronological events.
- Incident queue and incident detail.
- Assignment and status transitions.
- Investigation notes and evidence references.
- Corrective action submission and human approval.
- Audit timeline.
- Loading, empty, error, stale, and mutation-pending states.
- Responsive and accessible core flows.
- Synthetic seed data.

### P1 — differentiators
- Event Simulation Lab with deterministic scenarios.
- Rule-based policy matching with visible explanation.
- SLA countdown and escalation.
- Live simulated event feed (SSE or a simpler approved polling implementation).
- Demo walkthrough mode / seeded scenario reset.

### P2 — optional only after approval
- Advanced analytics and export.
- More granular policy editor.
- Multi-organization support.
- AI-generated incident summary with strict human review and source traceability.

## 7. Key experience flows

1. Overview → critical incident → incident detail.
2. Shipments → shipment detail → telemetry → linked incident.
3. Incident queue → assign → investigate → corrective action → approval → resolve.
4. Simulation Lab → select scenario → run → event feed → incident → investigation.
5. Policies → inspect rule → see related incident and matched evidence.

## 8. Product success criteria

- The main workflow can be completed using seeded data.
- Every interactive control has a meaningful behavior.
- All async operations expose appropriate UI states.
- User-visible state matches server-authoritative state.
- Unauthorized mutations are rejected server-side.
- High-impact action cannot bypass approval.
- Audit history is generated for important changes.
- Synthetic data is clearly labeled.
- No dead-end buttons or misleading placeholder interactions.

## 9. Assumptions requiring validation

- One organization is enough for the portfolio MVP.
- Demo authentication can use seeded accounts.
- A simple deterministic event engine is sufficient.
- SLA values are illustrative configuration, not industry standards.
- Temperature limits are scenario-specific synthetic values, not medical storage guidance.
