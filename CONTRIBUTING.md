# Contributing to `cro-content-writer`

Thank you for helping improve empirical conversion copywriting tooling. Every contribution—whether a new industry eval case, linter precision rule, or framework refinement—must follow our evidence-first engineering standards.

## Core Contribution Rules

1. **Zero External Runtime Dependencies:** Never add `dependencies` to `package.json`. All scripts in `scripts/`, `bin/`, and `tests/` must run cleanly on pure Node.js (`>= 18`) built-in ESM modules.
2. **Evidence Over Opinion:** New CRO heuristics, headline patterns, or cognitive biases added to `skills/cro-content-writer/references/` must reference verifiable empirical models (MECLABS, CXL ResearchXL, Schwartz, Kahneman/Tversky, Baymard, BJ Fogg, or controlled A/B telemetry)—never unverified guru folklore.
3. **Zero AI-Slop or Placeholders:** Never introduce banned corporate clichés, fabricated case-study numbers, or unfinished marker tags inside reference manuals or examples.
4. **Preserve Progressive Disclosure:** Keep `skills/cro-content-writer/SKILL.md` strictly under **380 lines** and its frontmatter `description` under **300 characters**. Place deep playbooks inside `skills/cro-content-writer/references/`.
5. **Single Source of Truth:** Edit `skills/cro-content-writer/` directly—never manually edit `.agent/skills/cro-content-writer/`. Run `node scripts/sync-adapters.mjs` after any skill update.

## Local Verification Checklist

Before opening a Pull Request, run all four verification gates locally:

```bash
node scripts/sync-adapters.mjs
node scripts/validate-skill.mjs
node --test tests/*.test.mjs
```

If updating copy examples under `examples/`, verify every rewritten asset scores `>= 80/100` using `node scripts/cro-lint.mjs`.
