import Link from 'next/link';

import { createLivenessReport } from '@/modules/platform/health/liveness';
import { formatUtcClockTime } from '@/shared/lib/format-utc-clock-time';

export const dynamic = 'force-dynamic';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-400';

const foundationItems = [
  {
    number: '01',
    badge: 'Available',
    title: 'Responsive application shell',
    description:
      'A dark, accessible EVEN2WOO interface with semantic landmarks, keyboard focus states, and RTL/LTR-ready layout primitives.',
  },
  {
    number: '02',
    badge: 'Live',
    title: 'Liveness endpoint',
    description:
      'GET /api/health returns a cache-free JSON status response with no environment values or secrets.',
  },
  {
    number: '03',
    badge: 'Configured',
    title: 'Engineering quality gates',
    description:
      'ESLint, Prettier, strict TypeScript, Vitest, and production builds are wired up and run from npm scripts.',
  },
] as const;

const plannedSteps = [
  {
    number: '01',
    title: 'Upload and validate',
    description:
      'Bring CSV or Excel data into an organization-scoped workspace with clear validation and quality checks.',
  },
  {
    number: '02',
    title: 'Profile and explore',
    description:
      'Understand columns, missing values, duplicates, and distributions through deterministic calculations.',
  },
  {
    number: '03',
    title: 'Ask with evidence',
    description:
      'Ask questions in natural language and see the columns, filters, and calculations behind each answer.',
  },
  {
    number: '04',
    title: 'Save and export',
    description:
      'Keep analysis history and turn supported results into shareable PDF or Excel outputs.',
  },
] as const;

export default function HomePage() {
  const report = createLivenessReport();
  const isOperational = report.status === 'ok';

  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-24 lg:pt-24">
      <section
        aria-labelledby="hero-heading"
        className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-16"
      >
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-400/20 bg-brand-400/10 px-3 py-1.5 text-xs font-semibold tracking-[0.16em] text-brand-200 uppercase">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-brand-300"
            />
            EVEN2WOO AI
            <span aria-hidden="true" className="text-brand-400/60">
              /
            </span>
            Reports foundation
          </p>

          <h1
            id="hero-heading"
            className="mt-6 max-w-3xl text-4xl leading-[1.06] font-semibold tracking-[-0.04em] text-balance text-white sm:text-6xl lg:text-[4.25rem]"
          >
            Business data,
            <br className="hidden sm:block" /> made{' '}
            <span className="bg-linear-to-r from-brand-300 via-brand-400 to-accent-400 bg-clip-text text-transparent">
              clear and useful.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            EVEN2WOO Reports is the first product in the EVEN2WOO AI ecosystem.
            It is being built to turn business datasets into understandable
            analysis, grounded answers, and shareable results.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-400">
            The foundation is live today. File uploads, analytics, AI questions,
            and exports are not connected yet.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/status"
              className={`group inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-slate-200 ${focusRing}`}
            >
              View system status
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none rtl:-scale-x-100"
                fill="none"
              >
                <path
                  d="M3.5 8h9M9 4.5 12.5 8 9 11.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link
              href="#foundation"
              className={`inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 ${focusRing}`}
            >
              What is live today
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium tracking-[0.12em] text-slate-400 uppercase">
            <li className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-1 rounded-full bg-brand-400"
              />
              Foundation stage
            </li>
            <li className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-1 rounded-full bg-accent-400"
              />
              Reports first
            </li>
            <li className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-1 rounded-full bg-emerald-400"
              />
              Arabic and English planned
            </li>
          </ul>
        </div>

        <aside
          aria-label="Foundation snapshot"
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-900/70 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-7"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-brand-400/70 to-transparent"
          />

          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-slate-400 uppercase">
                Foundation snapshot
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-white">
                Application status
              </h2>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              <span
                aria-hidden="true"
                className="size-1.5 animate-pulse rounded-full bg-emerald-300 motion-reduce:animate-none"
              />
              {isOperational ? 'Operational' : 'Unavailable'}
            </span>
          </div>

          <div className="mt-6 space-y-2.5">
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3.5">
              <span className="text-sm text-slate-300">Application shell</span>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-emerald-300">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-emerald-300"
                />
                Available
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3.5">
              <span className="text-sm text-slate-300">Liveness endpoint</span>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-emerald-300">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-emerald-300"
                />
                {isOperational ? 'Responding' : 'Unavailable'}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3.5">
              <span className="text-sm text-slate-300">
                Data and AI services
              </span>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-400">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-slate-500"
                />
                Not connected
              </span>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs text-slate-400">
            <span>
              Checked{' '}
              <time
                dateTime={report.checkedAt}
                className="font-medium text-slate-300"
              >
                {formatUtcClockTime(report.checkedAt)}
              </time>
            </span>
            <Link
              href="/status"
              className={`rounded-md font-medium text-brand-300 transition-colors hover:text-brand-200 ${focusRing}`}
            >
              Status details
            </Link>
          </div>
        </aside>
      </section>

      <section
        id="foundation"
        aria-labelledby="foundation-heading"
        className="mt-24 scroll-mt-24"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-brand-300 uppercase">
              Available now
            </p>
            <h2
              id="foundation-heading"
              className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
            >
              A real foundation, not a mock-up.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-400">
            This release focuses on the shell and engineering baseline. Only
            capabilities that are actually implemented are marked available.
          </p>
        </div>

        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {foundationItems.map((item) => (
            <li
              key={item.number}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/20 hover:bg-white/[0.05]"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs tracking-[0.2em] text-brand-300">
                  {item.number}
                </span>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.12em] text-emerald-300 uppercase">
                  {item.badge}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="direction-heading" className="mt-20">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-white/[0.06] via-white/[0.03] to-transparent p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="absolute -end-24 -top-24 size-72 rounded-full bg-accent-500/10 blur-3xl"
          />
          <div className="relative">
            <p className="text-xs font-semibold tracking-[0.2em] text-accent-300 uppercase">
              Product direction
            </p>
            <h2
              id="direction-heading"
              className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl"
            >
              From raw files to traceable answers.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base sm:leading-7">
              These are the planned capabilities for EVEN2WOO Reports. None of
              the workflow below is available yet.
            </p>

            <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {plannedSteps.map((step) => (
                <li
                  key={step.number}
                  className="border-s-2 border-white/10 ps-4"
                >
                  <span className="font-mono text-xs text-slate-500">
                    {step.number}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>

            <p className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] px-4 py-3 text-sm leading-6 text-amber-100/80">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="mt-0.5 size-5 shrink-0 text-amber-200"
                fill="none"
              >
                <path
                  d="M10 3.5 2.8 16h14.4L10 3.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 8v3.5M10 13.75v.25"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span>
                <strong className="font-semibold text-amber-100">
                  Planned, not yet available.
                </strong>{' '}
                File uploads, dashboards, AI questions, and exports are not
                implemented in this foundation slice.
              </span>
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="closing-heading"
        className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-brand-400/15 bg-brand-400/[0.06] p-6 sm:flex-row sm:items-center sm:p-8"
      >
        <div>
          <h2
            id="closing-heading"
            className="text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl"
          >
            See the live foundation status.
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
            The status page shows exactly what is running today and what is not
            connected yet.
          </p>
        </div>
        <Link
          href="/status"
          className={`group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-slate-200 ${focusRing}`}
        >
          Open system status
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none rtl:-scale-x-100"
            fill="none"
          >
            <path
              d="M3.5 8h9M9 4.5 12.5 8 9 11.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </section>
    </div>
  );
}
