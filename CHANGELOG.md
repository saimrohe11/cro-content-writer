# Changelog

All notable changes to `cro-content-writer` follow [Semantic Versioning](https://semver.org/).

## [1.0.0] — 2026-12-11

### Added
- **Canonical Agent Skill (`skills/cro-content-writer/SKILL.md`):** 5-phase diagnostic CRO protocol conforming to the Agent Skills Open Standard (`< 380` lines) with strict progressive-disclosure routing.
- **9 Practitioner Reference Manuals (`skills/cro-content-writer/references/`):** MECLABS & Schwartz Awareness/Sophistication, CXL ResearchXL VoC/JTBD Mining, Cognitive Psychology & Ethical Persuasion, Copywriting Frameworks & CTA Microcopy, SaaS Landing & Pricing CRO, E-Commerce PDP & Checkout Friction, Paid Social & Google RSA Hooks, Lifecycle Email Sequences, and PXL A/B Testing Rigor.
- **4 Ship-Ready Templates (`skills/cro-content-writer/templates/`):** `cro-audit-report.md`, `wireframe-copy-deck.md`, `voc-extraction-matrix.md`, and `ab-test-hypothesis-card.md`.
- **Zero-Dependency Tooling (`scripts/` & `bin/`):**
  - `scripts/cro-lint.mjs`: Deterministic 0–100 copy scorer across 7 weighted CRO metrics with 105+ banned AI-slop rules, `--audience` profiles (`b2c`, `b2b`, `technical`), `--json`, and `--min-score` CI gating.
  - `scripts/validate-skill.mjs`: Frontmatter schema, line budget, internal link, eval schema, and adapter sync parity verifier.
  - `scripts/sync-adapters.mjs`: Clean sync from canonical `skills/cro-content-writer/` to `.agent/skills/cro-content-writer/`.
  - `bin/cli.mjs` & `install.sh`: Multi-agent installer supporting Claude Code, Google Antigravity, Cursor, and OpenAI Codex.
- **Multi-Agent Adapters:** Native configurations for `.claude-plugin/`, `.agent/rules/`, `.agent/workflows/` (`/cro-audit`, `/cro-rewrite`, `/cro-ab-test`), `.cursor/rules/`, `AGENTS.md`, `CLAUDE.md`, and `GEMINI.md`.
- **Evals, Examples & Unit Tests:** 8-criterion grading rubric, 10 multi-industry benchmark prompts, 3 complete Before/After teardowns verified with live `cro-lint.mjs` runs, and zero-dependency `node:test` suites.
