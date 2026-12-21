# Definition of Done

A feature is not done until:
- Acceptance criteria are met.
- Loading, empty, success, and error states exist where relevant.
- Server-side authorization is implemented.
- Tenant isolation is tested.
- Input validation and failure handling exist.
- Keyboard and responsive behavior are checked.
- Arabic RTL and English LTR are checked when UI is affected.
- Unit/integration tests cover critical logic.
- Lint and typecheck pass.
- No secrets or customer data are committed.
- Documentation is updated.
- The agent reports what was actually tested and any remaining limitations.

Before a pilot:
- Review Supabase RLS policies.
- Test cross-organization access denial.
- Test malicious/oversized/invalid uploads.
- Review data retention and deletion.
- Review AI data disclosure and provider terms.
- Verify backups, monitoring, and incident response basics.
