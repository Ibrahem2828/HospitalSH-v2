# HospitalSH v2

HospitalSH v2 is a documentation-first TypeScript rebuild of the existing HospitalSH healthcare administration system. The goal is to preserve the current system's behavior while replacing the Laravel/Blade monolith with a maintainable, modular architecture.

## Current phase

Phase 1: Supabase setup and application scaffolding.

The repository now contains executable Next.js and NestJS shells, health checks, and public-key-only Supabase SSR helpers. It still contains no business modules or database schema.

## Architecture decision

HospitalSH v2 will use a modular npm-workspace monorepo:

- `apps/web`: Next.js App Router frontend shell.
- `apps/api`: NestJS API shell.
- `packages/contracts`: shared TypeScript types and Zod schemas.
- `packages/database`: future database integration, migrations, and server-side data access.
- `packages/config`: shared tooling and configuration.

This is a modular monorepo, not a microservices system.

## Platform responsibilities

Supabase will provide PostgreSQL, authentication, storage, and supporting infrastructure. It is not the complete business backend.

The TypeScript backend will own authorization enforcement, validation, workflows, transaction boundaries, audit-sensitive operations, and approved access to healthcare, inventory, purchasing, and reporting data.

## Scope rule

The rebuild must preserve the same existing features only. No feature expansion or unapproved scope changes are permitted.

## Application commands

Install dependencies from the repository root, then run either application:

```bash
npm install
npm run dev:web
npm run dev:api
```

The web application runs on `http://localhost:3000` and the API defaults to `http://localhost:3001`. `npm run dev` starts both processes.

## Validation

```bash
npm run phase0:check
npm run phase1:check
npm run docs:check
npm run typecheck
npm run lint
npm test
npm run build
```

## Repository structure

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

## Not implemented yet

- Database schema, migrations, tables, or seed data.
- Real authentication screens, roles, or permissions.
- Business modules including patients, clinical workflows, inventory, purchasing, and reports.
- API database or Supabase administrative integration.
- Real environment values.

## Next phase

Phase 2 will design the database schema from verified existing HospitalSH behavior before any database objects are created.
