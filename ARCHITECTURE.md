# Architecture & Engineering Design

`cro-content-writer` is engineered around three principles that solve why standard AI copywriting prompts fail in production: **Progressive Disclosure**, **Single-Source Multi-Agent Synchronization**, and **Deterministic Post-Draft Linting**.

---

## 1. Progressive Disclosure (`SKILL.md` -> `references/`)

Loading 1,500+ lines of CRO theory into an agent's system prompt upfront wastes context window tokens and dilutes attention away from the user's product facts.

- **Canonical Entrypoint (`skills/cro-content-writer/SKILL.md`):** Held strictly under **380 lines** (~140 lines actual). Contains only YAML metadata (`< 300`-char trigger description), the 6-variable Phase-1 Diagnostic Intake, the Phase-2 Reference Routing Table, Anti-Slop hygiene rules, and the Phase-5 Quality Gate.
- **Lazy On-Demand Playbooks (`references/01`–`09`):** Each playbook covers one vertical or discipline (`150+` lines each). Depending on the user's funnel stage and channel, the routing table instructs the agent to load only **1–3 matching manuals** plus the relevant template in `templates/`.

---

## 2. Single Source of Truth & Multi-Agent Sync

Different AI coding tools read skills from different conventions:

| Agent Platform | Discovery Location | Adapter Mechanism |
| :--- | :--- | :--- |
| **Claude Code** | `.claude-plugin/plugin.json` -> `skills/` | Direct pointer to canonical `skills/cro-content-writer/` |
| **Google Antigravity** | `.agent/skills/`, `.agent/rules/`, `.agent/workflows/` | Deterministic mirror via `node scripts/sync-adapters.mjs` |
| **Cursor IDE** | `.cursor/rules/cro-content-writer.mdc` | MDC rule referencing canonical skill + `cro-lint.mjs` |
| **OpenAI Codex / OpenCode / Goose** | `AGENTS.md` + `.agents/skills/` | Universal discovery spec + CLI installer (`bin/cli.mjs`) |

To eliminate drift, `scripts/validate-skill.mjs` performs a **byte-for-byte parity check** between `skills/cro-content-writer/SKILL.md` and `.agent/skills/cro-content-writer/SKILL.md` in CI.

---

## 3. Deterministic Linting Pipeline (`scripts/cro-lint.mjs`)

LLMs struggle to self-grade their own prose objectively because stochastic generation tends to excuse subtle filler words and dense syntax. `cro-lint.mjs` closes the feedback loop deterministically using pure Node.js (`>= 18`):

```text
Draft Copy (Markdown / Wireframe Deck)
   │
   ├─► Strip structural wireframe tags & blockquote testimonials (for pronoun accuracy)
   ├─► Compute Flesch-Kincaid Grade Level via deterministic English syllable counter (15 pts)
   ├─► Longest-span non-overlapping scan across 105+ banned AI-slop entries (20 pts)
   ├─► Customer-to-Brand pronoun balance excluding 1st-person CTAs (15 pts)
   ├─► Quantitative proof & [INSERT:] density vs. vague modifier penalties (20 pts)
   ├─► Passive voice & hedge-word detection (10 pts)
   ├─► Paragraph wall (> 60w), sentence length, & burstiness rhythm (10 pts)
   └─► CTA friction scan + adjacent click-trigger reassurance check (10 pts)
          │
          ▼
   Exit 0 (>= --min-score) OR Exit 1 + Line-Numbered Remediation Findings
```

---

## 4. Zero External Dependencies

Every script in `bin/`, `scripts/`, and `tests/` imports strictly from Node.js built-ins (`node:fs`, `node:path`, `node:url`, `node:os`, `node:process`, `node:readline/promises`, `node:child_process`, `node:test`, `node:assert/strict`). Zero `node_modules` supply-chain risk, instant `npx`/CLI startup, and effortless air-gapped CI execution.
