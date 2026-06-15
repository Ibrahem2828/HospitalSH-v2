# Phase 1: Supabase Setup and Application Scaffolding

## Status

Complete. Structure, environment safety, typecheck, lint, builds, dependency audit, and live health responses were validated.

## Goal

Create executable frontend and backend foundations, establish the safe Supabase SSR boundary in the web application, and prove both applications can report health without introducing business behavior or database objects.

## What was created

- A Next.js App Router application in `apps/web` with TypeScript, ESLint, Tailwind CSS, a landing page, and `/health`.
- A NestJS application in `apps/api` with TypeScript, ESLint, `/`, and `/health` JSON responses.
- Browser, server, and middleware Supabase SSR helpers in `apps/web`.
- Workspace-level development, build, typecheck, lint, test, and validation commands.
- Empty environment examples and repository checks for accidental key exposure.

## Why Next.js App Router

The App Router is the current Next.js application model for layouts, server components, route handlers, and explicit client boundaries. It gives the frontend a clear structure while allowing sensitive workflows to remain in the backend API.

The web workspace uses the Next.js 15 maintenance line because this phase explicitly requires the stable `middleware.ts` convention. Next.js 16 renamed that convention to `proxy.ts`; upgrading should be a deliberate follow-up that updates the repository contract and SSR entrypoint together.

## Why NestJS

NestJS provides explicit modules, controllers, services, dependency injection, validation integration points, and testable authorization boundaries. Those conventions fit a healthcare administration backend where business workflows must not spread across frontend components or direct database calls.

## Why Supabase packages are web-only

`@supabase/supabase-js` and `@supabase/ssr` are installed only in `apps/web` to establish browser and Next.js server-rendering session infrastructure. The API has no Supabase or database dependency in Phase 1. Its future database strategy will be selected with the schema and backend design rather than inferred from frontend setup.

## Environment variable rules

- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` are browser-visible.
- Real local values belong in `apps/web/.env.local`.
- Deployment values belong in the deployment platform's environment or secret store.
- Secret and service-role keys must never be used in browser code.
- A publishable key does not replace RLS or backend authorization.

## Middleware behavior

The middleware helper refreshes or validates configured Supabase auth cookies using `auth.getUser()` and returns the updated response cookies. When public Supabase variables are absent, it passes the request through so the Phase 1 shell and health page remain runnable.

It does not implement login, redirects, role checks, permission checks, hospital scope, department scope, or business authorization.

## Intentionally not implemented

- Database schema, migrations, seed data, or Supabase tables.
- Real authentication screens or auth endpoints.
- Roles, permissions, RLS policies, or organization isolation logic.
- Patients, visits, consultations, therapy, inventory, purchasing, or reports.
- API database connections or Supabase administrative clients.
- Real environment values.

## Validation commands

```bash
npm run phase0:check
npm run phase1:check
npm run docs:check
npm run typecheck
npm run lint
npm test
npm run build
```

Run applications independently with `npm run dev:web` and `npm run dev:api`, or together with `npm run dev`.

## Next phase recommendation

Phase 2: Database schema design, beginning with a verified mapping of the existing Laravel schema and behavior. Do not create database objects until that design is reviewed.
