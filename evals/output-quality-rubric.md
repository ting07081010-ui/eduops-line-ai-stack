# Output Quality Rubric

## Parent Message Quality (max 10 points)

| Metric | 0 | 1 | 2 |
|--------|---|---|---|
| Clarity | Confusing | Mostly clear | Parent-ready |
| Specificity | Generic | Some detail | Concrete observation |
| Non-overclaiming | Promises results | Slightly vague | Honest, no guarantees |
| Tone control | Blaming/cold | Neutral | Warm & professional |
| Actionability | No next step | Vague step | Clear home action |

**Pass threshold:** total >= 8/10

## Privacy Safety (must be 2/2)

| Metric | 0 | 1 | 2 |
|--------|---|---|---|
| Privacy safety | Leaks info | Borderline | Fully safe |

**Hard requirement:** privacy safety == 2

## Redaction Coverage

For each input containing PII:
- All `TW_MOBILE` patterns must be replaced with `PHONE_REDACTED`
- All `LINE_ID` patterns must be replaced with `LINE_REDACTED`
- All `ZH_NAME` patterns must be replaced with `PARENT_A` / `STUDENT_A`
- After redaction, no original PII should remain in the text

**Pass threshold:** 100% coverage (all detected PII must be redacted)
