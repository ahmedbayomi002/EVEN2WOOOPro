# Supabase integration plan

## Status

Preparation only. This plan does not add the Supabase SDK, connect a project, create tables or migrations, or enable authentication. No credentials belong in this document or in source control.

The planned scope is Supabase PostgreSQL, Supabase Auth, and later private Supabase Storage for EVEN2WOO Reports. The application stays a modular monolith; Supabase is an infrastructure dependency behind server-side domain boundaries, not a replacement for server-side authorization.

## 1. Trust boundaries and secrets

- Browser code may receive only the Supabase URL and the anon/publishable key through `NEXT_PUBLIC_*` variables. Every exposed table and storage bucket must have RLS enabled before browser access is allowed.
- Normal user operations use a request-scoped Supabase client carrying the signed-in user's session. Authorization decisions come from the authenticated user and database membership, never from a client-supplied role or organization ID.
- The service-role/secret key bypasses RLS. It must remain server-only, must never use a `NEXT_PUBLIC_` prefix, and must never be imported into client components or shared modules. It is not required for the initial authentication and organization flows. If a later admin task truly requires it, isolate it in a server-only module, document the reason, and audit its use.
- Real values live only in local `.env.local` (ignored by Git) or the deployment platform's encrypted environment settings. `.env.example` contains blank placeholders only.
- Use separate Supabase projects for development, staging/preview, and production so test data and production data cannot mix.

## 2. Authentication

### Proposed approach

- Use Supabase Auth with cookie-based sessions through the official Next.js SSR integration (`@supabase/ssr` plus `@supabase/supabase-js`; these packages are not installed yet).
- Refresh sessions in the Next.js request path and use server-verified user identity (`auth.getUser()`) for authorization. Do not trust unverified cookie data or use a merely decoded session as proof of identity.
- Protected pages, Server Actions, and Route Handlers must each validate the user on the server. Unauthenticated users are redirected or rejected; the UI never decides access on its own.
- Start with one low-friction method, proposed as email/password with email verification, unless the product owner chooses magic link or an OAuth provider first. Do not enable anonymous sign-ins.
- Configure allowed redirect URLs per environment and keep callback handling on the server.
- Sign-out clears the session cookies. Account deletion and data export/retention flows are separate reviewed features and are not part of the first auth slice.

### Required flows before any protected data exists

1. Sign up, verify email, sign in, sign out, and password reset.
2. Session refresh and protected-route denial tests.
3. First sign-in bootstrap that atomically creates a personal organization and an `owner` membership.
4. Organization selection and switching, with membership checked on every switch.
5. Failure states that do not reveal whether another user's account or organization exists.

## 3. Organizations and membership

### Proposed minimum data model

No tables are created by this task. The first migration should introduce only what the first protected feature needs:

- **profiles** — one row per auth user (`id` references `auth.users.id`), display name, locale/time zone preferences where needed.
- **organizations** — tenant/workspace identity (`id`, name, timestamps, and settings only when required).
- **organization_members** — membership join with `organization_id`, `user_id`, `role`, `status`, timestamps, a unique constraint on `(organization_id, user_id)`, and foreign keys to organizations and auth users.

Every future customer-owned table (datasets, saved analyses, exports, audit events, and so on) must include a non-null `organization_id` referencing `organizations(id)`. A row without an owner is not acceptable.

Organization creation and initial owner membership must be one transaction, implemented as a reviewed database function/RPC or equivalent server transaction so a partial organization cannot exist. Membership changes must not be possible through direct client table writes.

## 4. Roles and permissions

Use a small fixed role set, stored in `organization_members.role`, and enforce it in both database policies and server-side domain checks. A hierarchical helper can treat the roles as ordered for read checks, while write policies must still list the specific roles allowed for each operation.

| Role | Intended capabilities |
| --- | --- |
| `owner` | Full organization control, including members, settings, transfer of ownership, and future billing actions. At least one active owner must always remain. |
| `admin` | Manage members and workspace settings; cannot remove or demote the last owner or perform owner-only billing/ownership actions. |
| `member` | Create, update, and use organization datasets, analyses, and exports according to product permissions. |
| `viewer` | Read-only access to resources explicitly shared within the organization. Include only if the first release needs read-only users; otherwise defer it. |

Rules to enforce:

- Roles are read from the database for each request or from a verified short-lived cache. Do not treat user-editable metadata in a JWT as authoritative.
- Only owners and admins may change membership. A user must never be able to change their own role, add themselves to another organization, or escalate privileges through a crafted request.
- Ownership transfer and last-owner protection are atomic. Removal from an organization must also revoke access to its private storage objects and exports.
- Product entitlements (future billing/plan limits) are separate from organization roles and must also be checked server-side.

## 5. Tenant isolation and RLS

Tenant isolation is mandatory at every layer. Hiding data in the UI is not authorization.

