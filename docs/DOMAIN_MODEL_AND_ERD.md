# Domain Model and ERD

This is a conceptual model. Refine field types and constraints only in an approved schema increment.

## Entities

### Organization
- id
- name
- slug
- createdAt

### User
- id
- organizationId
- name
- email
- role
- isActive
- createdAt

Roles: `OPERATIONS_COORDINATOR`, `QUALITY_OFFICER`, `OPERATIONS_SUPERVISOR`, `ADMIN`.

### Shipment
- id
- organizationId
- reference
- productLabel (fictional)
- origin
- destination
- status
- vehicleId (nullable)
- assignedCoordinatorId (nullable)
- estimatedArrivalAt (nullable)
- departedAt (nullable)
- deliveredAt (nullable)
- createdAt
- updatedAt

Shipment statuses: `PLANNED`, `IN_TRANSIT`, `ARRIVED`, `DELIVERED`, `ON_HOLD`, `CANCELLED`.

### Vehicle
- id
- organizationId
- reference
- label
- status

### Sensor
- id
- shipmentId
- reference
- sensorType
- unit
- isActive

### TelemetryEvent
- id
- shipmentId
- sensorId
- eventType
- value (numeric nullable)
- unit
- recordedAt
- receivedAt
- source (`SIMULATOR`)
- metadata (validated JSON)

### Incident
- id
- organizationId
- shipmentId (nullable for system-level event)
- reference
- type
- severity
- status
- summary
- triggerEventId (nullable)
- ownerId (nullable)
- dueAt (nullable)
- createdAt
- updatedAt
- resolvedAt (nullable)

Incident severity: `LOW`, `MEDIUM`, `HIGH`, `CRITICAL`.  
Incident status: `OPEN`, `ACKNOWLEDGED`, `INVESTIGATING`, `PENDING_APPROVAL`, `RESOLVED`, `CLOSED`.

### IncidentAssignment
- id
- incidentId
- assignedToId
- assignedById
- reason (nullable)
- createdAt

### Investigation
- id
- incidentId
- investigatorId
- findings
- createdAt
- updatedAt

### CorrectiveAction
- id
- incidentId
- proposedById
- actionType
- rationale
- status (`DRAFT`, `PENDING_APPROVAL`, `APPROVED`, `REJECTED`, `EXECUTED`)
- createdAt
- updatedAt

### Approval
- id
- correctiveActionId
- reviewerId
- decision (`APPROVED`, `REJECTED`)
- reason
- decidedAt

### Policy
- id
- organizationId
- code
- title
- version
- description
- ruleDefinition (validated JSON)
- isActive
- createdAt

### AuditLog
- id
- organizationId
- actorId (nullable for system simulator)
- action
- entityType
- entityId
- summary
- before (nullable JSON)
- after (nullable JSON)
- occurredAt
- correlationId (nullable)

### SimulationRun
- id
- scenarioKey
- status
- startedAt
- finishedAt (nullable)
- initiatedById
- seed (nullable)
- isSynthetic (always true)

## Relationships

- Organization 1—many Users, Shipments, Incidents, Policies, AuditLogs.
- Shipment 1—many TelemetryEvents, Incidents.
- Shipment 0/1—1 Vehicle depending on model; a vehicle may serve many shipments over time in a richer model.
- Shipment 1—many Sensors.
- Incident 1—many Assignments, Investigations, CorrectiveActions.
- CorrectiveAction 1—many Approval attempts (or a single approval record in the MVP; choose and document).
- SimulationRun 1—many emitted telemetry events via correlation metadata.

## Important invariants

- Shipment reference unique within organization.
- Incident reference unique within organization.
- `RESOLVED` requires resolution summary and required approvals.
- `PENDING_APPROVAL` requires a submitted corrective action.
- Only authorized users may assign, approve, or transition states.
- Approval reviewer must differ from proposer by default.
- AuditLog is append-only through application code; normal roles cannot update/delete.
- Telemetry `source` is `SIMULATOR` in this portfolio scope.
- Validate JSON rule definitions and metadata at boundaries.
