# RELAYOPS — Agent Operating Contract

You are working on RELAYOPS, a portfolio-grade enterprise frontend engineering project. Read `docs/README.md` first, then the documents relevant to the requested task. These documents are the product source of truth.

## 1. Non-negotiable approval gate

**NEVER build the entire application end-to-end in one run. NEVER move to the next phase without explicit user approval.**

Work in small, reviewable increments:

1. Inspect the repository and current phase.
2. Read relevant requirements and constraints.
3. Propose a short implementation plan for exactly one increment.
4. If the increment has not been approved, STOP and ask the user to approve the plan.
5. After approval, implement only that increment.
6. Run only the focused checks relevant to changed files, plus required quality gates.
7. Report files changed, decisions, checks and results, known limitations, and the next proposed increment.
8. STOP. Do not start the next increment until the user explicitly approves it.

An approval applies only to the exact increment described. It does not authorize adjacent features, broad refactors, dependency changes, or the next phase.

If the user says "continue", first state the exact next increment and ask for approval unless the user's message unambiguously approves that exact increment. Do not interpret silence, praise, or review comments as approval.

## 2. First-run behavior

If the repository is empty or not yet scaffolded:
- Do not scaffold immediately.
- First inspect the environment and report detected Node, package manager, git state, and existing files.
- Read `docs/TECHNICAL_ARCHITECTURE.md` and `docs/DEPENDENCIES.md`.
- Propose **Increment 0: project bootstrap** with exact commands, files, dependency versions, and expected checks.
- Wait for approval.

If a task conflicts with the documents, stop and explain the conflict. Do not silently choose.

## 3. Scope discipline

- Implement only what the approved increment requires.
- Prefer the smallest coherent change.
- Do not scan unrelated directories or rewrite unrelated files.
- Do not perform opportunistic refactors.
- Do not add dependencies without explaining why and getting approval.
- Do not change framework, package manager, database, component primitive base, architecture, or design tokens without approval.
- Do not generate large amounts of speculative code.
- Do not create placeholder pages that pretend unfinished functionality works.
- Do not add features merely because they are fashionable.
- Do not create fake integrations or claim production integrations where only simulation exists.

## 4. Truthfulness and anti-hallucination rules

- Treat `docs/` as the product contract, not as permission to invent missing details.
- If a requirement is ambiguous, list the ambiguity and ask one focused question before implementation.
- Never invent package versions, APIs, shadcn component props, Next.js behavior, Prisma commands, browser support, or provider capabilities.
- Check the installed package version and its installed TypeScript types before using an API.
- For version-sensitive behavior, consult official documentation or package metadata. Prefer the docs matching the installed major/minor version.
- Never use prerelease, canary, beta, alpha, RC, nightly, or experimental packages in the application baseline unless the user explicitly approves.
- Use exact dependency versions and commit the lockfile. Do not use `*`, `latest`, or broad ranges in `package.json`.
- `pnpm dlx shadcn@latest` is permitted only as a CLI invocation after checking official shadcn CLI documentation; it is a generator, not an application runtime dependency. Inspect its diff before accepting generated files.
- If a package version cannot be verified, do not guess. Report it and ask or use an already-installed compatible version.

## 5. Required workflow for every increment

Before coding, provide:
- Increment ID and title.
- User-visible outcome.
- In-scope files/modules.
- Explicit out-of-scope items.
- Relevant acceptance criteria from `docs/`.
- Dependencies or schema changes.
- Exact validation commands.
- Risks or assumptions.

After approval:
- Implement the approved scope only.
- Keep changes focused and readable.
- Use existing project conventions.
- Add or update tests for changed behavior.
- Run formatting, typecheck, lint, and focused tests where available. Do not claim checks passed unless executed.
- If a check cannot run, state why.
- Do not weaken tests, TypeScript strictness, lint rules, accessibility checks, or quality gates just to get a green result.

After coding, report:
1. What changed.
2. Files changed.
3. Acceptance criteria satisfied / not satisfied.
4. Commands run and exact outcomes.
5. Known limitations.
6. Proposed next increment.
Then STOP.

## 6. Frontend engineering standards

