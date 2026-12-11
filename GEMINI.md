# GEMINI.md — Google Antigravity & Gemini CLI Instructions

This workspace houses the **`cro-content-writer`** skill ecosystem. Antigravity automatically discovers `.agent/skills/cro-content-writer/`, `.agent/rules/cro-anti-slop.md`, and the `/cro-audit`, `/cro-rewrite`, and `/cro-ab-test` workflows inside `.agent/workflows/`.

## Authoring & Maintenance Rules
1. **Single Source of Truth:** Edit `skills/cro-content-writer/` first, then immediately run `node scripts/sync-adapters.mjs` so `.agent/skills/cro-content-writer/` remains byte-for-byte identical.
2. **Progressive Disclosure Discipline:** Keep `skills/cro-content-writer/SKILL.md` strictly under 380 lines; place detailed domain frameworks inside `skills/cro-content-writer/references/`.
3. **Zero Runtime Dependencies:** All tools under `scripts/`, `bin/`, and `tests/` use pure Node.js (`>= 18`) built-in ESM modules (`node:fs`, `node:path`, `node:test`, `node:assert`).
4. **Verification Gate:** Run `node scripts/validate-skill.mjs` and `node --test tests/*.test.mjs` after every structural or script change, and verify copy rewrites with `node scripts/cro-lint.mjs`.
