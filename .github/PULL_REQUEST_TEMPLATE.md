## Summary
Explain what changed and why.

## Verification Checklist
- [ ] Edited canonical `skills/cro-content-writer/` (never edited `.agent/skills/` manually)
- [ ] Ran `node scripts/sync-adapters.mjs`
- [ ] Ran `node scripts/validate-skill.mjs` (`0` errors)
- [ ] Ran `node --test tests/*.test.mjs` (100% pass)
- [ ] Ran `node scripts/cro-lint.mjs` on any updated copy examples (`>= 80/100`)
- [ ] Zero runtime dependencies added to `package.json`
