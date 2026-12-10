# User Personas and Journeys

All personas and organizations are fictional.

## Persona 1 — Maya, Operations Coordinator

**Goal:** Keep shipments visible and ensure exceptions have an owner.  
**Needs:** Fast triage, search, filters, clear priority, assignment, concise context.  
**Pain points:** Fragmented status, unclear ownership, too many low-value alerts.

### Journey: triage a critical incident
1. Opens Operations Overview.
2. Sees critical incident count and recent exception.
3. Opens Incident Queue filtered to Critical.
4. Reviews shipment, trigger, age, SLA, and current owner.
5. Assigns the incident to a Quality Officer.
6. Adds an operational note.
7. Confirms the incident appears as assigned.

## Persona 2 — Daniel, Quality Officer

**Goal:** Review evidence and make a defensible human decision.  
**Needs:** Sensor history, event timeline, applicable policy, findings, approval workflow.  
**Pain points:** Missing evidence, unclear policy version, actions without rationale.

### Journey: investigate temperature excursion
1. Opens assigned incident.
2. Reads trigger details and synthetic telemetry.
3. Reviews readings around the excursion window.
4. Inspects the relevant policy and rule explanation.
5. Records findings.
6. Proposes a corrective action and rationale.
7. Submits for approval if required.
8. Reviews final decision and audit trail.

## Persona 3 — Elena, Operations Supervisor

**Goal:** Keep response work moving and identify operational bottlenecks.  
**Needs:** Workload, overdue incidents, escalation, ownership changes, trend summaries.  
**Pain points:** Unassigned work, overdue response, hidden blockers.

### Journey: escalate overdue incident
1. Opens supervisor overview.
2. Filters incidents by SLA risk.
3. Opens an overdue incident.
4. Reviews assignment and latest activity.
5. Reassigns or escalates with a reason.
6. Confirms audit event was created.

## Persona 4 — Sam, Portfolio Reviewer

**Goal:** Evaluate the quality of the candidate's engineering.  
**Needs:** Understandable product, deterministic demo, clear documentation, visible quality.  
**Pain points:** Static mockups, fake controls, missing edge cases, no setup instructions.

### Journey: inspect the differentiator
1. Opens demo and sees synthetic-data notice.
2. Opens Simulation Lab.
3. Runs a temperature excursion scenario.
4. Watches telemetry event and incident creation.
5. Opens incident and traces evidence.
6. Completes or inspects the approval workflow.
7. Opens audit timeline and engineering notes.

## Journey principles

- Always show the current entity and its status.
- Keep primary actions visible and secondary actions contextual.
- Confirm destructive or high-impact actions.
- Preserve user-entered form values after recoverable failures.
- Provide actionable error messages without exposing internal stack traces.
- Do not rely on color alone for status.
