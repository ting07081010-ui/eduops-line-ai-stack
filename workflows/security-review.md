# Security Review Workflow

## When to Review

- Every PR that touches `presidio/`, `line/`, or `n8n/`
- Any change to `.env.example` or docker-compose
- Any new external API integration

## Review Checklist

### PII Handling
- [ ] Presidio still runs before any LLM call
- [ ] No new PII types introduced without corresponding recognizer
- [ ] Masking is applied in n8n workflow, not just in code
- [ ] Dify apps receive only masked text

### Secrets
- [ ] No hardcoded API keys
- [ ] `.env.example` contains only placeholders
- [ ] CI secret scan passes

### Docker
- [ ] No unnecessary port exposure
- [ ] Health checks configured
- [ ] No `--privileged` or `host` network mode

### LINE Webhook
- [ ] Signature verification is enforced
- [ ] Raw body is preserved for verification
- [ ] No message content logged to stdout

## Running a Security Review

```bash
# 1. Check for secrets
grep -rEn 'sk-[A-Za-z0-9]{20,}' --include=*.{mjs,js,ts,json,yml,yaml} .

# 2. Check docker config
docker compose config

# 3. Verify Presidio recognizes new patterns
python presidio/tw_recognizers.py

# 4. Run evals
cd evals && node run-evals.mjs
```
