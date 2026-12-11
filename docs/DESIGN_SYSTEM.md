# RELAYOPS Design System

**Design intent:** Calm, precise, high-trust enterprise operations software. The interface should feel like a mature operational tool: clear, restrained, dense where useful, and never visually noisy.

## 1. Visual principles

- Clarity before decoration.
- Strong information hierarchy.
- Consistent spacing and alignment.
- Neutral surfaces; semantic color reserved for status and emphasis.
- Dense data remains readable.
- Clear distinction between navigation, content, and contextual actions.
- Every component must have hover, focus-visible, disabled, loading, and error behavior where applicable.
- Use motion only to communicate state or spatial relationships.

## 2. Component foundation

Use **shadcn/ui** components stored locally in `src/components/ui/`. Prefer the stable Base UI primitive base for a new project. Keep the chosen base consistent; do not mix Base UI and Radix implementations without explicit approval.

**Chosen setup (D-013):** shadcn style `base-nova`, Base UI primitives via the stable `@base-ui/react` package (not the `@base-ui/react` release candidate line), base color `neutral`, CSS variables enabled, RSC enabled. Do not use `@base-ui-components/react` (RC).

Required component families (add only when a page needs them):
- Button, Badge, Card, Separator, Skeleton.
- Input, Textarea, Label, Select, Checkbox, Switch.
- Form field patterns with validation messages.
- Table, Tabs, Tooltip, Popover, Dropdown Menu.
- Dialog, Alert Dialog, Sheet, Drawer.
- Calendar/Date Picker only if a real date filtering need exists.
- Toast/Sonner or equivalent notification component, selected once.
- Breadcrumb, Sidebar/navigation primitives.
- Command/search pattern only if needed.

Use shadcn components as the foundation, then compose product-specific components. Do not rebuild primitive behavior manually.

## 3. Design tokens

These are initial design decisions, not a mandate to use arbitrary raw values. Implement them as CSS variables and map them into Tailwind v4 theme tokens.

### Color palette

| Token | Light value | Use |
|---|---|---|
| `--background` | `#F7F8FA` | App canvas |
| `--foreground` | `#17212B` | Primary text |
| `--card` | `#FFFFFF` | Main surfaces |
| `--card-foreground` | `#17212B` | Surface text |
| `--popover` | `#FFFFFF` | Menus/dialog surfaces |
| `--popover-foreground` | `#17212B` | Popover text |
| `--primary` | `#1D4ED8` | Primary actions and links |
| `--primary-foreground` | `#FFFFFF` | Text on primary |
| `--secondary` | `#E9EEF4` | Secondary surfaces |
| `--secondary-foreground` | `#263445` | Secondary text |
| `--muted` | `#EEF1F5` | Muted surfaces |
| `--muted-foreground` | `#5D6B7A` | Secondary text |
| `--accent` | `#E8F0FE` | Subtle selected state |
| `--accent-foreground` | `#1E40AF` | Accent text |
| `--destructive` | `#B42318` | Destructive/error |
| `--border` | `#DCE2E9` | Borders |
| `--input` | `#DCE2E9` | Input borders |
| `--ring` | `#3B82F6` | Focus ring |

### Semantic status colors

Use status colors with text labels and/or icons. Do not use color alone.

| Meaning | Foreground | Soft background |
|---|---|---|
| Critical | `#B42318` | `#FEE4E2` |
| Warning | `#8A5A00` | `#FFF4CC` |
| Success | `#067647` | `#D1FADF` |
| Informational | `#175CD3` | `#D1E9FF` |
| Neutral | `#475467` | `#EAECF0` |

Check contrast in actual component combinations. Adjust tokens if contrast fails; record the change.

**Contrast correction (Increment 1A):** the warning foreground was `#9A6700`, which is 4.42:1 on the `#FFF4CC` soft background — below WCAG AA 4.5:1 for normal text. It was changed to `#8A5A00` (5.38:1). All status foreground/soft-background pairs and foreground/card pairs were verified at ≥4.5:1.

### Dark mode

Dark mode is not MVP unless approved. If introduced later, define a complete semantic token set rather than applying a generic inversion.

