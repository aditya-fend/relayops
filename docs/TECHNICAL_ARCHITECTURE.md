# Technical Architecture

## Approved baseline direction

- Next.js App Router.
- React + TypeScript.
- Tailwind CSS v4.
- shadcn/ui with Base UI primitives for new components.
- PostgreSQL hosted on Neon.
- Prisma ORM 7 (stable GA line; do not install Prisma 8 release candidates).
- REST Route Handlers for application API.
- Server Components by default; Client Components only where interactive.
- pnpm as package manager.
- Deploy to Vercel only after local build and environment requirements are verified.

## Architectural principles

1. Modular monolith; no microservices.
2. Feature/domain boundaries.
3. Server owns authorization and business invariants.
4. UI components do not contain database access.
5. Shared UI primitives are separate from domain components.
6. Simulation engine is deterministic and isolated from real integrations.
7. API schemas are validated at boundaries.
8. Prefer simple polling over SSE if hosting/runtime complexity is not justified; SSE is an approved option only after platform support is verified.

## Suggested source structure

```text
src/
├── app/
│   ├── (auth)/
│   ├── (app)/
│   │   ├── overview/
│   │   ├── shipments/
│   │   ├── incidents/
│   │   ├── policies/
│   │   ├── simulation/
│   │   ├── audit/
│   │   └── settings/
│   └── api/
├── components/
│   ├── ui/                 # shadcn-generated primitives
│   ├── shared/             # genuinely cross-feature UI
│   └── layout/
├── features/
│   ├── shipments/
│   │   ├── components/
│   │   ├── schemas/
│   │   ├── server/
│   │   ├── queries/
│   │   └── types/
│   ├── incidents/
│   ├── investigations/
│   ├── telemetry/
│   ├── policies/
│   ├── simulation/
│   └── audit/
├── lib/
│   ├── auth/
│   ├── db/
│   ├── http/
│   ├── validation/
│   └── utils/
└── types/
prisma/
├── schema.prisma
└── seed.ts
```

Do not create all folders upfront if the approved increment does not need them.

## Rendering and state boundaries

- Server Components: initial page data, static structure, secure server reads.
- Client Components: tables with interactive sorting/filtering, charts, dialogs, forms, simulation controls.
- Server Actions or Route Handlers: choose one mutation convention per use case; do not mix arbitrarily.
- Database client and secrets are server-only.
- Keep domain transition functions testable without React.

## Data flow

Browser → Next.js route handler/server action → validation → authorization → domain service → Prisma → PostgreSQL → response → UI cache/state update.

## Error handling

- Normalize server errors.
- Map validation errors to form fields.
- Use route-level error boundaries where useful.
- Preserve safe retry behavior.
- Do not show raw database or stack errors to users.

## Deployment

- Use environment variables for database URLs and auth secrets.
- Use separate development and production databases.
- Run migrations through a controlled deployment step.
- Do not run destructive migrations or resets without explicit approval.
- Verify Vercel runtime support for selected streaming strategy before choosing SSE.
