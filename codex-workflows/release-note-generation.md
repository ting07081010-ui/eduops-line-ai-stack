# Codex Workflow: Release Note Generation

## Purpose
Auto-generate release notes from Conventional Commits.

## Trigger
Tag pushed (e.g., `v0.2.0`)

## Codex Tasks

### 1. Collect Commits
```bash
git log --oneline v0.1.0..v0.2.0
```

### 2. Group by Type
| Prefix | Section |
|--------|---------|
| `feat:` | ✨ Features |
| `fix:` | 🐛 Bug Fixes |
| `docs:` | 📚 Documentation |
| `ci:` | 🔧 CI/CD |
| `refactor:` | ♻️ Refactoring |
| `test:` | 🧪 Tests |
| `chore:` | 🔨 Maintenance |

### 3. Generate Notes
For each commit:
- Extract the description
- Link to the PR (if available)
- Categorize under the appropriate section

### 4. Add Summary
- Total commits
- Contributors
- Breaking changes (if any)
- Migration notes (if any)

### 5. Create Release
```bash
gh release create v0.2.0 --title "v0.2.0" --notes-file RELEASE_NOTES.md
```

## Example Output
```markdown
## v0.2.0 — Moosie MVP Upgrade

### ✨ Features
- Expanded lesson record schema (8 → 18 fields)
- Added Moosie brand voice to parent messages
- Pre-send risk gate with deterministic verdict
- Three task pools (teacher/admin/parent)

### 🔧 CI/CD
- Added PII scanner to CI pipeline
- Structural eval validation mode

### 📚 Documentation
- Privacy policy with 4-layer framework
- Moosie MVP roadmap
```
