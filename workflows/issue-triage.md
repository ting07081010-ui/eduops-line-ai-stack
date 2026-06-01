# Issue Triage Workflow

## Labels

| Label | Meaning | Response Time |
|-------|---------|---------------|
| `bug` | Something is broken | 48h |
| `enhancement` | New feature or improvement | 1 week |
| `privacy` | Privacy-related concern | 24h |
| `security` | Security vulnerability | ASAP |
| `documentation` | Docs improvement | 1 week |
| `good first issue` | Beginner-friendly | — |
| `eval` | Eval-related | 48h |
| `ci` | CI/CD related | 48h |

## Triage Process

1. **New issue arrives** → Read description, check for duplicates
2. **Label appropriately** → Use labels from table above
3. **Prioritize**:
   - 🔴 `security` or `privacy` → Drop everything
   - 🟡 `bug` → Next sprint
   - 🟢 `enhancement` → Backlog
4. **Respond** → Acknowledge within 48h, even if just "we'll look into this"
5. **Assign** → If maintainer can handle, assign; if `good first issue`, leave unassigned

## Issue Templates

- Bug Report: `ISSUE_TEMPLATE/bug_report.md`
- Feature Request: `ISSUE_TEMPLATE/feature_request.md`
