# Information Architecture

## Primary navigation

1. Overview
2. Shipments
3. Incidents
4. Investigations (contextual; may be represented within incident detail)
5. Policies (P1)
6. Simulation Lab (P1)
7. Audit Log
8. Settings (admin/supervisor as permitted)

## Proposed route map

```text
/
├── /login
├── /overview
├── /shipments
│   └── /shipments/[shipmentId]
├── /incidents
│   └── /incidents/[incidentId]
│       └── investigation workspace sections/tabs
├── /policies
│   └── /policies/[policyId]
├── /simulation
├── /audit
└── /settings
    ├── /settings/users
    └── /settings/demo
```

## Navigation behavior

- `/` redirects authenticated users to `/overview`; unauthenticated users to `/login`.
- Preserve supported filters in URL query parameters.
- Detail pages must be deep-linkable.
- Breadcrumbs show hierarchy without replacing page headings.
- Navigation visibility is not authorization; server authorization remains mandatory.

## Page layout patterns

- Overview: compact KPI row, operational attention queue, recent activity.
- List pages: title/description, primary action if applicable, filter toolbar, data table, pagination.
- Detail pages: identity/status header, primary actions, structured sections, timeline.
- Investigation: evidence-first workspace, action panel, approval history.
- Simulation: scenario selector, run controls, event stream, linked entities.
