# Maintainer Guide

## Role of the Maintainer

The maintainer is responsible for:
1. **Code quality** — reviewing PRs, ensuring tests pass
2. **Privacy safety** — verifying no PII leaks
3. **Prompt quality** — ensuring prompts are safe and effective
4. **Release management** — tagging, changelog, GitHub releases
5. **Community** — responding to issues, helping contributors

## Daily Workflow

### Morning (5 min)
1. Check for new issues
2. Check for new PRs
3. Review CI status

### On New Issue
1. Read and understand the issue
2. Assign labels (bug, enhancement, privacy, etc.)
3. Assign priority (critical, high, medium, low)
4. Respond within 48 hours

### On New PR
1. Run `gh pr checks <pr-number>`
2. Review code changes
3. Verify CI passes
4. Check for PII or security issues
5. Merge or request changes

### On Release
1. Update version in package.json
2. Run full eval suite
3. Create tag: `git tag v0.2.0`
4. Push tag: `git push origin v0.2.0`
5. Create GitHub release with changelog

## Codex-Assisted Maintenance

Use Codex to automate:
- **Issue triage** — auto-label and prioritize
- **PR review** — check for privacy, security, quality
- **Release notes** — generate from Conventional Commits
- **Prompt regression** — verify prompt changes don't break things

See `codex-workflows/` for detailed workflows.

## Safety Rules

1. **Never merge a PR with real PII**
2. **Never merge a PR that weakens privacy checks**
3. **Never release without running evals**
4. **Never ignore a security or privacy issue**
5. **Never commit API keys or secrets**
