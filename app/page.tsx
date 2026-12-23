import Link from "next/link";

const calculators = [
  {
    name: "Mortgage Repayment Calculator",
    description:
      "Estimate your regular mortgage payments and understand the true cost of your home loan before you commit.",
    features: [
      "See estimated monthly repayments at a glance",
      "Understand how loan amount, rate, and term affect payments",
      "Plan ahead with a clearer view of total repayment costs",
    ],
    icon: (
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
          d="M3 10.5 12 3l9 7.5M5.25 9.75V21h13.5V9.75"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.75 21v-6h4.5v6"
        />
      </svg>
    ),
  },
  {
    name: "Compound Interest Calculator",
    description:
      "Project how your savings or investments can grow over time and see the power of compounding in action.",
    features: [
      "Visualize growth based on rate, time, and contributions",
      "Compare scenarios to make smarter saving decisions",
      "Understand how small, consistent amounts add up over time",
    ],
    icon: (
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
          d="M4.5 19.5h15M7.5 16.5v-5.25M12 16.5V7.5m4.5 9v-9"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m6 9 3-3 3 3 4.5-4.5"
        />
      </svg>
    ),
  },
];

const highlights = [
  {
    title: "Simple by design",
    description:
      "Clear inputs and straightforward results, so you can focus on the numbers that matter.",
  },
  {
    title: "Built for quick decisions",
    description:
      "Get useful estimates in seconds when planning a home loan or mapping out savings goals.",
  },
  {
    title: "Free to use",
    description:
      "Access practical financial tools online without sign-ups or complicated setup.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 dark:bg-black dark:text-zinc-50">
      <header className="border-b border-zinc-200/80 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-black/70">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-sm font-bold text-white shadow-sm">
              FC
            </span>
            <span className="text-lg font-semibold tracking-tight">FinCalc</span>
          </Link>
          <a
            href="#calculators"
            className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
          >
            Explore calculators
          </a>
        </div>
      </header>

      <main>
        <section className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
          <div className="max-w-3xl">
            <p className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
              Simple online financial tools
            </p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              Make smarter money decisions with{" "}
              <span className="text-emerald-700 dark:text-emerald-400">
                FinCalc
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              FinCalc is a simple online service built to help you plan with
              confidence. Use our easy calculators to estimate mortgage
              repayments and see how compound interest can grow your money over
              time.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#calculators"
                className="inline-flex h-12 items-center justify-center rounded-full bg-emerald-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                View calculators
              </a>
              <p className="flex items-center text-sm text-zinc-500 dark:text-zinc-400">
                No sign-up required. Just clear, useful numbers.
              </p>
            </div>
          </div>
        </section>

        <section
          id="calculators"
          className="border-y border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
        >
          <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
                Calculators
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Two essential tools, ready when you need them
              </h2>
              <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
                Whether you&apos;re planning a home purchase or building long-term
                savings, FinCalc gives you practical calculators designed for
                everyday financial decisions.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {calculators.map((calculator) => (
                <article
                  key={calculator.name}
                  className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-zinc-50 p-8 shadow-sm dark:border-zinc-800 dark:bg-black"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      {calculator.icon}
                    </div>
                    <span className="rounded-full bg-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      Coming soon
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold tracking-tight">
                    {calculator.name}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-zinc-600 dark:text-zinc-400">
                    {calculator.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {calculator.features.map((feature) => (
                      <li key={feature} className="flex gap-3 text-sm leading-6">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400"
                        />
                        <span className="text-zinc-700 dark:text-zinc-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
                Why FinCalc
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Financial clarity without the clutter
              </h2>
              <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
                FinCalc focuses on the essentials, giving you the numbers you
                need in a clean, easy-to-use experience.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <h3 className="text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-zinc-600 dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-medium text-zinc-800 dark:text-zinc-200">FinCalc</p>
          <p>
            Simple financial calculators for mortgage planning and compound
            growth.
          </p>
        </div>
      </footer>
    </div>
  );
}
