# Privacy & Minors

## Why This Matters

This project handles communication about **minors** (students in tutoring schools). Taiwan's Personal Data Protection Act (個人資料保護法, PDPA) and common-sense ethics require special care.

## Core Principles

### 1. No Real Student Data in This Repo

All data in `data/fake/` is synthetic. Never commit:
- Real student names
- Real phone numbers
- Real LINE IDs
- Real addresses
- Real grades or test scores

### 2. PII Is Masked Before AI Processing

Presidio detects and masks PII **before** any text reaches an LLM:

| Entity | Pattern | Redaction |
|--------|---------|-----------|
| TW_MOBILE | 09xx-xxx-xxx | `PHONE_REDACTED` |
| LINE_ID | @username | `LINE_REDACTED` |
| ZH_NAME | 王小明 | `PARENT_A` / `STUDENT_A` |

### 3. AI Only Drafts, Never Sends

Every parent-facing message must be reviewed and approved by a teacher. The system never auto-sends.

### 4. Minimal Data Retention

- Class logs: keep only what's needed for drafting
- Langfuse traces: configure retention policy
- n8n executions: clean up old runs regularly

## Compliance Checklist for Schools

- [ ] Obtain consent from parents/guardians for AI-assisted communication
- [ ] Inform parents that messages are drafted with AI assistance
- [ ] Ensure teachers review every message before sending
- [ ] Configure data retention policies in Langfuse
- [ ] Regularly audit who has access to the system
- [ ] Keep audit logs of all sent messages

## What This System Does NOT Do

- Store real student data
- Auto-send messages to parents
- Share data between different students' parents
- Make academic predictions or promises
- Handle financial or medical information

## References

- [Taiwan PDPA](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=I0050021)
- [Microsoft Presidio Documentation](https://microsoft.github.io/presidio/)
