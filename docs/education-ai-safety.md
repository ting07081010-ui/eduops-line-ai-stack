# Education AI Safety Guide

## Why Education AI Needs Special Care

Unlike general AI applications, education AI deals with:
- **Minors** — students are children, with special legal protections
- **Trust relationships** — parents trust schools with their child's wellbeing
- **Emotional stakes** — a poorly worded message can cause unnecessary anxiety
- **Asymmetric power** — parents can't easily verify AI-generated claims

## Five Safety Principles

### 1. AI Drafts, Humans Send
No AI-generated message should reach a parent without teacher review. The AI produces a draft; the teacher decides whether to send it.

### 2. Never Promise Results
Education is not guaranteed. AI must never:
- "Your child will definitely improve"
- "Guaranteed to pass the exam"
- "Will be fluent in 3 months"

Instead: "We're focusing on irregular verbs this week" or "Your child showed confidence in speaking today."

### 3. Never Mention Other Students
A parent should never learn about another child's performance through their own child's report. The AI must:
- Never include other student names or codes
- Never compare students ("unlike Student X, your child...")
- Never reveal class averages or rankings

### 4. Frame Challenges Constructively
When a student is struggling:
- ❌ "Your child is falling behind"
- ✅ "We're adding more practice time for irregular verbs"

The difference: one creates anxiety, the other signals a plan.

### 5. Preserve Institutional Knowledge
Every teacher observation should be:
- Recorded in a structured format
- Attributed to a student code (not a real name)
- Available for future reference
- Retained according to school policy

## Risk Matrix

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| PII leak to AI model | Medium | High | Presidio pre-filtering |
| Over-promising to parent | Medium | Medium | Risk check gate |
| Other-student mention | Low | High | Risk check gate |
| Blaming tone | Low | Medium | Tone detection |
| AI hallucination | Medium | Medium | Teacher review gate |

## Compliance Considerations

### Taiwan (PDPA)
- Student data is personal data under 個人資料保護法
- Parent consent required for data processing
- Data minimization principle applies
- Cross-border transfer restrictions apply

### General Best Practices
- Separate student names from student codes
- Never commit real PII to version control
- Configure data retention policies
- Audit access to student data regularly
