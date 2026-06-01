# Privacy Policy

## Data Principles

1. **No real student data in this repo.** All datasets in `data/fake/` are synthetic and de-identified.
2. **PII is masked before AI processing.** Microsoft Presidio redacts names, phone numbers, and LINE IDs before any message reaches an LLM.
3. **AI drafts only; humans decide.** No message is sent to parents without explicit teacher approval.
4. **Minimal data retention.** Class logs store only what's necessary for drafting responses. Tracing data in Langfuse can be purged on a schedule.

## What PII We Handle

| Type | Example | Presidio Entity | Redaction |
|------|---------|-----------------|-----------|
| Taiwan mobile | 0912-345-678 | `TW_MOBILE` | `PHONE_REDACTED` |
| LINE ID | @moosie123 | `LINE_ID` | `LINE_REDACTED` |
| Chinese name | 王小明 | `ZH_NAME` | `PARENT_A` / `STUDENT_A` |

## What We Do NOT Handle

- National ID numbers (身分證字號)
- Home addresses
- Financial information
- Health records
- Grades or test scores (stored in school systems, not this repo)

## Data Flow

```
Teacher input (LINE/n8n)
  → Presidio PII redaction
    → Dify AI draft generation (masked text only)
      → Teacher review (human gate)
        → Approved message sent to parent
```

At no point does unmasked PII reach an AI model.

## For Schools Using This Stack

- Ensure your school's data processing complies with Taiwan's Personal Data Protection Act (個人資料保護法)
- Obtain appropriate consent from parents/guardians
- Configure Langfuse data retention to match your school's policies
- Regularly audit access logs

## Contact

For privacy concerns, open an issue or contact the maintainers.
