# Roadmap and Approval Gates

**This roadmap is a sequence of reviewable proposals, not blanket authorization.** Each increment requires explicit user approval before implementation. Approval of one increment never approves the next.

## Increment 0 — Repository reconnaissance and bootstrap proposal
- Inspect repository, environment, package manager, git state.
- Verify exact stable dependency versions and peer compatibility.
- Propose scaffold commands and file changes.
- No implementation until user approves.

## Increment 1 — Minimal application foundation
- Next.js App Router, TypeScript, Tailwind v4.
- shadcn/ui initialization with selected Base UI primitive base.
- Design tokens and minimal app shell.
- No feature pages yet.
- Review: build, typecheck, visual baseline, generated component diff.

## Increment 2 — Design system foundation
- Only approved shared primitives and patterns.
- Typography, colors, spacing, status semantics.
- Story/demo page for component review if approved.
- Review: keyboard behavior, focus, responsive samples.

## Increment 3 — Domain and database foundation
- Prisma 7 schema for approved MVP entities.
- Seed synthetic dataset.
- Migrations and validation.
- Review: ERD, migration diff, seed data, constraints.

## Increment 4 — Shipment read experience
- Shipment list, filters, pagination, detail.
- API contracts and all data states.
- Review: real query behavior, responsive table, tests.

## Increment 5 — Operations overview
- KPI summaries, attention queue, activity.
- Link KPIs to filtered lists.
- Review: metric definitions, empty/error states.

## Increment 6 — Incident management
- Incident queue/detail, assignment, allowed transitions, notes.
- Server authorization and audit events.
- Review: state machine, negative authorization tests.

## Increment 7 — Investigation and approval
- Evidence timeline, findings, corrective action, approval/rejection.
- Separation of duties.
- Review: end-to-end workflow and audit trail.

## Increment 8 — Policies and explainable rule support
- Read-only illustrative policies.
- Rule match explanation and suggested next steps.
- Review: wording, boundaries, traceability.

## Increment 9 — Event Simulation Lab
- Deterministic scenarios, event feed, generated incidents.
- Run/pause/replay/reset.
- Review: repeatability, no destructive reset, synthetic labeling.

## Increment 10 — Quality hardening
- Accessibility, browser, performance, security, E2E checks.
- Fix only verified defects.
- Review: evidence reports.

## Increment 11 — Portfolio presentation
- Demo account instructions, README, architecture notes, screenshots, walkthrough.
- Deployment and environment verification.
- Review: recruiter-ready experience.

## Approval protocol

For each increment, the agent must present:
- Goal and visible outcome.
- Exact scope.
- Files expected to change.
- Dependencies and risks.
- Acceptance criteria.
- Validation commands.
Then wait. After approval, implement only that increment, report results, and stop.