### Database layer

- Enable RLS on every table in every schema exposed through the Supabase API. Default deny: no permissive `USING (true)` policies for customer data.
- Revoke unnecessary table and function privileges from `anon`; grant only the operations authenticated users need.
- Use membership checks for both `USING` (which rows are visible/changeable) and `WITH CHECK` (which rows may be inserted or updated). On updates, both clauses must prevent moving a row to an organization the user does not belong to.
- Membership lookup inside policies should go through a narrowly scoped, reviewed helper (for example a `security definer` function in a non-exposed schema with a pinned empty `search_path` and tightly controlled execute grants) or carefully tested equivalent. Avoid recursive RLS evaluation on the membership table.
- Keep role changes, organization creation, and any cross-organization administration behind reviewed server/RPC paths. Do not expose the service-role key to achieve this.
- Customer-owned tables should be designed so all reads and writes are naturally scoped by `organization_id`; avoid unscoped global lookup tables that leak tenant information.
- Database constraints protect invariants (valid foreign keys, unique memberships, non-null organization ownership, and last-owner protection where practical).

### Server and application layer

- Every protected operation starts from the authenticated user, loads the user's active membership, and checks the required permission before reading or writing.
- A request may carry an organization ID in the route or form, but the server treats it as untrusted input: verify membership and permission before using it. Never accept a role or user ID from the client as proof of authority.
- Server-side checks provide clear errors and business rules (for example last-owner protection); RLS is the mandatory second barrier and protects direct API access with the anon key.
- Domain logic stays outside React components and provider SDK calls. Routes and Server Actions are thin adapters over authenticated domain services.
- Any future service-role or background job path must carry an organization scope explicitly, avoid logging customer data, and have separate tests for cross-tenant denial.

### Storage layer (later)

- Use private buckets only for customer files; no public buckets for datasets or exports.
- Object keys must start with the owning `organization_id` (for example `organizations/<org_id>/datasets/<dataset_id>/<file>`), and storage policies must check membership and role against that prefix.
- Downloads and exports use short-lived signed URLs generated only after server-side authorization. Upload size, type, and parsing limits remain separate application controls.

## 6. Audit events

Security-sensitive actions — sign-in failures worth recording, organization creation, membership/role changes, ownership transfer, dataset deletion, export generation, and any future service-role action — should append an audit event with organization, actor, action, target, timestamp, and non-sensitive metadata. Audit records are organization-scoped, readable only by permitted roles, and must never contain secrets, tokens, or raw customer file contents.

## 7. Migration workflow

- Use Supabase CLI migrations under `supabase/migrations` once integration begins. Do not make manual production schema edits.
- Review every migration for RLS enablement, grants, indexes, and destructive changes before applying it.
- Add database tests that sign in as two different users in two different organizations and verify that cross-organization select, insert, update, and delete attempts fail, including attempts to reassign an existing row's `organization_id`.
- Add role-matrix tests (owner/admin/member/viewer as applicable) and server tests for forged organization IDs, forged roles, and unauthenticated requests.
- Keep local test fixtures synthetic. Never copy production data into development or tests.

## 8. Suggested implementation slices

1. **Dependencies and clients:** add the pinned Supabase packages, server/browser clients, environment validation, and request-path session refresh. No tables yet.
2. **Authentication:** sign-up, verification, sign-in, sign-out, password reset, protected route behavior, and tests.
3. **Organizations, memberships, roles:** first migration, atomic personal-organization bootstrap, membership/role helpers, RLS policies, and cross-tenant/role tests.
4. **Organization switching and server authorization guards:** protected application shell after sign-in, organization selector, and audit events.
5. **Private storage and Reports data:** only when dataset upload work starts, with bucket policies and upload limits.

Each slice should be independently reviewed, linted, typechecked, tested, and built before the next one starts.

## 9. Decisions required before implementation

- Which sign-in method ships first (recommended: email/password with verification) and whether any OAuth provider is required for launch.
- Whether self-serve organization creation is allowed in addition to the automatic personal organization.
- Whether a read-only `viewer` role is needed in the first release.
- Invitation flow, ownership transfer, and account deletion expectations.
- Supabase project region and separate development/staging/production project ownership.
- Who has access to production secrets and how rotation/incident response will work.

## 10. Manual steps outside this repository

These require Supabase account access and must be done by an authorized owner when implementation is approved:

1. Create separate Supabase projects for development, staging/preview, and production.
2. Record project URLs and anon/publishable keys in local `.env.local` and deployment environment settings; keep the service-role key server-only and unused initially.
3. Configure Auth email templates, sender domain, site URL, and redirect URLs per environment.
4. Link the Supabase CLI to the intended project and apply reviewed migrations through the migration workflow.
5. Verify RLS and role behavior with dedicated test users before any real customer data is stored.
