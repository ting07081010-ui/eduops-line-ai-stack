# Codex Workflow: Security Review

## Purpose
Automated security review for PRs that touch sensitive areas.

## Trigger
PR modifies: `presidio/`, `line/`, `docker-compose.yml`, `.env.example`, or any file containing API endpoints

## Codex Security Checklist

### 1. API Key Exposure
- [ ] No hardcoded API keys in code
- [ ] `.env.example` contains only placeholders
- [ ] No keys in comments or documentation
- [ ] CI secret scan passes

### 2. PII Handling
- [ ] Presidio runs before any LLM call
- [ ] No new PII types without corresponding recognizer
- [ ] Masking is applied in n8n workflow, not just in code
- [ ] Dify apps receive only masked text

### 3. LINE Webhook Security
- [ ] Signature verification is enforced
- [ ] Raw body is preserved for verification
- [ ] No message content logged to stdout
- [ ] Webhook URL is not hardcoded

### 4. Docker Security
- [ ] No unnecessary port exposure
- [ ] Health checks configured
- [ ] No `--privileged` or `host` network mode
- [ ] Secrets not baked into images

### 5. Data Flow Security
- [ ] No path from real PII to external APIs
- [ ] Teacher approval required before parent message sent
- [ ] Audit trail exists for all sent messages
- [ ] Retention policy is documented

## Codex Output
Post a security review comment:
- 🟢 No issues found
- 🟡 Minor concerns (list each)
- 🔴 Critical issues (block merge)
