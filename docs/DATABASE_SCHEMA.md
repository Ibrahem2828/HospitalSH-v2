# Database Schema

## Status

Phase 0 documentation only. No tables, SQL, migrations, RLS policies, or seed data are created in this phase.

## Design principles for Phase 2

- Model only features already present in HospitalSH.
- Use explicit primary keys, foreign keys, constraints, and timestamps.
- Make hospital and department ownership visible where isolation requires it.
- Prefer database constraints for invariant data integrity.
- Keep authentication identity separate from staff profile and business-role data.
- Define auditable inventory and purchasing changes with transactional consistency.
- Review deletion and retention behavior for healthcare and financial records.
- Design RLS together with backend authorization; neither replaces the other.

## Planned domain groups

The future schema analysis will cover identity and authorization, organization, medical registry, clinical workflows, therapy, inventory, purchasing, and reports. This grouping is conceptual and does not define tables in Phase 0.

## Required review before implementation

Every schema area must be mapped to the existing Laravel models, migrations, relationships, validations, and report queries before database objects are approved.
