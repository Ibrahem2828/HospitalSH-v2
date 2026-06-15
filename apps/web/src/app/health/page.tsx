import { isSupabaseConfigured } from "@/lib/supabase/env";

export default function HealthPage() {
  const health = {
    app: "web",
    status: "ok",
    phase: 1,
    supabaseConfigured: isSupabaseConfigured()
  } as const;

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-950">Web health</h1>
      <pre className="mt-6 overflow-x-auto rounded-xl bg-slate-950 p-6 text-sm text-slate-100">
        {JSON.stringify(health, null, 2)}
      </pre>
    </main>
  );
}