The MVP ships a single light theme. There is no `prefers-color-scheme` auto-dark block; adding one would bypass the approved token set.

## 4. Typography

- Preferred UI font: Geist Sans or system sans-serif fallback.
- Monospaced font: Geist Mono or system monospace for IDs, timestamps, and telemetry values.
- Use tabular numerals for metrics and aligned numeric columns.
- Page title: 24–28px, semibold.
- Section title: 16–18px, semibold.
- Body: 14px–16px.
- Dense table/supporting text: 12px–14px, never below readable contrast/size.
- Labels: 12px–13px, medium.
- Avoid oversized hero typography inside the authenticated operations product.

## 5. Spacing and shape

- Base spacing unit: 4px.
- Common spacing: 4, 8, 12, 16, 20, 24, 32px.
- Main content padding: 24px desktop, 16px tablet, 12–16px mobile.
- Card radius: 10–12px.
- Input/button radius: 7–9px.
- Avoid excessive pill shapes; reserve full pills for compact status badges where appropriate.
- Borders are preferred over heavy shadows.
- Shadows should be subtle and used for elevation, not decoration.

## 6. Layout

- Desktop shell: fixed/collapsible sidebar + top bar + scrollable content.
- Main content max width: allow data-heavy pages to use available width; do not constrain operational tables like marketing pages.
- Use consistent page header pattern: title, concise description, contextual actions.
- Use responsive grid only when content benefits from it.
- Avoid arbitrary card grids for every section.
- Keep table column priorities clear at smaller breakpoints.

## 7. Data visualization

- Charts answer a specific question; do not add decorative charts.
- Always show title, time range, units, and legend where needed.
- Use accessible tooltip content and a textual summary/table alternative.
- Temperature chart must show configured threshold bands and synthetic-data label.
- Do not imply that a chart is real-time unless the data stream is actually updating.
- Avoid excessive colors; use semantic series and clear labels.

## 8. Interaction states

Every interactive component must consider:
- Default.
- Hover.
- Focus-visible.
- Active/pressed.
- Disabled.
- Loading/pending.
- Invalid/error.
- Empty/no-results where applicable.

Dialogs:
- Trap focus correctly.
- Have an accessible title and description.
- Close with Escape where appropriate.
- Return focus to the trigger.
- Confirm high-impact actions.

Forms:
- Visible labels.
- Helpful descriptions.
- Inline errors linked to fields.
- Preserve input after recoverable server errors.
- Distinguish field validation from server failure.

## 9. Motion

- Prefer 120–180ms transitions for small UI state changes.
- No decorative parallax or animated backgrounds.
- Do not animate large data tables or charts unnecessarily.
- Respect reduced motion.
- Loading indicators must not be the only feedback for long operations; provide status text.

## 10. shadcn composition conventions

- Primitive components: `src/components/ui/*`.
- Shared product components: `src/components/shared/*` (only genuinely cross-feature).
- Feature components: `src/features/<feature>/components/*`.
- Variants should be explicit and typed.
- Use `cn()` for class composition. `cn` comes from the `cn` package and is re-exported from `@/lib/utils`; generated Base UI components import it directly from `cn`. Do not introduce `clsx` or `tailwind-merge`.
- Use semantic tokens (`bg-background`, `text-muted-foreground`, `ring-ring`, `bg-status-critical-soft`) rather than raw hex values or Tailwind palette colors in components.
- Token names follow the `--color-<semantic>` convention mapped in `globals.css`; status colors use `--color-status-<name>` and `--color-status-<name>-soft`.
- Do not fork a component to change one class; use supported variants or a documented wrapper.
- If generated shadcn source needs edits, keep changes minimal and reviewable.
- Prefer composition over giant `DataTable` components with dozens of booleans.

## 11. Required initial component inventory

Create only when the approved page needs them:
- AppSidebar, AppHeader, PageHeader.
- StatusBadge, SeverityBadge.
- DataTable shell and empty-state pattern.
- FilterBar.
- MetricCard.
- Timeline.
- ConfirmActionDialog.
- FormField wrapper.
- LoadingSkeleton, ErrorState, EmptyState.
- SyntheticDataNotice.

Do not implement all inventory items in a single bootstrap increment.
