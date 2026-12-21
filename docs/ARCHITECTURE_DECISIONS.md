# Architecture — Initial decisions and validation

## ADR-001: Start as a modular monolith
**Decision:** Begin with one deployable application organized into clear domain modules.
**Reason:** Faster MVP delivery and simpler operations. Split services only when a demonstrated scaling or isolation need exists.
**Status:** Proposed; validate during repository bootstrap.

## ADR-002: Use PostgreSQL as the system of record
**Decision:** Supabase-hosted PostgreSQL is the proposed primary database.
**Reason:** Relational integrity, mature SQL, and support for tenant-scoped access.
**Requirement:** Database policies and server authorization must both be reviewed. Never assume frontend filtering provides isolation.

## ADR-003: Provider-independent AI boundary
**Decision:** Put model calls behind an internal adapter/interface.
**Reason:** Avoid coupling business logic to one model provider and allow cost, latency, and quality comparisons.
**Requirement:** Record model/provider metadata and usage without storing secrets. Define what customer data is sent externally.

## ADR-004: Deterministic analytics before generative interpretation
**Decision:** Compute metrics, aggregations, and chart data with deterministic code. Use AI to explain or help explore computed results.
**Reason:** Prevent hallucinated business metrics and improve reproducibility.
**Requirement:** AI answers must identify the dataset and computed evidence used.

## ADR-005: Organization-scoped data
**Decision:** All customer-owned records must have an organization/tenant ownership model.
**Requirement:** Every protected read/write checks membership and permission server-side; database-level policies enforce isolation.

## Proposed module boundaries
- identity: users, sessions, organization membership
- organizations: workspaces and settings
- access: roles and permissions
- datasets: uploads, metadata, validation, profiling
- analytics: calculations, chart specifications, insights
- assistant: grounded natural-language questions
- exports: generated files and download authorization
- platform: usage, audit events, notifications, administration

Do not create all modules as empty abstractions. Introduce them when a real feature requires them.
