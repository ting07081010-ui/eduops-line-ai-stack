# Codex Workflow: Prompt Regression Review

## Purpose
Ensure prompt changes don't introduce regressions in quality or safety.

## Trigger
PR modifies any file in `prompts/` or `dify/`

## Codex Tasks

### 1. Compare Prompt Versions
Read the old and new versions of the changed prompt. Identify:
- What changed in the instructions
- What changed in the safety rules
- What changed in the output format

### 2. Run Eval Regression
Execute the eval suite and compare results:
```bash
node evals/run-evals.mjs --live
```

### 3. Check for Safety Regressions
Specifically verify:
- Over-promising guardrails are intact
- Privacy rules are unchanged or strengthened
- Tone requirements are maintained
- Other-student mention prevention is intact

### 4. Check Output Format
If the prompt specifies JSON output:
- Verify JSON schema is still valid
- Check that required fields are unchanged
- Ensure new fields are optional or documented

### 5. Generate Regression Report
Output:
- ✅ No regressions found
- ⚠️ Potential regressions (list each)
- ❌ Breaking regressions (block merge)
