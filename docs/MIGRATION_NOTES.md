# Migration Notes

## Status

Phase 0 establishes the migration record. No data migration scripts, imports, exports, or database changes are included.

## Migration principles

- Preserve existing behavior and data meaning before improving internal structure.
- Inventory the current Laravel schema, models, relationships, enums, validation rules, and reports.
- Record source-to-target mappings and transformations explicitly.
- Use repeatable migration scripts with dry-run and reconciliation support.
- Preserve source identifiers where required for traceability.
- Validate record counts, totals, balances, and representative workflows.
- Plan rollback and cutover procedures before production migration.
- Never use production secrets or data in committed fixtures.

## High-risk migration areas

Inventory balances and movements, purchase order totals, historical clinical records, role assignments, hospital/department ownership, and reports require targeted reconciliation.

Detailed mappings will be added only after the existing database and application behavior are available for analysis.
