# Using Codex as a Maintainer

## What is Codex?

Codex is an AI coding agent that can help maintainers with routine tasks: reviewing PRs, triaging issues, generating release notes, and scanning for security issues.

## How We Use Codex

This project uses Codex for five maintainer workflows:

### 1. Issue Triage
When a new issue is opened, Codex:
- Reads the title and body
- Suggests labels (bug, enhancement, privacy, etc.)
- Assigns priority
- Checks for duplicates
- Posts a summary comment

### 2. PR Review
When a PR is opened or updated, Codex:
- Checks for hardcoded secrets
- Verifies no real PII in code
- Reviews prompt changes for safety
- Validates schema changes
- Posts a review comment

### 3. Prompt Regression
When a prompt file changes, Codex:
- Compares old and new versions
- Runs the eval suite
- Checks for safety regressions
- Reports any breaking changes

### 4. Release Notes
When a tag is pushed, Codex:
- Collects all commits since last tag
- Groups by Conventional Commits type
- Generates formatted release notes
- Creates a GitHub release

### 5. Security Review
For PRs touching sensitive areas, Codex:
- Scans for API key exposure
- Verifies PII handling
- Checks Docker security
- Reviews data flow security

## Codex API Credits

This project receives API credits through the Codex for Open Source program. Credits are used for:
- PR review and issue triage
- Prompt regression testing
- Release note generation
- Security and privacy checks

## Setting Up Codex

1. Install Codex: `npm install -g @openai/codex`
2. Set your API key: `export OPENAI_API_KEY=sk-...`
3. Run a workflow: `codex exec "Review this PR for privacy issues"`

## Limitations

- Codex is not a replacement for human review
- Codex may miss nuanced privacy issues
- Codex should never be used to scan repos you don't maintain
- Codex output should always be verified by a human maintainer
