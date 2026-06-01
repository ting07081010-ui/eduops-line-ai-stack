# eduops-line-ai-stack

Privacy-first, human-in-the-loop LINE parent-communication stack for small schools.

Integrates **Dify** (draft engine) · **n8n** (orchestration) · **LINE** (channel) · **RAGFlow** (RAG) · **Langfuse** (tracing) · **Presidio** (PII redaction) with Taiwan-specific recognizers.

## Problem

Small tutoring schools spend 5-15 minutes per student per class on admin: recording observations, drafting parent messages, tracking follow-ups. For a teacher with 20 students, that's 2+ hours of weekly overhead — and the output is inconsistent, risky (potential PII leaks), and easily lost.

## Who This Is For

- Small tutoring schools (6-30 students) without engineering teams
- Individual teachers handling both teaching and parent communication
- EdTech builders looking for a privacy-first AI operations starting point

## What This Repo Provides

| Module | Description |
|--------|-------------|
| `presidio/` | Taiwan-specific PII recognizers (mobile, LINE ID, Chinese name) |
| `dify/` | App DSL configs (parent reply draft, class feedback) |
| `n8n/` | Workflow JSON (webhook → mask → draft → review → send) |
| `line/` | LINE webhook server with signature verification |
| `evals/` | Quality + privacy eval sets with runner |
| `data/fake/` | De-identified test data |
| `docs/` | Architecture, setup, privacy, safety, maintainer guides |
| `workflows/` | Maintainer SOPs (PR review, issue triage, release) |
| `codex-workflows/` | Codex-assisted maintainer automation |
| `schemas/` | JSON schemas for lesson records, messages, tasks, risk checks |

## Quick Start

```bash
# 1. Clone
git clone https://github.com/ting07081010-ui/eduops-line-ai-stack.git
cd eduops-line-ai-stack

# 2. Configure
cp .env.example .env
# Edit .env with your keys

# 3. Start glue services
docker compose up -d

# 4. Test Presidio recognizers
python presidio/tw_recognizers.py

# 5. Run evals
cd evals && node run-evals.mjs
```

## Example Workflows

### Teacher After-Class Note
```
Input:  "S-003 today's past tense, speaking improved, irregular verbs still mixed up"
Output: Structured lesson record (JSON) with topic, observations, homework status, follow-ups
```

### Parent Weekly Summary
```
Input:  Lesson record
Output: 120-200 char zh-TW message with observable behavior + parent action
```

### Risk Check
```
Input:  Draft parent message
Output: Verdict (approve/block/review) with privacy, tone, over-promising assessment
```

### Task Router
```
Input:  Lesson record
Output: Teacher tasks, admin tasks, parent actions (three pools)
```

## Privacy Principles

1. **No real PII in this repo** — all data in `data/fake/` is synthetic
2. **Presidio masks before LLM** — PII is redacted before reaching any AI model
3. **AI drafts only** — all parent-facing messages require teacher approval
4. **PII scanner on commit** — pre-commit hook blocks real PII from entering the repo
5. **Four privacy layers** — consent, de-identification, review gate, retention policy

## Architecture

See [docs/architecture.md](docs/architecture.md).

## Roadmap

- [x] v0.1.0 — Initial release (5 prompts, 4 schemas, CLI, LINE demo, evals, CI)
- [ ] v0.2.0 — Moosie MVP upgrade (expanded schema, risk gate, task pools)
- [ ] v0.3.0 — CEFR skill tracking + student progress trends
- [ ] v0.4.0 — LINE quick-reply + Google Sheet / Notion export
- [ ] v0.5.0 — Dashboard (yellow students, retention signals, trends)

## How Codex Helps Maintainers

This project uses Codex for five maintainer workflows:
1. **Issue triage** — auto-label and prioritize
2. **PR review** — privacy, security, quality checks
3. **Prompt regression** — verify prompt changes don't break things
4. **Release notes** — generate from Conventional Commits
5. **Security review** — scan for PII and API key exposure

See [docs/codex-for-maintainers.md](docs/codex-for-maintainers.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Security

See [SECURITY.md](SECURITY.md).

## Privacy

See [PRIVACY.md](PRIVACY.md).

## License

MIT
