# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability, **do not** open a public issue.

Instead, email: [security contact TBD]

We will respond within 72 hours and work with you to understand and address the issue.

## Scope

This repo contains **glue code** — configuration, workflow JSON, and custom recognizers. It does not contain upstream source code for Dify, n8n, RAGFlow, Langfuse, or Presidio.

Security concerns in upstream projects should be reported to their respective maintainers.

## Known Security Considerations

### PII Handling

- **Presidio runs before LLM** — all PII must be masked before reaching any AI model
- **No real student data** — `data/fake/` contains only synthetic, de-identified data
- **Human review gate** — AI-drafted messages never auto-send; teacher approval is mandatory

### API Keys

- Never commit real API keys to the repo
- Use `.env` (gitignored) for all secrets
- CI includes a secret scan that blocks commits containing patterns like `sk-...`

### LINE Webhook

- Webhook signature verification is required (`x-line-signature` header)
- The webhook server only forwards to n8n; it does not process message content directly

### Docker Services

- Services run on localhost by default; do not expose to the internet without proper authentication
- Use strong, unique passwords in `.env` for n8n basic auth and Langfuse

## Supported Versions

| Version | Supported |
|---------|-----------|
| latest on `main` | ✅ |
| older tags | ❌ |
