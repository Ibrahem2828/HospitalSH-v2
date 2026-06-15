# API Contract

## Status

Phase 0 placeholder. No endpoints, schemas, or application code are defined yet.

## Contract-first rules

- Define and review contracts before frontend implementation.
- Represent request and response shapes with shared TypeScript types and Zod schemas.
- Keep contracts independent of database row shapes and framework-specific objects.
- Define authentication, authorization, hospital scope, and department scope for each operation.
- Use consistent success, validation-error, authorization-error, and not-found responses.
- Avoid exposing sensitive database fields merely because they exist.
- Version or deliberately migrate breaking contract changes.

## Future contract sections

Each module contract should document:

- Operation name and purpose.
- HTTP method and route.
- Authentication requirement.
- Required permission.
- Hospital and department scope.
- Request parameters and body schema.
- Response schema.
- Validation and domain errors.
- Side effects and transaction expectations.

Detailed API contracts begin only after the relevant existing behavior has been analyzed.
