# Dependency Baseline and Version Policy

**Audit date:** 2026-12-10  
**Important:** Versions below are a proposed stable baseline based on information available at the audit date. Before scaffolding, the agent MUST verify current stable versions and peer compatibility using official release notes and package metadata. Do not blindly install a version if official metadata contradicts this document.

## Runtime baseline

| Package | Proposed version / line | Policy |
|---|---:|---|
| Node.js | 24 LTS line | Use latest patched LTS 24.x; record exact patch in `.nvmrc`/`.node-version` |
| pnpm | 12.26.0 | Pin exact packageManager version after verification |
| next | 16.5.1 | Stable release line; exact pin |
| react | 19.3.1 | Stable release line; exact pin |
| react-dom | 19.3.1 | Match React exactly |
| typescript | 6.0.3 | Pinned. `7.0.2` rejected: `eslint-config-next@16.5.1` peer is `typescript >=4.8.4 <6.1.0` |
| tailwindcss | 4.3.5 | Stable v4 line |
| @tailwindcss/postcss | 4.3.5 | Match Tailwind v4 line |
| prisma | 7.10.1 | Prisma ORM 7 GA only; exact pin |
| @prisma/client | 7.10.1 | Match Prisma CLI exactly |
| zod | 4.6.7 | Verify current stable and integrations |
| @tanstack/react-query | 5.108.4 | Optional; use for client server-state only where justified |
| react-hook-form | 7.93.0 | Optional; use for complex forms |
| recharts | 3.11.3 | Optional; use only for telemetry chart |
| lucide-react | verify latest stable | Exact pin after package metadata check |

## Development and testing baseline

| Package | Proposed version / line | Policy |
|---|---:|---|
| vitest | 5.1.2 | Verify Node/TypeScript compatibility |
| @playwright/test | 1.65.2 | Exact pin; install matching browsers |
| @testing-library/react | verify latest stable | Exact pin after verification |
| @testing-library/user-event | verify latest stable | Exact pin after verification |
| @testing-library/jest-dom | verify latest stable | Exact pin after verification |
| eslint | verify Next-compatible stable | Use Next-supported config |
| prettier | 3.10.2 | Optional; use only if chosen as formatter |
| @axe-core/playwright | verify latest stable | Exact pin after verification |

## shadcn/ui

shadcn/ui is a source-code generator, not a runtime UI package in the usual sense. Generated components live in this repository.

- Use official CLI docs: https://ui.shadcn.com/docs/cli
- Use `pnpm dlx shadcn@latest init` only after confirming current CLI instructions.
- For a new project, use the stable Base UI primitive base unless a documented reason requires Radix.
- Inspect `components.json`, generated package changes, and every generated diff.
- Do not run `add --all`.
- Add only components needed for the approved increment.
- Do not assume component APIs from memory; inspect generated source and version-matched docs.

## Verification commands

Before install, verify package metadata:

```bash
node --version
pnpm --version
pnpm view next version
pnpm view react version
pnpm view react-dom version
pnpm view typescript version
pnpm view tailwindcss version
pnpm view @tailwindcss/postcss version
pnpm view prisma@7 version
pnpm view @prisma/client@7 version
pnpm view zod version
pnpm view vitest version
pnpm view @playwright/test version
```

Also inspect peer dependencies for framework-sensitive packages:

```bash
pnpm view <package-name>@<verified-version> peerDependencies
```

If a listed version is not available as stable, do not use a prerelease substitute. Identify the latest compatible stable version, explain the discrepancy, update this document only within an approved dependency-baseline increment, and wait for approval.

## Locking rules

- Exact versions in `package.json`; no `^` or `~` for this project.
- Commit `pnpm-lock.yaml`.
- Pin Node and pnpm patch/minor versions in project metadata.
- Never use `@latest` for application dependencies.
- CLI generator invocation is the exception only when official docs recommend it; inspect and review output.
- Never silently upgrade dependencies during feature work.

## Prisma warning

Prisma ORM 8 is a release-candidate line as of the audit date. Use Prisma ORM 7 GA for this project. Pin both `prisma` and `@prisma/client` to the same verified 7.x release. Do not mix Prisma 8 CLI with Prisma 7 client or commands.