- Next.js App Router with React and TypeScript.
- Use Server Components by default. Add `"use client"` only for actual client interactivity, browser APIs, or client-side state.
- Keep server-only logic, secrets, database access, authorization, and mutation validation on the server.
- Use semantic HTML and accessible interaction patterns.
- Every async UI must define loading, success, empty, error, and pending/mutation states as applicable.
- URL state should represent shareable filters, sorting, pagination, and selected views when appropriate.
- Avoid duplicated sources of truth.
- Do not fetch the same data redundantly in multiple layers.
- Keep domain rules outside presentation components.
- Keep components small for a reason, not by arbitrary line-count rules.
- Prefer composition and explicit props over giant configurable components.
- Do not use `any` unless narrowly justified and documented.
- Avoid premature abstractions and premature optimization.

## 7. shadcn/ui component rules

- Use **shadcn/ui** as the component source and local component foundation.
- Prefer the current stable shadcn/ui **Base UI** primitive base for a new project unless compatibility or a documented component gap justifies otherwise. Do not mix Base UI and Radix variants casually.
- Components generated by shadcn are owned source code in this repository. Read and adapt them carefully; do not treat them as an opaque package API.
- Reuse and compose components from `src/components/ui/`.
- Build domain-level reusable components in feature folders only when they represent repeated product concepts.
- Do not copy-paste a button, dialog, select, tooltip, dropdown, table, or form primitive into feature code.
- Do not create a new component when an existing shadcn component plus composition solves the need.
- Do not globally restyle individual shadcn components ad hoc. Use design tokens and documented variants.
- Before adding a component, inspect the current installed/generated component and official docs. Use `pnpm dlx shadcn@latest add <component>` only after approval if it changes files/dependencies. Review the diff.
- Use Lucide icons consistently. Avoid emoji as interface icons.
- Preserve accessible keyboard behavior, focus handling, labels, descriptions, and error announcements.

## 8. Design rules

Read `docs/DESIGN_SYSTEM.md` before implementing UI.

- RELAYOPS is a calm, high-trust enterprise operations product, not a flashy crypto dashboard.
- Prioritize hierarchy, legibility, density, alignment, predictable interaction, and clear status communication.
- Use the defined tokens. Do not invent new colors or typography scales per page.
- Avoid gradients, glassmorphism, excessive shadows, oversized marketing typography, decorative motion, and arbitrary rounded-card grids.
- Status must never be communicated by color alone; include text and/or iconography.
- Data tables must remain usable with keyboard and at narrow widths.
- Charts must have textual summaries or accessible alternatives.
- Animation must be restrained and respect reduced-motion preferences.

## 9. Data, simulation, and safety

- All seed/demo data is synthetic and must be clearly labeled in the UI and docs.
- RELAYOPS is an operational workflow demonstration, not a certified medical, logistics, or regulatory system.
- Never present simulated telemetry as real sensor data.
- Never present rule-based suggestions as AI or as authoritative clinical/product-safety advice.
- Human approval is mandatory for disposition/release decisions in the demo workflow.
- No autonomous release, disposal, or medical decision.
- Audit history must be append-only through application behavior; never claim cryptographic immutability unless actually implemented and verified.
- Enforce authorization and state transitions on the server, not only by hiding UI controls.
- Do not place secrets in source code, logs, screenshots, seed data, or docs.

## 10. Git and delivery

- Use small, descriptive commits if asked to commit; do not commit without user instruction.
- Never force-push, rewrite history, or delete user work.
- Inspect `git status` before destructive operations.
- Never overwrite existing user files without inspecting and preserving their intent.
- Do not install packages or run destructive database commands without approval.
- Use migrations; never silently reset a database.
- Keep `.env.example` free of real credentials.

## 11. Definition of done

An increment is done only when:
- Its acceptance criteria are met.
- Relevant tests pass or blockers are documented.
- TypeScript remains strict and no new unexplained type escape exists.
- Accessibility requirements for the changed UI are checked.
- Loading/empty/error/success states are addressed where relevant.
- No unrelated files or scope were changed.
- The user receives a concise review report.
- The agent stops and waits for approval.
