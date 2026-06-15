# Phase 0: Foundation and Documentation

## Why Phase 0 exists

Phase 0 creates an explicit technical baseline before implementation begins. The existing HospitalSH behavior must first be understood, bounded, and documented so that framework choices do not silently change business behavior or expand scope.

The phase also separates repository setup from application and infrastructure setup. This keeps early decisions reviewable and prevents premature dependencies, database objects, or credentials from becoming part of the foundation.

## Architecture decision

HospitalSH v2 will be a modular TypeScript monorepo managed with npm workspaces. The intended runtime architecture is:

- Next.js App Router for the web frontend.
- NestJS or a dedicated TypeScript API layer for the business backend.
- Supabase for PostgreSQL, authentication, storage, and related infrastructure.
- Shared TypeScript types and Zod schemas for approved contracts.

The system will remain a modular monorepo rather than being divided into microservices.

## Monorepo structure

```text
apps/
  web/                 Future Next.js application
  api/                 Future TypeScript backend/API
packages/
  contracts/           Shared request, response, and domain contracts
  database/            Future database integration and migrations
  config/              Shared configuration and tooling
docs/                  Architecture, contracts, schema, and migration records
scripts/               Repository validation and maintenance scripts
```

## Responsibilities

### Applications

`apps/web` will render the user interface and consume approved backend contracts. It must not become a second, independent business backend.

`apps/api` will enforce authorization, validation, workflows, transactions, and access boundaries for sensitive operational data.

### Packages

`packages/contracts` will hold framework-neutral TypeScript types and Zod schemas shared across application boundaries.

`packages/database` will hold future server-side database integration, migration assets, and data access conventions. It contains no schema in Phase 0.

`packages/config` will hold shared TypeScript, lint, formatting, and build configuration when those tools are introduced.

## Security rules

- Never commit real environment values or secrets.
- Keep `SUPABASE_SECRET_KEY` and `DATABASE_URL` server-only.
- Treat `NEXT_PUBLIC_*` variables as publicly visible browser configuration.
- Do not allow direct client access to sensitive tables without reviewed RLS policies and approved contracts.
- Enforce hospital and department row-level isolation.
- Define API contracts and authorization requirements before frontend integration.

## Intentionally not implemented

- Supabase packages or client initialization.
- Next.js or NestJS application scaffolding.
- Database tables, migrations, policies, or seed data.
- TypeScript domain contracts or Zod schemas.
- Authentication, authorization, or business workflows.
- Real environment values.
- Any feature beyond the existing HospitalSH scope.

## Phase 0 checklist

- [x] Confirm the project root and inspect existing content.
- [x] Create the monorepo directory skeleton.
- [x] Configure npm workspaces without installing packages.
- [x] Add repository hygiene and environment templates.
- [x] Record architecture, security, scope, and risk decisions.
- [x] Define the phased rebuild roadmap.
- [x] Add safe Phase 0 validation scripts.
- [x] Leave application, infrastructure, and business implementation for later phases.
