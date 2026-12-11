# CLAUDE.md — Claude Code Project Instructions

Welcome to `cro-content-writer`, an empirical Conversion Rate Optimization (CRO) copywriting skill and deterministic copy linter built with zero external runtime dependencies.

## Repository Layout
- `skills/cro-content-writer/SKILL.md`: Canonical Agent Skill entrypoint (keep strictly `< 380` lines).
- `skills/cro-content-writer/references/`: 9 deep practitioner playbooks (`01`–`09`), loaded on demand via the Phase 2 Routing Table.
- `skills/cro-content-writer/templates/`: 4 ready-to-use audit, wireframe, VoC, and PXL hypothesis templates.
- `scripts/cro-lint.mjs`: Deterministic 0–100 CRO copy scorer across 7 weighted metrics.
- `scripts/validate-skill.mjs`: Frontmatter, link integrity, schema, and adapter-sync validator.
- `scripts/sync-adapters.mjs`: Mirrors canonical `skills/cro-content-writer/` into `.agent/skills/cro-content-writer/`.

## Rules When Working in This Repo
- Never introduce npm runtime dependencies in `package.json`. Use Node.js (`>= 18`) built-in ESM modules only.
- After modifying any file inside `skills/cro-content-writer/`, run `node scripts/sync-adapters.mjs` and `node scripts/validate-skill.mjs`.
- Before delivering rewritten marketing copy, run `node scripts/cro-lint.mjs <draft.md> --min-score 80` and verify all assertions.
- Run `node --test tests/*.test.mjs` before committing changes.
