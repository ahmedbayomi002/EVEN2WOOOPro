import type { Metadata } from 'next';
import Link from 'next/link';

import { createLivenessReport } from '@/modules/platform/health/liveness';
import { formatUtcClockTime } from '@/shared/lib/format-utc-clock-time';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'System status',
  description:
    'Current liveness of the EVEN2WOO Reports web application process.',
};

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-400';

const coveredItems = [
  'The Next.js application process is running and reachable.',
  'This page was rendered on the server for the current request.',
  'No external dependencies are required for this liveness check.',
] as const;

const disconnectedItems = [
  'Authentication and organizations',
  'Supabase database and file storage',
  'AI provider and grounded question answering',
  'Dataset uploads, analytics, and exports',
] as const;

export default function StatusPage() {
  const report = createLivenessReport();
  const isOperational = report.status === 'ok';

  return (
    <div className="mx-auto w-full max-w-5xl px-5 pt-12 pb-20 sm:px-8 sm:pt-16 sm:pb-24">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-400">
        <Link
          href="/"
          className={`rounded-md transition-colors hover:text-white ${focusRing}`}
        >
          Overview
        </Link>
        <span aria-hidden="true" className="mx-2 text-slate-600">
          /
        </span>
        <span aria-current="page" className="text-slate-200">
          System status
        </span>
      </nav>

      <div className="mt-8 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-brand-300 uppercase">
          System status
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-balance text-white sm:text-5xl">
          EVEN2WOO Reports status
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-400">
          A live view of the web application process. No data, storage, AI, or
          authentication services are connected yet, so they are not part of
          this check.
        </p>
      </div>

      <section
        aria-labelledby="process-status-heading"
        className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/20"
      >
        <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
            >
              <svg viewBox="0 0 20 20" className="size-5" fill="none">
                <path
                  d="m4.5 10.5 3.2 3.2 7.8-7.8"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div>
              <h2
                id="process-status-heading"
                className="text-sm font-medium text-slate-400"
              >
                Application process
              </h2>
              <p
                role="status"
                className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-white"
              >
                {isOperational ? 'Operational' : 'Unavailable'}
              </p>
              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-400">
                The web server handled this request and rendered this page.
              </p>
            </div>
          </div>

          <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
            <span
              aria-hidden="true"
              className="size-1.5 animate-pulse rounded-full bg-emerald-300 motion-reduce:animate-none"
            />
            {isOperational ? 'Live' : 'Unavailable'}
          </span>
        </div>

        <dl className="grid border-t border-white/10 bg-black/10 sm:grid-cols-3">
          <div className="border-b border-white/10 px-6 py-5 sm:border-e sm:border-b-0">
            <dt className="text-xs font-medium tracking-[0.16em] text-slate-500 uppercase">
              Service
            </dt>
            <dd className="mt-2 font-mono text-sm text-slate-200">
              {report.service}
            </dd>
          </div>
          <div className="border-b border-white/10 px-6 py-5 sm:border-e sm:border-b-0">
            <dt className="text-xs font-medium tracking-[0.16em] text-slate-500 uppercase">
              Checked at
            </dt>
            <dd className="mt-2 font-mono text-sm text-slate-200">
              <time dateTime={report.checkedAt}>
                {formatUtcClockTime(report.checkedAt)}
              </time>
            </dd>
          </div>
          <div className="px-6 py-5">
            <dt className="text-xs font-medium tracking-[0.16em] text-slate-500 uppercase">
              Endpoint
            </dt>
            <dd className="mt-2 font-mono text-sm text-slate-200">
              <Link
                href="/api/health"
                className={`rounded-md text-brand-300 transition-colors hover:text-brand-200 ${focusRing}`}
              >
                GET /api/health
              </Link>
            </dd>
          </div>
        </dl>
      </section>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <section
          aria-labelledby="covered-heading"
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
        >
          <h2
            id="covered-heading"
            className="text-base font-semibold text-white"
          >
            What this check covers
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-400">
            {coveredItems.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald-300"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="not-connected-heading"
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
        >
          <h2
            id="not-connected-heading"
            className="text-base font-semibold text-white"
          >
            Not connected yet
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-400">
            {disconnectedItems.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-slate-500"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-8">
        <Link
          href="/"
          className={`inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 ${focusRing}`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="size-4 rtl:-scale-x-100"
            fill="none"
          >
            <path
              d="M12.5 8h-9M7 4.5 3.5 8 7 11.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Back to overview
        </Link>
      </div>
    </div>
  );
}
