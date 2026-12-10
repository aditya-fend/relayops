# Testing and Quality Strategy

## Testing pyramid

### Unit tests
- Severity and SLA calculations.
- Incident state transition rules.
- Policy matching rules.
- Telemetry aggregation/formatting.
- Permission predicates.
- Input validation schemas.

### Component tests
- StatusBadge variants and accessible names.
- Filter controls and URL synchronization.
- Data table loading/empty/error states.
- Dialog focus and keyboard behavior.
- Form validation and server error mapping.
- Timeline ordering and labels.

### Integration tests
- Incident assignment.
- Corrective action submission.
- Approval/rejection.
- Audit event creation.
- Unauthorized mutation rejection.
- Simulation event processing.

### End-to-end tests
Critical happy paths:
1. Coordinator finds and assigns a critical incident.
2. Quality Officer investigates and submits corrective action.
3. Authorized reviewer approves/rejects with reason.
4. Incident resolves only when required conditions are met.
5. Simulation creates a deterministic incident and visible evidence.

Critical negative paths:
- Unauthorized role cannot assign/approve.
- Requester cannot self-approve.
- Invalid transition returns conflict.
- Missing required reason is rejected.
- Telemetry unavailable does not crash detail page.
- API failure preserves recoverable form input.

## Accessibility checks

- Keyboard-only pass for primary workflows.
- Automated axe checks for key pages.
- Focus order and focus return for dialogs.
- Labels and descriptions.
- Table semantics.
- Live region behavior.
- Reduced motion behavior.
Automated checks do not replace manual review.

## Quality gates

Before an increment is considered done, run applicable checks:
- `pnpm typecheck`
- `pnpm lint`
- `pnpm test`
- `pnpm build`
- targeted Playwright tests when E2E is present

Do not invent scripts; inspect `package.json` first. Do not run the full suite for a trivial isolated change unless required by the approved plan. Record exact outcomes.

## Definition of done

- Acceptance criteria satisfied.
- Tests added/updated.
- No known console errors in the affected flow.
- Responsive behavior checked.
- Keyboard and focus behavior checked.
- Loading/empty/error states handled.
- No misleading fake behavior.
- Documentation updated if contract changed.
