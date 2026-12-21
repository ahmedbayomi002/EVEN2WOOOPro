# Instructions for AI coding agents

## Mission
Build EVEN2WOO AI as a dependable, secure, commercially viable SaaS ecosystem. The first product is EVEN2WOO Reports.

## Non-negotiable working rules
1. Read the relevant documentation before making changes.
2. Do not implement broad features from assumptions. If a requirement is ambiguous and materially affects architecture, stop and ask one focused question.
3. Work in small, reviewable increments. State the plan before changing files.
4. Never claim a feature works unless it has been run and verified.
5. After each change, run relevant linting, type checks, and tests. Report exact commands and outcomes.
6. Do not silently weaken tests, TypeScript strictness, security, validation, or accessibility to make a build pass.
7. Do not add dependencies without explaining why they are needed.
8. Do not introduce paid services, external integrations, or provider lock-in without documenting the trade-off.
9. Keep secrets in environment variables. Never print, commit, or expose secret values.
10. Use migrations for database changes. Never rely on manual production database edits.
11. Enforce organization-level data isolation on the server and in database policies. UI hiding is not authorization.
12. Validate uploaded files, file size, file type, row/column limits, and parsing errors.
13. AI outputs must be grounded in available data, clearly label uncertainty, and never invent metrics.
14. Keep Arabic RTL and English LTR support in the architecture from the start.
15. Do not build future products until the shared foundation and Reports MVP are validated.

## Architecture principles
- Modular monolith first; avoid premature microservices.
- Separate domain logic from UI and provider-specific SDKs.
- Use server-side authorization for every protected operation.
- Use explicit schemas and runtime validation at system boundaries.
- Make expensive or long-running data processing observable and retry-safe.
- Add audit events for security-sensitive actions.
- Design for tenant isolation, but do not over-engineer billing before product value is proven.

## Required response format after each task
- What changed
- Why it changed
- Files added/modified
- Commands run and actual results
- Tests not run and why
- Risks / open questions
- Recommended next small task

## Stop conditions
Stop and ask before:
- Choosing a billing/payment provider.
- Adding production credentials.
- Enabling public sharing of customer data.
- Changing tenant isolation or authorization architecture.
- Sending customer data to an external AI provider.
- Deleting or migrating user data.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
