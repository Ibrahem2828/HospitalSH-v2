# Supabase Setup

## Status

Phase 1 establishes the web SSR client boundary only. No Supabase database schema, tables, migrations, storage policies, or real credentials exist yet.

## Package location

The browser/server integration packages are installed only in `apps/web`:

```bash
npm install -w apps/web @supabase/supabase-js @supabase/ssr
```

`apps/api` intentionally has no Supabase dependency in Phase 1. Backend database and administrative integration will be designed in later phases.

## Required web environment names

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Real local values belong in `apps/web/.env.local`. Deployment values belong in the deployment platform's environment or secret store. Neither location should be committed.

The publishable key is browser-visible by design. Security must still be enforced with approved contracts, RLS where applicable, and backend authorization.

Secret and service-role keys are server-only. They must never appear in `apps/web` client code or any `NEXT_PUBLIC_*` variable.

## SSR boundary

- `client.ts` creates browser clients with public values only.
- `server.ts` creates Server Component and route-handler clients with request cookies.
- `middleware.ts` refreshes configured auth cookies without role or business checks.
- No helper queries application tables in Phase 1.

## Environment rules

- Store real local values in `.env.local`.
- Store deployed values in the deployment platform's secret/environment system.
- Never commit real values to Git.
- Treat `NEXT_PUBLIC_*` variables as publicly visible.
- Keep `SUPABASE_SECRET_KEY` and `DATABASE_URL` server-only.
- Do not create or infer database schema from the client setup.
