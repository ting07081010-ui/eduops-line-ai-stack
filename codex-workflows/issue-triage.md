# Codex Workflow: Issue Triage

## Purpose
Automatically categorize and prioritize new issues using Codex.

## Trigger
New issue opened

## Codex Tasks

### 1. Classify Issue Type
Read the issue title and body. Assign one label:
- `bug` — something is broken
- `enhancement` — new feature or improvement
- `privacy` — privacy or PII concern
- `security` — security vulnerability
- `documentation` — docs improvement
- `eval` — eval-related
- `ci` — CI/CD related
- `line-bot` — LINE integration
- `schema` — data structure change

### 2. Assign Priority
- 🔴 `critical`: security, privacy leak, data loss
- 🟡 `high`: broken functionality, blocking issue
- 🟢 `medium`: enhancement, improvement
- ⚪ `low`: nice-to-have, cosmetic

### 3. Check for Duplicates
Search existing issues for similar titles or descriptions. If found, add a comment linking to the duplicate.

### 4. Add Milestone
Based on priority and type, assign to appropriate milestone:
- Critical/high → current release
- Medium → next release
- Low → backlog

### 5. Generate Summary
Add a one-line summary comment: "This issue is about [X] and affects [Y]. Suggested label: [Z]."
