# Non-Functional Requirements

## Accessibility
- Target WCAG 2.2 AA practices for implemented flows; do not claim certification.
- Full keyboard access for navigation, menus, dialogs, tables, forms, and primary workflows.
- Visible focus indicator.
- Semantic landmarks, headings, labels, table headers, and form descriptions.
- Errors must be programmatically associated with fields.
- Dynamic status updates must be announced appropriately without excessive live-region noise.
- Respect `prefers-reduced-motion`.
- Status cannot rely on color alone.

## Responsive behavior
- Support narrow mobile, tablet, laptop, and wide desktop.
- No page-level horizontal overflow at common viewport sizes.
- Data tables may use controlled horizontal scrolling or responsive alternative layouts.
- Preserve task-critical actions on mobile.

## Performance
- Avoid unnecessary client components and large client bundles.
- Use server rendering where appropriate.
- Paginate large lists.
- Avoid unbounded telemetry queries.
- Avoid redundant requests and unnecessary rerenders.
- Measure before optimizing; document measurements rather than inventing performance claims.

## Reliability and resilience
- Every network operation has pending, success, and failure behavior.
- Handle empty datasets and partial/missing telemetry.
- Distinguish stale data from current data.
- Avoid optimistic updates for high-impact state transitions unless rollback and conflict behavior are designed.
- Show retry options when safe.

## Maintainability
- Strict TypeScript.
- Domain rules separate from presentation.
- Shared design tokens.
- Reusable components with explicit contracts.
- Tests for critical transitions.
- No unexplained `any`, `@ts-ignore`, or disabled lint rules.

## Browser support
- Validate current stable Chrome, Firefox, and WebKit through Playwright where feasible.
- Do not claim browser compatibility without executing checks.

## Privacy and demo safety
- Synthetic fictional data only.
- No real personal or medical data.
- No real credentials in repository.
- Demo disclaimer visible.
