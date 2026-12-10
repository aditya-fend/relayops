# Cross-Cutting Acceptance Criteria

## Product behavior
- [ ] Every visible action has a real, defined behavior.
- [ ] No dead buttons or fake integrations.
- [ ] All synthetic content is labeled.
- [ ] Critical workflow is reproducible from seeded data.
- [ ] Human approval gates cannot be bypassed.
- [ ] Incident lifecycle and allowed transitions are enforced server-side.

## Frontend quality
- [ ] Semantic HTML and accessible names.
- [ ] Keyboard access for core workflows.
- [ ] Visible focus states.
- [ ] Responsive behavior at mobile/tablet/desktop.
- [ ] Loading, empty, error, pending, stale states where applicable.
- [ ] Status not communicated by color alone.
- [ ] Forms preserve input after recoverable failure.
- [ ] Charts have textual/accessible summaries.

## Engineering
- [ ] Strict TypeScript.
- [ ] Domain rules separated from presentation.
- [ ] No unexplained `any` or ignored errors.
- [ ] Tests cover important rules and flows.
- [ ] API input validation and server authorization.
- [ ] Database migrations are safe and reviewed.
- [ ] No secrets committed.
- [ ] No unapproved dependency changes.

## Delivery
- [ ] README setup instructions work.
- [ ] `.env.example` contains placeholders only.
- [ ] Architecture and API docs match implementation.
- [ ] Test commands and results are documented.
- [ ] Known limitations are honest and visible.
- [ ] Agent has stopped at the approval gate.
