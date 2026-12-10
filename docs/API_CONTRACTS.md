# API Contracts

Use REST-style Route Handlers under `/api`. This document describes intended boundaries, not final code signatures. Confirm exact schemas before implementation.

## Conventions

- JSON request/response.
- ISO-8601 UTC timestamps.
- Stable resource IDs; human-readable references are display identifiers.
- Validate all inputs with Zod at the server boundary.
- Return consistent error shape.
- Never expose stack traces, secrets, or database internals.

### Error envelope

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please review the highlighted fields.",
    "fieldErrors": {
      "reason": ["A reason is required."]
    },
    "requestId": "req_demo_123"
  }
}
```

## Proposed endpoints

### Shipments
- `GET /api/shipments` — pagination, search, filters, sort.
- `GET /api/shipments/:id` — shipment detail.
- `GET /api/shipments/:id/telemetry` — bounded time range and page/limit.
- `GET /api/shipments/:id/events` — chronological shipment events.

### Incidents
- `GET /api/incidents` — pagination, severity/status/owner/SLA filters.
- `GET /api/incidents/:id` — incident detail with related summary.
- `POST /api/incidents/:id/assignments` — assign/reassign with reason as required.
- `POST /api/incidents/:id/transitions` — validated state transition.
- `POST /api/incidents/:id/notes` — append note.

### Investigation and actions
- `GET /api/incidents/:id/investigation`
- `PUT /api/incidents/:id/investigation` — update findings if permitted.
- `POST /api/incidents/:id/corrective-actions`
- `POST /api/corrective-actions/:id/submit`
- `POST /api/corrective-actions/:id/decision` — approve/reject with reason.

### Policies and audit
- `GET /api/policies`
- `GET /api/policies/:id`
- `GET /api/audit` — filtered, paginated, read-only.

### Simulation (P1)
- `GET /api/simulation/scenarios`
- `POST /api/simulation/runs` — start a scenario.
- `POST /api/simulation/runs/:id/pause`
- `POST /api/simulation/runs/:id/replay`
- `POST /api/simulation/runs/:id/reset`
- `GET /api/simulation/runs/:id/events` — SSE only if implementation and hosting support are verified; otherwise use bounded polling.

## Pagination

Use a consistent shape, e.g.:

```json
{
  "data": [],
  "meta": {
    "page": 1,
    "pageSize": 20,
    "totalItems": 0,
    "totalPages": 0
  }
}
```

## HTTP semantics

- 400: malformed request.
- 401: unauthenticated.
- 403: authenticated but unauthorized.
- 404: resource not found or intentionally concealed according to policy.
- 409: invalid state transition or concurrency conflict.
- 422: valid JSON but semantic validation failed, if adopted consistently.
- 500: generic unexpected server error with request ID.

## API rules

- Authorization on every protected endpoint.
- Validate ownership/organization scope.
- Validate state transitions server-side.
- Use transactions for multi-record critical changes and audit writes.
- Avoid N+1 queries.
- Define sorting allowlists; never interpolate arbitrary sort fields.
- Do not trust client-provided actor IDs, role, owner, severity, or approval result.
