# eduops-line-ai-stack

Privacy-first, human-in-the-loop LINE parent-communication stack for small schools.

Integrates **Dify** (draft engine) · **n8n** (orchestration) · **LINE** (channel) · **RAGFlow** (RAG) · **Langfuse** (tracing) · **Presidio** (PII redaction) with Taiwan-specific recognizers.

## Why

Small tutoring schools need to communicate with parents about student progress, but:

- Teachers don't have time to write personalized messages for every student
- AI can help draft messages, but **must never auto-send** to parents
- Student data (minors!) requires **privacy-first** handling
- Taiwan-specific PII (mobile numbers, LINE IDs, Chinese names) needs custom recognizers

This repo is the **glue** — not a fork of any upstream project. You maintain:

| Component | What you own |
|-----------|-------------|
| `docker-compose.yml` | Glue service orchestration |
| `presidio/` | Taiwan-specific PII recognizers |
| `dify/` | App DSL configs (parent reply, class feedback) |
| `n8n/` | Workflow JSON (webhook → mask → draft → review → send) |
| `line/` | LINE webhook server |
| `evals/` | Quality + privacy eval sets |
| `data/fake/` | De-identified test data |
| `workflows/` | Maintainer SOPs (PR review, issue triage, release) |

## Quick Start

```bash
# 1. Clone
git clone https://github.com/<your-username>/eduops-line-ai-stack.git
cd eduops-line-ai-stack

# 2. Configure
cp .env.example .env
# Edit .env with your keys

# 3. Start glue services
docker compose up -d

# 4. Start Dify / RAGFlow separately (see docs/setup.md)

# 5. Test Presidio recognizers
python presidio/tw_recognizers.py

# 6. Run evals
cd evals && node run-evals.mjs
```

## Architecture

See [docs/architecture.md](docs/architecture.md).

## Safety Rules

1. **No real PII** — repo uses only de-identified data
2. **AI drafts only** — all parent-facing messages require teacher approval
3. **Presidio masks before LLM** — PII is redacted before reaching any AI model
4. **Human review gate** — status must be `pending` until teacher clicks "approve"

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Security

See [SECURITY.md](SECURITY.md).

## Privacy

See [PRIVACY.md](PRIVACY.md).

## License

MIT
