# Contributing to eduops-line-ai-stack

Thank you for your interest in making AI-assisted school operations safer.

## How to Contribute

### Issues

- Use the issue templates provided
- For bug reports: include steps to reproduce, expected vs actual behavior
- For feature requests: describe the use case and why it matters for small schools

### Pull Requests

1. Fork the repo
2. Create a branch from `main` using Conventional Commits naming:
   - `feat/short-description` for features
   - `fix/short-description` for bug fixes
   - `docs/short-description` for documentation
3. Keep PRs small and focused — one change per PR
4. Write clear commit messages following [Conventional Commits](https://www.conventionalcommits.org/)
5. Ensure CI passes (evals + secret scan)
6. Request review

### Commit Message Format

```
type(scope): description

[optional body]
[optional footer]
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `ci`, `chore`

### Code Style

- **Python**: Follow PEP 8; use type hints
- **JavaScript/Node**: Use ESLint defaults; ESM modules
- **YAML/JSON**: 2-space indentation
- **Markdown**: One sentence per line for easier diffs

## What We're Looking For

- **Taiwan-specific Presidio recognizers** — improve coverage and accuracy
- **n8n workflow templates** — for different school scenarios
- **Eval cases** — edge cases for parent messages and privacy
- **Documentation** — setup guides, architecture diagrams, translations
- **Docker improvements** — health checks, startup order, resource limits

## What We're NOT Looking For

- Features that auto-send messages to parents (violates human-review gate)
- Real student data or PII in any file
- Upstream code copied wholesale (we maintain glue, not forks)

## Code of Conduct

Be respectful. This project serves educators who aren't engineers. Help them.
