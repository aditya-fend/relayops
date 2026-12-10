# State Management and Data Fetching

## State categories

1. **Server state:** shipments, incidents, telemetry, policies, audit records. Server is authoritative.
2. **URL state:** shareable filters, search terms, sorting, pagination, selected time range.
3. **Local UI state:** open dialog, selected tab, expanded row, temporary form input.
4. **Form state:** user input, validation, dirty/submitting state.
5. **Simulation state:** active run, pause/resume state, emitted event cursor. Persist authoritative run state server-side if multi-client consistency is needed.

## Rules

- Do not mirror server data into global client state without a concrete reason.
- Use React Server Components for initial secure reads where practical.
- Use TanStack Query only where client caching, invalidation, polling, or live updates justify it.
- Keep URL filters serializable and deep-linkable.
- Debounce text search where appropriate; do not debounce explicit user actions.
- Define cache invalidation per mutation.
- Do not optimistically update approvals, incident severity, or other high-impact transitions without a designed conflict/rollback model.
- Distinguish `loading` (initial fetch), `pending` (mutation), `refreshing`, `empty`, `error`, and `stale`.
- Avoid race conditions when filters change quickly.
- Handle cancellation/obsolete requests where the chosen fetching library supports it.

## Async UI state matrix

| Operation | Required states |
|---|---|
| Initial list fetch | loading, success, empty, error |
| Detail fetch | loading, success, not found, error |
| Search/filter | pending/refreshing, success, empty, error |
| Mutation | idle, submitting, success, validation error, server error |
| Simulation | idle, running, paused, completed, failed |
| Telemetry | loading, current, stale, unavailable, error |

## Realtime choice

Prefer simple polling for the first functional version if it meets the demo need. Use SSE only after verifying the deployment platform and runtime behavior. Do not add WebSockets or a message broker for a portfolio demo without a demonstrated requirement.
