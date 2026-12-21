import Link from 'next/link';
import type { ReactNode } from 'react';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-400';

const navLinkClass = `rounded-full px-3 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white ${focusRing}`;

function BackgroundDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(14,165,233,0.16),transparent_55%)]" />
      <div className="absolute -start-40 top-24 size-[32rem] rounded-full bg-accent-500/10 blur-3xl" />
      <div className="absolute -end-32 top-0 size-[28rem] rounded-full bg-brand-500/10 blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.05)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_75%)]" />
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <BackgroundDecor />

      <a
        href="#main-content"
        className={`sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brand-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950 ${focusRing}`}
      >
        Skip to content
      </a>

      <header className="relative z-20 border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <Link
            href="/"
            className={`inline-flex items-center gap-2.5 rounded-xl py-1 text-white ${focusRing}`}
          >
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-brand-400 to-accent-500 text-ink-950 shadow-lg shadow-black/30"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none">
                <path
                  d="M6 17v-5M12 17V7M18 17v-3"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="flex items-center gap-2">
              <span className="text-sm font-semibold tracking-[0.16em]">
                EVEN2WOO
              </span>
              <span className="hidden rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[0.65rem] font-medium tracking-wide text-slate-300 sm:inline">
                Reports
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="flex items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.03] p-1"
          >
            <Link href="/" className={navLinkClass}>
              Overview
            </Link>
            <Link href="/status" className={navLinkClass}>
              Status
            </Link>
          </nav>
        </div>
      </header>

      <main id="main-content" className="relative z-10 flex-1">
        {children}
      </main>

      <footer className="relative z-10 mt-auto border-t border-white/10 bg-ink-950/40">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-medium text-slate-300">EVEN2WOO Reports</p>
          <p>Foundation baseline · No customer data connected</p>
        </div>
      </footer>
    </div>
  );
}
