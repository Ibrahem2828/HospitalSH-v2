# Supabase Setup

## Status

Supabase setup is deferred to Phase 1. Phase 0 does not install packages, create clients, initialize a local Supabase project, or configure real credentials.

## Planned Phase 1 work

After `apps/web` is created, install the browser/server integration packages inside the correct application workspace:

```bash
npm install @supabase/supabase-js @supabase/ssr
```

The installation command must be run from or targeted to the intended app workspace. Backend dependencies and connection strategy will be selected separately based on the approved API architecture.

Phase 1 will also define:

- Browser and server client boundaries.
- Cookie-based authentication handling.
- Environment validation.
- Local and hosted Supabase environments.
- Secret rotation and deployment configuration.
- Initial RLS and storage policy workflow.

## Environment rules

- Store real local values in `.env.local`.
- Store deployed values in the deployment platform's secret/environment system.
- Never commit real values to Git.
- Treat `NEXT_PUBLIC_*` variables as publicly visible.
- Keep `SUPABASE_SECRET_KEY` and `DATABASE_URL` server-only.
