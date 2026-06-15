import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl items-center px-6 py-16">
      <section className="w-full rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
          Healthcare administration platform
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          HospitalSH v2
        </h1>
        <p className="mt-5 text-xl text-slate-700">Phase 1: Application scaffolding</p>
        <p className="mt-4 max-w-2xl leading-7 text-slate-600">
          The frontend and API foundations are available. Business modules are not implemented yet.
        </p>
        <Link
          className="mt-8 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
          href="/health"
        >
          View web health
        </Link>
      </section>
    </main>
  );
}
