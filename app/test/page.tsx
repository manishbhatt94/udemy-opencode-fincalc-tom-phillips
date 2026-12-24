import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Test | FinCalc",
  description: "A simple test page with an example card.",
};

export default function TestPage() {
  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-16 text-zinc-950 dark:bg-black dark:text-zinc-50 sm:px-8">
      <div className="mx-auto w-full max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
          Test page
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Example card
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
          This page demonstrates a simple card layout.
        </p>

        <div className="mt-10">
          <article className="rounded-3xl border border-pink-200 bg-pink-100 p-8 shadow-sm dark:border-pink-900/60 dark:bg-pink-950/40">
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-pink-700 ring-1 ring-pink-200 dark:bg-pink-900/40 dark:text-pink-200 dark:ring-pink-800">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v6l4 2"
                  />
                  <circle cx="12" cy="12" r="8.25" />
                </svg>
              </div>
              <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-pink-800 ring-1 ring-pink-200 dark:bg-pink-900/40 dark:text-pink-200 dark:ring-pink-800">
                Example
              </span>
            </div>

            <h2 className="mt-6 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Sample savings snapshot
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              This example card shows how a piece of financial information could
              be presented. You can reuse this pattern for calculator previews,
              summaries, or highlighted results.
            </p>

            <dl className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-pink-200/80 dark:bg-black/20 dark:ring-pink-800/60">
                <dt className="text-sm text-zinc-600 dark:text-zinc-400">
                  Starting amount
                </dt>
                <dd className="mt-1 text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                  $5,000
                </dd>
              </div>
              <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-pink-200/80 dark:bg-black/20 dark:ring-pink-800/60">
                <dt className="text-sm text-zinc-600 dark:text-zinc-400">
                  Annual rate
                </dt>
                <dd className="mt-1 text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                  5%
                </dd>
              </div>
              <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-pink-200/80 dark:bg-black/20 dark:ring-pink-800/60">
                <dt className="text-sm text-zinc-600 dark:text-zinc-400">
                  After 10 years
                </dt>
                <dd className="mt-1 text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                  $8,144
                </dd>
              </div>
            </dl>
          </article>
        </div>
      </div>
    </main>
  );
}
