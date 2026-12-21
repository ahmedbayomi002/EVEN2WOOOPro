# Vercel deployment preparation

## Status

Preparation only. No Vercel account was linked, no project was created, and no deployment was performed. Deployment should wait until the GitHub repository connection is verified and the required environment variables are ready.

## Next.js production configuration review

- Framework: Next.js 16.5.3 App Router with React 19.3.1 and TypeScript 6.0.3.
- `next.config.ts` currently sets only `poweredByHeader: false`; there are no custom rewrites, redirects, image hosts, headers, or output modes.
- The current application is a standard Next.js server build. Vercel detects it automatically with the default `.next` output; `output: 'export'` or `output: 'standalone'` is neither needed nor appropriate for the dynamic `/api/health` route.
- No `vercel.json` is required for this slice. Add one only when a concrete need (for example reviewed security headers, redirects, or cron jobs) exists and has been tested locally.
- `.vercel/` is ignored by Git so local CLI linkage cannot be committed.
- `/`, `/status`, and `/api/health` are dynamic routes and require the Node.js runtime, not a static-only host.

## Build and runtime settings

| Setting | Recommended value |
| --- | --- |
| Framework preset | Next.js (auto-detected) |
| Root directory | Repository root |
| Node.js version | 24.x matching `.nvmrc` (currently `24.24.0`); confirm Vercel supports it before the first deploy |
| Install command | `npm ci` (use the committed `package-lock.json`) |
| Build command | `npm run build` |
| Output directory | Default Next.js output (`.next`) |
| Package manager | npm (`packageManager` is `npm@11.21.3`) |

`package.json` declares Node.js engine support for `>=24.15.0 <25 || >=26.0.0`. The Vercel project setting should match the tested Node 24 line in `.nvmrc`; do not rely on an unpinned default.

## Environment variables

The current liveness-only application reads no environment variables at runtime, so a deployment of this slice would not require Supabase or AI credentials. Do not add planned integration secrets merely to make the first deployment succeed.

When features begin reading configuration, define variables per Vercel environment (Development, Preview, Production):

- `NEXT_PUBLIC_APP_NAME` — public display name if consumed by the app; safe for browser exposure.
- `NEXT_PUBLIC_APP_URL` — the exact origin for that environment (local development, preview URL, or production domain). Never leave localhost in production.
- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` — add only after the Supabase integration and RLS policies exist, with separate Supabase projects per environment.
- `SUPABASE_SERVICE_ROLE_KEY` — server-only secret, never prefixed with `NEXT_PUBLIC_`, never placed in client bundles, and not needed for the initial auth slice.
- `AI_PROVIDER` and `AI_API_KEY` — server-only and out of scope until the AI adapter is approved.

Secret values must be entered directly in Vercel's encrypted environment settings, not committed or printed in build logs. Preview deployments should use non-production services and synthetic data only.

## Security and operational checks before promoting a deployment

1. Verify no `.env` files, credentials, or build artifacts are tracked in Git.
2. Confirm production and preview environment variables are scoped correctly and no service-role key is exposed to browser code.
3. After deploying a preview, check `/`, `/status`, and `/api/health`; `/api/health` must return HTTP 200 JSON with `Cache-Control: no-store`.
4. Confirm `X-Powered-By` is absent and HTTPS is enforced by the platform.
5. Confirm no real customer data is accepted or stored until authentication, server-side authorization, and RLS are implemented and tested.
6. Review Vercel deployment protection, domain/DNS ownership, log retention, monitoring, and rollback expectations with the account owner.

## Manual steps required later

1. Verify GitHub repository access and push the reviewed `main` branch (see the repository setup report; this requires GitHub authorization).
2. In Vercel, sign in with an authorized account and import `ahmedbayomi002/EVEN2WOOOPro`.
3. Confirm framework preset, root directory, Node.js version, install command, and build command.
4. Add environment variables for the intended environment once they are actually needed.
5. Deploy a preview first, run the smoke checks above, then promote to production only after approval.
6. Record the assigned production URL and update `NEXT_PUBLIC_APP_URL` and Supabase Auth redirect URLs to match.
