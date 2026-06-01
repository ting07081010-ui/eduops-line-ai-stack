# PR Review Workflow

## Checklist

For every PR, verify:

### Code Quality
- [ ] Commit messages follow Conventional Commits
- [ ] One logical change per PR
- [ ] No unrelated formatting changes
- [ ] Code is readable and commented where needed

### Privacy & Security
- [ ] No real PII in any file
- [ ] No hardcoded API keys or secrets
- [ ] Presidio recognizer changes don't weaken detection
- [ ] No new data exposure paths

### Functionality
- [ ] Docker compose still works (`docker compose config`)
- [ ] Evals still pass (`node evals/run-evals.mjs`)
- [ ] n8n workflow JSON is valid
- [ ] Dify DSL is valid YAML

### Documentation
- [ ] README updated if behavior changed
- [ ] New environment variables documented in `.env.example`
- [ ] Architecture doc updated if flow changed
