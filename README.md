# RELAYOPS

RELAYOPS is a frontend portfolio project that simulates a cold-chain logistics operations dashboard. It focuses on the UI and client-side application patterns needed to review shipments, monitor incidents, inspect details, and work through operational workflows in a clear, responsive interface.

This repository is a **frontend-only demonstration using deterministic synthetic data**. It does not include a production backend, database, authentication system, real telemetry integration, or persistent audit infrastructure.

## What this project demonstrates

- Building an operations-style dashboard with Next.js App Router and React.
- Modeling typed domain data in TypeScript (shipments, incidents, statuses, SLA states).
- URL-synchronized list state for shareable search, filters, and sorting.
- Server/Client Component boundaries in a practical App Router structure.
- Accessibility-minded, responsive UI patterns for tables, cards, forms, navigation, and feedback states.
- Local-only workflow interactions (status transition demo, notes, owner assignment) with explicit demo constraints.

## Screenshots

> Screenshots captured from a local production build (`pnpm build && pnpm start`) using Firefox headless.

### Overview

![Overview dashboard](docs/screenshots/overview.png)

### Shipments

![Shipments list](docs/screenshots/shipments.png)

### Shipment detail

![Shipment detail](docs/screenshots/shipment-detail.png)

### Incidents

![Incidents list](docs/screenshots/incidents.png)

### Incident detail and workflow

![Incident detail and workflow](docs/screenshots/incident-detail.png)

## Implemented features

- **Overview dashboard**: KPI cards, shipment/incident distributions, and an attention queue derived from synthetic fixtures.
- **Shipments list**: search, status/route filters, sorting, and URL-synchronized state with shareable links and return navigation.
- **Shipment detail**: detail view with route/status/timing information and safe return to the previous list state.
- **Incidents list**: search, severity/status/type filters, sorting, SLA presentation, and URL-synchronized state.
- **Incident detail**: detail view with severity/status/SLA context and related shipment reference.
- **Synthetic workflow demo**: local incident status transitions with guarded allowed transitions and timestamp rules (local state only).
- **Local action forms (demo)**: add investigation notes and assign/change owner from existing synthetic owner IDs; local component state only, no persistence.
- **App shell**: responsive sidebar/header navigation, mobile drawer, skip link, breadcrumbs.
- **Feedback states**: branded missing-resource states for unknown shipment/incident IDs, root not-found page, workspace error boundary, and filtered-empty-state recovery actions.
- **Automated tests**: Node unit tests for shipment/incident query logic and incident workflow transition rules.

## Technology stack

Based on the actual project configuration (`package.json` / lockfile):

- **Framework:** Next.js 16.5.1 (App Router)
- **UI:** React 19.3.1, React DOM 19.3.1
- **Language:** TypeScript 6.0.3
- **Styling:** Tailwind CSS 4.3.5, `@tailwindcss/postcss`, `tw-animate-css`
- **UI primitives/components:** Base UI (`@base-ui/react`), shadcn (Base Nova conventions), `class-variance-authority`, `cn`
- **Icons:** Lucide React
- **Tooling:** ESLint 10, `eslint-config-next`, PostCSS
- **Testing:** Node.js built-in test runner (`node --test`) for unit tests; Playwright (`@playwright/test`) is installed as a dependency (no maintained browser E2E suite included in this snapshot)
- **Package manager:** pnpm (`packageManager: pnpm@12.26.0`, `.nvmrc`: `24`)

## Architecture and engineering decisions

- **App Router structure:** routes live under `src/app/(app)/` (`overview`, `shipments`, `incidents`, `audit`, dynamic detail routes) with shared root/app layouts.
- **Server/Client boundaries:** pages and most data-rendering components are Server Components by default; Client Components are used for URL-driven filters/sorting views and local interactive workflow/forms.
- **Feature-oriented organization:** domain logic and UI are grouped by feature (`src/features/shipments`, `src/features/incidents`, `src/features/overview`) alongside shared layout/UI components.
- **Synthetic data + query layer:** deterministic fixture data is read through small query/helper functions (`list*`, `get*ById`, parse/filter/sort/validate helpers) so UI components consume normalized results.
- **URL as state:** list filters/sort/search are represented in query params, parsed/validated, and synchronized for shareable links; return navigation preserves safe internal list state.
- **Local demo interactions:** status transitions, owner assignment, and notes are kept in local React state only. They are intentionally non-persistent and reset on refresh/navigation.
- **UI consistency:** shared primitives/tokens and semantic status presentation (labels + badges, not color-only meaning).
- **Accessibility/responsive considerations:** semantic landmarks/headings, labeled controls, keyboard-accessible navigation, visible focus styles, responsive table/card layouts, and non-misleading loading/error/missing-resource states.

## Project structure

```text
.
├── docs/                  # Project notes/design docs and screenshots
│   └── screenshots/
├── public/                # Static assets
├── src/
│   ├── app/               # App Router layouts/routes
│   │   ├── (app)/         # Workspace routes (overview, shipments, incidents, audit)
│   │   ├── layout.tsx
│   │   └── not-found.tsx
│   ├── components/        # Shared layout/UI components
│   │   ├── layout/
│   │   ├── shared/
│   │   └── ui/
│   ├── features/          # Feature modules (queries, components, types, fixtures)
│   │   ├── incidents/
│   │   ├── overview/
│   │   └── shipments/
│   └── lib/               # Shared utilities
├── tests/                 # Unit tests (Node test runner)
├── package.json
└── pnpm-lock.yaml
```

## Getting started

### Prerequisites

- Node.js 24 (see `.nvmrc`)
- pnpm 12.x (see `packageManager` in `package.json`)

No environment variables are required for the current synthetic frontend demo.

### Install

```bash
pnpm install
```

### Run locally

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Script | Description |
| --- | --- |
| `pnpm dev` | Starts the Next.js development server. |
| `pnpm build` | Creates a production build. |
| `pnpm start` | Runs the production server (after `pnpm build`). |
| `pnpm lint` | Runs ESLint. |
| `pnpm typecheck` | Runs TypeScript type checking (`tsc --noEmit`). |
| `pnpm test` | Runs unit tests with Node's built-in test runner (`--experimental-strip-types`). |
| `pnpm test:e2e` | Invokes the Playwright test runner (`playwright test`); no maintained browser E2E suite is included in this repository snapshot. |

## Testing

Current automated coverage is focused on high-value pure logic:

```bash
pnpm test
```

Other checks:

```bash
pnpm typecheck
pnpm lint
pnpm build
```

A Playwright dependency and test:e2e script are present, but this repository snapshot does not include a maintained browser E2E suite. Browser E2E execution has not been verified in the development environment.

## Demo limitations / scope

- Uses deterministic synthetic fixtures; no live data.
- No production backend, API persistence, or database.
- No real authentication or authorization.
- Incident workflow actions, notes, and owner assignment are local demo state only and reset on refresh/navigation.
- Missing-resource detail pages render a branded in-app message (HTTP 200 in the current implementation) rather than a backend 404 resource response.
- No real sensor/telemetry ingestion, notifications, or audit-log persistence.
- Not production-ready enterprise software; intended as a frontend portfolio demonstration.

## Portfolio context

RELAYOPS is intended to show practical frontend engineering skills: React component composition, TypeScript domain modeling, Next.js App Router routing/data boundaries, URL-driven UI state, responsive layout work, accessibility-minded interface patterns, form validation, and targeted automated testing.
