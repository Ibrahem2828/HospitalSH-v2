# Permissions Matrix

## Status

Phase 0 template. Roles, permissions, and assignments have not been implemented or finalized.

## Principles

- Preserve existing authorization behavior unless a documented defect requires an approved correction.
- Deny access by default.
- Enforce authorization in the backend, not only in navigation or UI controls.
- Scope access by hospital and department where applicable.
- Review direct Supabase access separately under RLS.
- Separate read, create, update, delete, approve, and report/export capabilities when current behavior distinguishes them.

## Future matrix format

| Module | Action | Role/permission | Hospital scope | Department scope | Sensitive fields | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| To be analyzed | To be analyzed | To be analyzed | Required review | Required review | Required review | Existing behavior only |

The completed matrix will be produced during auth and permissions phases from verified current-system behavior.
