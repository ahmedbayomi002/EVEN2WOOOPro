# EVEN2WOO AI

A modular SaaS ecosystem. The first product is EVEN2WOO Reports.

## Current stage
Foundation baseline implemented. The repository contains a Next.js App Router application, a responsive dark EVEN2WOO shell, an honest status page, and a liveness endpoint. Authentication, database, uploads, analytics, AI, billing, and exports are not implemented.

Infrastructure preparation is also in the repository: a GitHub Actions CI workflow is defined in `.github/workflows/ci.yml`, the Supabase integration plan is in `docs/SUPABASE_INTEGRATION_PLAN.md`, and Vercel preparation notes are in `docs/VERCEL_DEPLOYMENT.md`. These preparations do not mean the GitHub remote, CI runner, Supabase project, or Vercel deployment are connected or verified.

Do not treat this repository as production-ready until the security, deployment, and operational checks in `docs/DEFINITION_OF_DONE.md` pass.

## Local development
Requirements:
- Node.js 24.15 or later (verified with 24.24.0)
- npm 11.21.3

Install dependencies and start the development server:

```powershell
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:3000`.

If PowerShell blocks `npm.ps1`, keep using `npm.cmd`. Do not change the Windows execution policy for this project.

### Routes
- `/` introduces EVEN2WOO Reports and clearly separates available foundation work from planned product capabilities.
- `/status` shows the current application-process liveness and what is not connected yet.
- `/api/health` returns a cache-free JSON liveness response.

### Quality checks
```powershell
npm.cmd run check
npm.cmd run build
npm.cmd run start
```

`npm.cmd run check` runs ESLint, Prettier, `next typegen` with strict TypeScript checking, and Vitest. Verified on 21 December 2026: lint, formatting, and typecheck passed; 7 test files and 8 tests passed; the production build passed. Desktop and mobile layouts were also checked in Chrome.

### Continuous integration
`.github/workflows/ci.yml` runs on pushes to `main`, pull requests, and manual dispatch. It installs with `npm ci` and runs lint, formatting check, typecheck, tests, and a production build. The workflow is prepared locally; it has not yet run on GitHub.

## Product direction
- Unified platform identity and account experience.
- Products can be subscribed to independently.
- Arabic (RTL) and English (LTR).
- Initial markets: Egypt and GCC; architecture should be localization-ready.
- First product: upload business datasets, profile and validate them, create useful analytics, ask grounded questions, and export results.

## How to start with OpenCode
1. Open this repository folder in OpenCode.
2. Read `AGENTS.md` and all files in `docs/` before editing.
3. Ask OpenCode to perform the repository inspection and planning task in `docs/OPENCODE_FIRST_TASK.md`.
4. Do not ask it to implement the entire platform in one prompt.

## Implemented foundation
- Next.js 16.5.3 with the App Router and React 19.3.1
- TypeScript 6.0.3 with strict checking
- Tailwind CSS 4.3.5
- ESLint 10.17.0 and Prettier 3.10.3
- Vitest 5.1.2 with Testing Library and jsdom
- npm with `package-lock.json` for reproducible installs

## Integration status
- Supabase PostgreSQL, Auth, and Storage: planned; integration plan documented, no project connected, no SDK installed, and no tables created.
- GitHub remote and CI: `origin` is configured for the EVEN2WOOOPro repository and a CI workflow is prepared; remote connectivity, pushing, and the first CI run remain pending.
- Vercel deployment: preparation documented; not linked or deployed.
- shadcn/ui: planned.
- Provider-independent AI adapter: planned.

No credentials or secrets belong in source control.
