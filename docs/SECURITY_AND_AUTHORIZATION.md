# Security and Authorization

This is a portfolio demo, but security boundaries must be real in the application architecture.

## Roles

| Capability | Coordinator | Quality Officer | Supervisor | Admin |
|---|---:|---:|---:|---:|
| View overview | Yes | Yes | Yes | Yes |
| View shipments | Yes | Yes | Yes | Yes |
| View incidents | Yes | Yes | Yes | Yes |
| Assign incidents | Yes | Limited/No by default | Yes | Yes |
| Add investigation findings | No | Yes | Read/review | Yes |
| Propose corrective action | No | Yes | No | Yes |
| Approve/reject action | No | Yes, if not proposer | Yes, if authorized | Yes, if not proposer |
| Escalate/reassign | No | No | Yes | Yes |
| View audit log | Limited | Related cases | Yes | Yes |
| Manage users/roles | No | No | No | Yes |
| Run simulation | Demo permission | Demo permission | Yes | Yes |

This is a proposed demo matrix. Implement only after confirming the role rules in an approved increment.

## Mandatory controls

- Enforce authentication and authorization on server-side reads and mutations.
- Never trust role, user ID, organization ID, owner ID, or approval decision supplied by the browser.
- Scope all records to the authenticated organization.
- Validate state transitions on the server.
- Enforce separation of duties for approval by default.
- Use secure, HTTP-only, same-site cookies through a vetted auth implementation.
- Protect mutations against CSRF according to the selected auth/route approach.
- Rate-limit sensitive endpoints if the chosen deployment supports it.
- Validate all input and bound query sizes.
- Avoid leaking whether protected resources exist where that matters.
- Store secrets only in environment variables.
- Redact sensitive details from logs.

## Audit requirements

- Audit actor comes from authenticated server context.
- Audit timestamp is server-generated.
- Audit writes occur in the same transaction as the protected state mutation where feasible.
- Normal roles cannot update/delete audit entries.
- Record meaningful before/after values without storing secrets.
- Do not claim tamper-proof or cryptographic immutability.

## Demo safety

- No actual patient names, health records, medicine lot data, or real facility information.
- Fictional labels only.
- Visible disclaimer that the application is a synthetic portfolio simulation.
