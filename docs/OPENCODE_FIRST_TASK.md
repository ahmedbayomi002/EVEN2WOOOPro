# First task for OpenCode — inspect, plan, and bootstrap carefully

Paste the following task into OpenCode after opening this repository:

---

Read `AGENTS.md`, `README.md`, and every file in `docs/` first.

We are starting EVEN2WOO AI. The first product is EVEN2WOO Reports. Your task in this first session is **repository inspection and a safe implementation plan**, not a full product build.

1. Inspect the current folder and available runtime/toolchain. Do not overwrite existing work.
2. Check whether Node.js, npm/pnpm, and Git are available and report versions.
3. Recommend a compatible Next.js/TypeScript setup and package manager based on the actual environment and current stable compatibility. Do not guess versions.
4. Propose a minimal folder structure for a modular monolith.
5. Identify the smallest first implementation slice: app shell + health/status page + lint/typecheck/test baseline.
6. List environment variables that will eventually be needed, but do not request or create real secrets.
7. Identify risks and unresolved decisions.
8. If the folder is empty and the toolchain is suitable, ask for approval before scaffolding. Do not install dependencies or modify files until approval is given.

Return:
- Environment findings
- Proposed architecture
- Exact files you intend to create
- Commands you intend to run
- Risks and decisions requiring owner input

Do not build authentication, database schema, billing, AI integrations, or dashboards in this first task.
---
