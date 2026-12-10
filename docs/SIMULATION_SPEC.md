# Event Simulation Specification

## Purpose

Provide a deterministic, reproducible way to demonstrate how RELAYOPS responds to abnormal operational conditions. The simulator is a portfolio differentiator, not a real sensor integration.

## Simulation principles

- Synthetic data only.
- Deterministic scenario output for repeatable review.
- Clearly label every event and chart as simulated.
- No external hardware, GPS, or medical-system integration.
- Scenario rules are illustrative and not product-safety guidance.
- Simulation must not bypass normal authorization and approval rules.

## Scenario catalogue

### SIM-TEMP-001 — Temperature excursion
1. Shipment departs.
2. Normal readings arrive.
3. Reading crosses configured synthetic threshold.
4. Rule engine creates a temperature exception.
5. Incident is generated with evidence references.
6. Assignment and investigation can proceed.

### SIM-SENSOR-002 — Sensor offline
1. Shipment telemetry is received.
2. Expected heartbeat is missed.
3. Sensor status becomes unavailable/stale.
4. Incident is created or existing incident updated according to explicit deduplication rule.
5. UI clearly distinguishes no reading from a safe reading.

### SIM-DELAY-003 — Delivery delay
1. Shipment ETA is set.
2. Simulated progress falls behind schedule.
3. Delay threshold is crossed.
4. Incident is generated with ETA and event history.

### SIM-ROUTE-004 — Route deviation
1. Synthetic route checkpoints are emitted.
2. A checkpoint outside the expected path is emitted.
3. Rule matches and incident is created.
4. Map display is optional; do not fabricate real GPS.

### SIM-HANDOFF-005 — Missing chain-of-custody handoff
1. Expected handoff window begins.
2. No handoff event is recorded.
3. Exception appears.
4. User can investigate and record follow-up.

### SIM-MULTI-006 — Multiple concurrent exceptions
- Combine two or more deterministic events.
- Verify sorting, prioritization, assignment, and multiple active incidents.

## Controls

- Run: start a scenario once.
- Pause: stop future event emission while preserving run state.
- Replay: restart same scenario from a clean run context.
- Reset: clear only simulator-owned demo artifacts after confirmation.
- Do not delete user-created investigation notes or unrelated seeded records during reset.

## Event model

Each event should include:
- id
- simulationRunId
- scenarioKey
- sequence
- eventType
- occurredAt
- entity reference
- payload
- source = `SIMULATOR`

## Determinism

- Scenario has a fixed event sequence and relative offsets.
- Use an explicit seed only if randomness is genuinely required.
- Tests assert expected event order and resulting incident state.
- Replay produces equivalent domain outcomes.
- Time abstraction should make tests independent of wall-clock delays.

## UI behavior

- Show run status and progress.
- Show event sequence with timestamp and type.
- Provide pause/resume feedback.
- Handle duplicate run requests.
- Show errors if a run cannot start.
- Link emitted events to resulting shipment and incident.
