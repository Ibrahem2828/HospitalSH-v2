# Backend Rebuild Plan

This roadmap preserves existing HospitalSH capabilities without feature expansion. Each phase begins only after its inputs and current-system behavior are sufficiently understood.

## Phase 0: Foundation and documentation

**Goal:** Establish repository structure, architecture boundaries, security rules, and the rebuild roadmap.

**Deliverables:** Monorepo skeleton, npm workspace configuration, environment template, repository hygiene, foundational documentation, and safe validation scripts.

**Done criteria:** Required files and directories exist; package JSON parses; environment placeholders are empty; no applications, dependencies, database objects, secrets, or business logic are introduced.

**Risks:** Premature implementation or undocumented assumptions becoming architecture constraints.

## Phase 1: Supabase setup

**Status:** Complete. Phase 1 validation passed.

**Goal:** Establish the Supabase web integration boundary and executable application foundations without creating database objects or business behavior.

**Deliverables:** Next.js and NestJS application shells, web-scoped Supabase SSR dependencies and helpers, environment examples, health checks, workspace commands, validation scripts, and documented secret handling.

**Done criteria:** Both applications build and report health; public and server-only credential boundaries are documented; Supabase helpers use publishable values only; no secrets, schema, or business features are committed; setup is reproducible.

**Risks:** Secret exposure, incorrect client/server key usage, coupling application logic directly to infrastructure, and the future migration from Next.js 15 middleware to the Next.js 16 proxy convention.

## Phase 2: Database schema design

**Goal:** Design the PostgreSQL schema from verified existing behavior and data relationships.

**Deliverables:** Entity mapping, constraints, indexes, tenancy fields, migration conventions, retention decisions, and reviewed RLS design.

**Done criteria:** Schema documents trace to existing functionality; integrity and isolation rules are explicit; migrations and policies are reviewable and testable.

**Risks:** Missing legacy rules, weak constraints, destructive migration assumptions, and incomplete hospital/department ownership.

## Phase 3: Auth and staff profiles

**Goal:** Implement authentication and connect identities to users/staff profiles.

**Deliverables:** Login/session flows, identity-profile mapping, server authorization context, profile contracts, and auth tests.

**Done criteria:** Valid users can authenticate; disabled or invalid users are rejected; server code resolves trusted staff and organizational context.

**Risks:** Identity/profile confusion, session leakage, account-state mismatches, and exposed server credentials.

## Phase 4: Roles and permissions

**Goal:** Preserve and enforce existing role and permission behavior.

**Deliverables:** Permission model, completed matrix, backend guards/policies, scoped authorization, and RLS alignment where applicable.

**Done criteria:** Protected operations deny by default; approved roles match current behavior; hospital and department isolation tests pass.

**Risks:** UI-only enforcement, privilege escalation, role drift, and contradictory backend/RLS rules.

## Phase 5: Organization modules

**Goal:** Implement hospitals, departments, and price units.

**Deliverables:** Contracts, validation, backend modules, persistence, authorization, and tests for organization records.

**Done criteria:** Existing organization workflows are supported; relationships and scope are enforced; invalid cross-organization actions fail.

**Risks:** Incorrect hierarchy assumptions, orphaned references, and cross-hospital access.

## Phase 6: Medical registry

**Goal:** Implement medical services and patient registry behavior.

**Deliverables:** Service and patient contracts, validation, search/list behavior, backend modules, persistence, and tests.

**Done criteria:** Existing registry workflows and required fields are preserved; sensitive patient access is scoped and audited as required.

**Risks:** Patient data exposure, duplicate identity records, incompatible search behavior, and omitted validation.

## Phase 7: Clinical workflow

**Goal:** Implement visits and consultations.

**Deliverables:** Workflow contracts, status rules, clinical record persistence, authorization, transaction boundaries, and tests.

**Done criteria:** Existing visit and consultation paths work end to end; invalid transitions are rejected; records remain scoped and traceable.

**Risks:** Loss of clinical history, invalid workflow transitions, concurrent edits, and authorization gaps.

## Phase 8: Therapy sessions and service lines

**Goal:** Implement therapy sessions and therapy session services.

**Deliverables:** Session and line-item contracts, calculations inherited from current behavior, backend workflows, persistence, and tests.

**Done criteria:** Session lifecycle and service-line behavior match the existing system; totals and relationships are validated.

**Risks:** Incorrect pricing, duplicate lines, partial updates, and inconsistent session totals.

## Phase 9: Inventory

**Goal:** Implement warehouses, manufacturers, units, items, balances, and movements.

**Deliverables:** Inventory contracts, item catalog, warehouse balances, movement workflows, atomic updates, reconciliation tools, and expanded tests.

**Done criteria:** Every balance change is traceable to a valid movement; concurrent operations preserve invariants; existing stock results reconcile.

**Risks:** Stock drift, race conditions, unit conversion errors, unauthorized warehouse access, and irreproducible adjustments.

## Phase 10: Purchasing

**Goal:** Implement purchase orders and purchase order lines with inventory integration.

**Deliverables:** Order contracts, lifecycle rules, line validation, totals, receiving integration, authorization, transactions, and tests.

**Done criteria:** Existing order workflows are preserved; totals reconcile; receiving produces correct inventory effects exactly once.

**Risks:** Duplicate receipts, incorrect totals, partial transaction failures, and supplier/order data inconsistencies.

## Phase 11: Reports

**Goal:** Reproduce existing operational, clinical, stock, and financial reports.

**Deliverables:** Report catalog, parameter contracts, query implementations, export behavior where existing, golden datasets, and comparison tests.

**Done criteria:** Outputs match approved legacy results for representative datasets; scope and permissions are enforced; totals reconcile.

**Risks:** Silent metric drift, slow queries, unauthorized exports, timezone differences, and financial inaccuracies.

## Phase 12: Tests and validation

**Goal:** Complete cross-module quality, security, migration, and regression validation.

**Deliverables:** Unit, integration, end-to-end, authorization, RLS, concurrency, migration reconciliation, and regression suites.

**Done criteria:** Critical workflows pass; security isolation is verified; inventory and report reconciliations pass; accepted residual risks are documented.

**Risks:** Incomplete legacy test oracles, environment differences, flaky end-to-end tests, and missed cross-module interactions.

## Phase 13: Deployment readiness

**Goal:** Prepare a controlled production deployment and migration.

**Deliverables:** Build/deploy pipelines, environment configuration, observability, backups, rollback plan, runbooks, cutover checklist, and operational ownership.

**Done criteria:** Production-like deployment succeeds; backup and rollback procedures are tested; secrets and access are reviewed; cutover approval is recorded.

**Risks:** Configuration drift, inadequate rollback, migration downtime, missing monitoring, and unsupported operational handoff.
