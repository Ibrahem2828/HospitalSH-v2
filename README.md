# HospitalSH v2

HospitalSH v2 is a documentation-first TypeScript rebuild of the existing HospitalSH healthcare administration system. The goal is to preserve the current system's behavior while replacing the Laravel/Blade monolith with a maintainable, modular architecture.

## Current phase

Phase 0: Foundation and documentation.

This phase establishes repository boundaries, records architecture decisions, and defines the rebuild roadmap. It intentionally contains no application scaffolding, dependencies, database schema, or business logic.

## Architecture decision

HospitalSH v2 will use a modular npm-workspace monorepo:

- `apps/web`: future Next.js App Router frontend.
- `apps/api`: future NestJS or dedicated TypeScript API.
- `packages/contracts`: shared TypeScript types and Zod schemas.
- `packages/database`: future database integration, migrations, and server-side data access.
- `packages/config`: shared tooling and configuration.

This is a modular monorepo, not a microservices system.

## Platform responsibilities

Supabase will provide PostgreSQL, authentication, storage, and supporting infrastructure. It is not the complete business backend.

The TypeScript backend will own authorization enforcement, validation, workflows, transaction boundaries, audit-sensitive operations, and approved access to healthcare, inventory, purchasing, and reporting data.

## Scope rule

The rebuild must preserve the same existing features only. No feature expansion or unapproved scope changes are permitted.

## Phase 0 output

```text
HospitalSH-v2/
|-- apps/
|   |-- web/
|   `-- api/
|-- packages/
|   |-- contracts/
|   |-- database/
|   `-- config/
|-- docs/
|-- scripts/
|-- .editorconfig
|-- .env.example
|-- .gitignore
|-- package.json
`-- README.md
```

## Commands

```bash
npm run phase0:check
npm run docs:check
```

The `typecheck`, `lint`, and `test` scripts are safe placeholders until application packages exist.

## Next phase

Phase 1 will configure Supabase and scaffold the applications. Package installation and real environment configuration belong to that phase, not Phase 0.
