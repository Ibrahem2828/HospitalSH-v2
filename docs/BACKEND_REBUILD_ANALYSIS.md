# Backend Rebuild Analysis

## Purpose

This document records the initial backend analysis boundary for HospitalSH v2. Detailed behavior analysis will be expanded from the existing Laravel/Blade system before each module is implemented.

## Existing system scope to preserve

- Auth.
- Users and staff.
- Roles and permissions.
- Hospitals and departments.
- Price units and medical services.
- Patients, visits, and consultations.
- Therapy sessions and therapy session services.
- Warehouses, manufacturers, units, items, and balances.
- Inventory movements.
- Purchase orders and purchase order lines.
- Reports.

No new product capabilities are implied by this list.

## Target backend role

The TypeScript backend will be the authoritative business boundary. It will coordinate authentication context, authorization, input validation, transactions, workflow rules, audit-sensitive changes, and stable API responses.

Supabase will provide infrastructure capabilities, but database availability alone will not define or enforce all business workflows.

## Primary analysis concerns

1. Recover current behavior from routes, controllers, models, validation, policies, Blade views, jobs, and reports.
2. Identify implicit rules currently enforced only by UI behavior or database conventions.
3. Define hospital and department tenancy boundaries for every sensitive record.
4. Identify transaction boundaries in inventory, purchasing, clinical workflows, and reporting.
5. Document compatibility requirements before replacing existing endpoints or screens.

## Phase 0 conclusion

Implementation should proceed module by module against approved contracts and documented current behavior. The rebuild is not an opportunity to redesign product scope.
