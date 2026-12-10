# Decisions and Open Questions

## Approved baseline decisions

| ID | Decision | Rationale |
|---|---|---|
| D-001 | Product name RELAYOPS | Portfolio identity |
| D-002 | Cold-chain operations and exception management | Workflow-rich domain |
| D-003 | Synthetic telemetry only | Safe and reproducible demo |
| D-004 | Next.js App Router + React + TypeScript | Target role alignment |
| D-005 | Tailwind CSS v4 | Styling baseline |
| D-006 | shadcn/ui local components | Reusable accessible foundation |
| D-007 | Base UI primitive base for new shadcn setup | Current shadcn default direction; keep consistent |
| D-008 | PostgreSQL + Prisma ORM 7 GA | Relational workflow and type-safe data access |
| D-009 | Modular monolith | Appropriate complexity for portfolio |
| D-010 | Human approval for controlled corrective actions | Accountability and governance |
| D-011 | Build in approved increments only | User review and scope control |
| D-012 | Keep ESLint `10.16.0` with `eslint-config-next@16.5.1` | ESLint 9 is EOL (2026-08-06), so it is not the downgrade. `eslint-plugin-import@2.32.0`, `eslint-plugin-jsx-a11y@6.10.2`, and `eslint-plugin-react@7.37.5` are transitive and their peers stop at ESLint 9. No overrides, no warning suppression. Revisit when those packages declare ESLint 10 support or Next stops depending on them |

## Open questions — resolve only when relevant

1. Which authentication implementation should be selected? Compare stable, supported options and request approval before adding.
2. Should the MVP use seeded demo accounts or full registration? Seeded accounts are preferred for recruiter walkthrough.
3. Should simulation updates use polling or SSE? Start with polling unless deployment support and benefit are demonstrated.
4. Should route visualization use a map library? Optional; do not add unless a concrete journey benefits.
5. Should there be a dark theme? Not MVP.
6. Should the app support multiple organizations? Not MVP.
7. Should the demo include AI-generated summaries? Not MVP; rule-based support is sufficient and easier to explain.

## Assumptions

- One fictional organization in MVP.
- One demo environment.
- No real customer or healthcare data.
- SLA thresholds and temperature limits are illustrative configuration only.
- English is the product and documentation language.
- User reviews and approves each increment before implementation proceeds.
