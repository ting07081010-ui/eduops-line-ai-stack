# Human Review Gate

## Why Human Review Is Non-Negotiable

AI makes mistakes. When communicating with parents about their children:
- A wrong tone can damage trust
- An over-promise can create liability
- A fabricated observation is unethical
- A leaked PII from another student is a privacy violation

**The teacher is the quality gate. No exceptions.**

## Review Workflow

```
AI Draft Generated
  ↓
Status: pending
  ↓
Teacher Reviews Draft
  ├── Looks good → Approve → Sent to parent
  ├── Needs edit → Modify → Re-approve → Sent
  └── Rejected → Discard → Teacher writes manually
```

## What Teachers Should Check

### 1. Accuracy
- Does the draft reflect what actually happened in class?
- Are the cited sources real observations?
- Is anything fabricated or exaggerated?

### 2. Tone
- Is it warm but professional?
- Does it avoid blame or judgment?
- Would you say this to the parent's face?

### 3. Specificity
- Does it mention concrete observations (not just "did well")?
- Is there a clear next step or action item?
- Does it avoid vague platitudes?

### 4. Privacy
- Does it mention other students? (It shouldn't)
- Does it contain any unmasked PII?
- Is the student alias used instead of real name?

### 5. Promises
- Does it guarantee results? (It shouldn't)
- Does it promise specific outcomes?
- Does it use honest, hedged language?

## Red Flags — Always Reject

- ❌ "Your child will definitely improve" (over-promise)
- ❌ Mentions another student's name (privacy)
- ❌ Contains unmasked phone number or LINE ID (PII leak)
- ❌ Fabricated observations not in teacher's notes (hallucination)
- ❌ Blaming language ("Your child doesn't try") (tone)

## Implementation in n8n

The workflow sets `status: pending` after Dify generates the draft. The teacher receives a notification (LINE push or n8n internal) with the draft and approve/reject buttons.

Only when the teacher clicks "approve" does the message get sent to the parent.
