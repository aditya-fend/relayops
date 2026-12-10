# RELAYOPS Documentation Index

**Product:** RELAYOPS — Cold-Chain Operations & Exception Management Platform  
**Document status:** Baseline v1.0 — proposed product specification  
**Language:** English for product UI, code, and engineering documentation.

## Start here

1. `PRODUCT_OVERVIEW.md` — product purpose, positioning, scope.
2. `PRD.md` — product requirements and success criteria.
3. `BRD.md` — business problem and operating model.
4. `USER_PERSONAS_AND_JOURNEYS.md` — actors and workflows.
5. `FUNCTIONAL_REQUIREMENTS.md` — feature requirements and IDs.
6. `NON_FUNCTIONAL_REQUIREMENTS.md` — quality and operational constraints.
7. `INFORMATION_ARCHITECTURE.md` — routes, navigation, page structure.
8. `DESIGN_SYSTEM.md` — visual language, tokens, shadcn/ui rules.
9. `UI_SPECIFICATIONS.md` — page-level behavior and states.
10. `DOMAIN_MODEL_AND_ERD.md` — entities, relationships, invariants.
11. `API_CONTRACTS.md` — API boundaries and response conventions.
12. `TECHNICAL_ARCHITECTURE.md` — stack, boundaries, project structure.
13. `DEPENDENCIES.md` — version policy and baseline.
14. `STATE_AND_DATA_FETCHING.md` — client/server state rules.
15. `TESTING_AND_QUALITY.md` — testing strategy and quality gates.
16. `SECURITY_AND_AUTHORIZATION.md` — roles, permissions, server-side enforcement.
17. `SIMULATION_SPEC.md` — synthetic telemetry and scenario engine.
18. `ROADMAP_AND_APPROVAL_GATES.md` — staged delivery plan.
19. `ACCEPTANCE_CRITERIA.md` — cross-cutting acceptance checklist.
20. `DECISIONS_AND_OPEN_QUESTIONS.md` — explicit assumptions and decisions.

## Source-of-truth rules

- `AGENTS.md` governs agent behavior and approval gates.
- This directory governs product and engineering intent.
- If two documents conflict, do not choose silently. Raise the conflict and request a decision.
- A later user-approved decision supersedes this baseline. Update the relevant document in the same approved increment.
- These docs are a starting specification, not authorization to implement everything.

## Product boundaries

RELAYOPS is a synthetic-data portfolio demonstration. It is not a real healthcare logistics platform, a certified cold-chain monitoring system, or a substitute for quality/regulatory judgment.

## Current implementation status

No implementation is authorized by this package alone. Start with repository inspection and propose Increment 0. Wait for explicit approval.
