# Risks and Decisions

## Architecture decisions

### Modular monorepo, not microservices

HospitalSH v2 will use clear module boundaries in one repository and deployable architecture. Microservices would add operational and consistency costs without a demonstrated requirement.

### Supabase is infrastructure, not the entire business backend

Supabase provides PostgreSQL, authentication, storage, and supporting services. The TypeScript backend remains responsible for business workflows, validation, authorization, transactions, and stable API contracts.

### Sensitive table access is controlled

There will be no direct client-side access to sensitive business tables unless access is protected by reviewed RLS policies and exposed through approved contracts.

### No real secrets in Git

Real credentials belong in `.env.local` or deployment secret stores. The repository contains empty placeholders only.

### No feature expansion

The rebuild preserves the existing HospitalSH feature set. New features require a separate, explicit product decision and are outside the rebuild scope.

### Contracts precede frontend implementation

API operations, validation, authorization, and response shapes must be documented before the frontend depends on them.

### Inventory and reports require extra testing

Inventory and reports affect stock and financial accuracy. They require broader unit, integration, transaction, reconciliation, and regression coverage.

### Row-level organizational isolation is mandatory

Hospital and department isolation must be enforced in the backend and, where direct Supabase access is permitted, in RLS. Scope must derive from trusted identity and authorization context rather than client-provided values alone.

## Initial risks

| Risk | Impact | Initial mitigation |
| --- | --- | --- |
| Undocumented legacy behavior | Functional regressions | Analyze existing code and workflows before each module |
| Incorrect organizational scope | Cross-hospital or cross-department disclosure | Mandatory scope fields, backend checks, RLS review, isolation tests |
| Premature schema design | Costly migrations and compatibility issues | Complete behavior and data mapping before DDL |
| Client trust of sensitive operations | Unauthorized changes | Route sensitive workflows through the backend |
| Inventory transaction errors | Incorrect stock and financial data | Atomic operations, invariants, reconciliation, extra tests |
| Report drift | Operational or financial mismatches | Golden datasets and comparison against existing outputs |
| Secret leakage | Infrastructure compromise | Empty templates, ignored local files, deployment secret stores |
| Scope expansion | Delays and unverified behavior | Require explicit separation from rebuild work |
