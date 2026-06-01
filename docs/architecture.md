# Architecture

## System Overview

```
┌─────────┐     ┌──────────────┐     ┌──────────────┐     ┌──────────┐
│  LINE   │────▶│ Webhook Srv  │────▶│     n8n      │────▶│ Presidio │
│ Teacher │     │ (verify sig) │     │ (orchestrate)│     │  (mask)  │
└─────────┘     └──────────────┘     └──────┬───────┘     └────┬─────┘
                                            │                   │
                                            ▼                   ▼
                                     ┌──────────────┐    ┌──────────────┐
                                     │   Dify App   │◀───│  Masked Text │
                                     │ (draft only) │    └──────────────┘
                                     └──────┬───────┘
                                            │
                                            ▼
                                     ┌──────────────┐
                                     │  Teacher     │
                                     │  Review UI   │
                                     │  (pending)   │
                                     └──────┬───────┘
                                            │ approve
                                            ▼
                                     ┌──────────────┐
                                     │  LINE Push   │
                                     │  → Parent    │
                                     └──────────────┘
```

## Data Flow

1. **Teacher sends message via LINE** (e.g., `/report` command with class notes)
2. **Webhook server** verifies LINE signature, forwards to n8n
3. **n8n workflow** orchestrates:
   - Calls Presidio analyzer to detect PII (Taiwan mobile, LINE ID, Chinese name)
   - Calls Presidio anonymizer to mask PII
   - Looks up student alias and class log
   - Sends masked text to Dify for draft generation
4. **Dify** returns a draft reply with citations (masked text only — no raw PII)
5. **n8n** saves draft with `status: pending` and notifies teacher
6. **Teacher reviews** the draft and clicks "approve"
7. **Approved message** is pushed to parent via LINE

## Key Design Decisions

### Why Presidio before LLM?

Minors' PII must never reach an AI model. Presidio runs locally, masks PII, and the LLM only sees redacted text (`PHONE_REDACTED`, `LINE_REDACTED`, `PARENT_A`).

### Why human review gate?

AI can hallucinate, over-promise, or use wrong tone. The teacher is the quality gate. No message reaches parents without explicit approval.

### Why glue, not a monolith?

Each component (Dify, n8n, RAGFlow, Langfuse, Presidio) has its own release cycle and community. This repo maintains **integration configs** — workflow JSON, app DSLs, recognizers — not forks of upstream code.

## Components

| Component | Role | Port |
|-----------|------|------|
| Presidio Analyzer | PII detection | 5002 |
| Presidio Anonymizer | PII masking | 5001 |
| n8n | Workflow orchestration | 5678 |
| Langfuse | Tracing & observability | 3001 |
| Dify | AI draft engine | (external) |
| RAGFlow | RAG pipeline | (external) |
| LINE Webhook | Channel interface | 3000 |
