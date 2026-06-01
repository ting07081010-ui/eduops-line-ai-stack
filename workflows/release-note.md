# Release Note Workflow

## Process

1. Ensure all PRs for the release are merged
2. Run evals: `node evals/run-evals.mjs`
3. Run secret scan: `grep -rEn 'sk-[A-Za-z0-9]{20,}' --include=*.{mjs,js,ts,json,yml,yaml} .`
4. Update CHANGELOG.md from Conventional Commits:
   ```bash
   # Group by type
   git log --oneline v0.1.0..HEAD | grep "^feat" | sed 's/^feat: /- /'
   ```
5. Tag release: `git tag v0.2.0`
6. Push tag: `git push origin v0.2.0`
7. Create GitHub release: `gh release create v0.2.0 --title "v0.2.0" --notes-file CHANGELOG.md`

## Conventional Commits → Release Notes Mapping

| Commit prefix | Release section |
|---------------|-----------------|
| `feat:` | ✨ Features |
| `fix:` | 🐛 Bug Fixes |
| `docs:` | 📚 Documentation |
| `ci:` | 🔧 CI/CD |
| `refactor:` | ♻️ Refactoring |
| `test:` | 🧪 Tests |
