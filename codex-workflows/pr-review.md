# Codex Workflow: PR Review

## Purpose
Automated code review for pull requests using Codex.

## Trigger
PR opened or updated

## Codex Review Checklist

### Privacy & PII
- [ ] No real student names, phone numbers, or LINE IDs in code
- [ ] No hardcoded API keys or secrets
- [ ] Fake data uses only de-identified patterns (S-001, 0912-345-678)
- [ ] Presidio recognizer changes don't weaken detection

### Prompt Quality
- [ ] New prompts include safety rules section
- [ ] No over-promising language in prompts
- [ ] Parent-facing prompts are zh-TW by default
- [ ] Prompts don't instruct AI to mention other students

### Schema Changes
- [ ] Schema changes are backward-compatible or documented as breaking
- [ ] New fields have sensible defaults
- [ ] `additionalProperties: false` is maintained

### Evals
- [ ] New prompts have corresponding eval cases
- [ ] Evals cover both happy path and failure modes
- [ ] Privacy risk evals are included for parent-facing changes

### Documentation
- [ ] README updated if behavior changed
- [ ] New environment variables documented in .env.example
- [ ] Architecture doc updated if flow changed

## Codex Output
Post a review comment with:
1. Summary of changes
2. Issues found (if any)
3. Suggested improvements
4. Privacy risk assessment
