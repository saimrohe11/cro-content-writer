# AGENTS.md — Universal Agent Discovery Specification

This repository provides the **`cro-content-writer`** Agent Skill (`skills/cro-content-writer/SKILL.md`) and a zero-dependency Node.js copy quality linter (`scripts/cro-lint.mjs`).

## Discovery & Canonical Source
- **Canonical Skill:** `skills/cro-content-writer/SKILL.md`
- **Reference Playbooks:** `skills/cro-content-writer/references/01-conversion-science.md` through `09-ab-testing-and-metrics.md`
- **Deliverable Templates:** `skills/cro-content-writer/templates/`

## Execution Protocol for Coding & Writing Agents
1. Whenever asked to write, audit, or optimize conversion copy (landing pages, pricing tables, e-commerce PDPs, paid ads, lifecycle emails, onboarding microcopy, or A/B tests), read `skills/cro-content-writer/SKILL.md` first.
2. Follow **Progressive Disclosure**: load only the 1–3 relevant files from `skills/cro-content-writer/references/` specified in the routing table—never bulk-load all 9 files unnecessarily.
3. Enforce zero fabricated stats/testimonials (`[INSERT: verified metric]` placeholders when data is missing) and zero AI-slop clichés.
4. Run the deterministic verification suite after edits or copy generation:
   - Copy linting: `node scripts/cro-lint.mjs <file> --audience <b2c|b2b|technical> --min-score 80`
   - Repo validation: `node scripts/validate-skill.mjs`
   - Unit tests: `node --test tests/*.test.mjs`
   - Adapter sync (after editing canonical `skills/`): `node scripts/sync-adapters.mjs`
