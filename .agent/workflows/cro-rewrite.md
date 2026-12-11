---
description: Rewrite conversion copy grounded in VoC/JTBD evidence, enforce zero AI-slop, and iterate through cro-lint.mjs until scoring >= 85/100.
---

# `/cro-rewrite` — VoC-Grounded Rewrite & Deterministic Lint Loop

Execute these steps in exact order when the user invokes `/cro-rewrite`:

1. **Lock Diagnostic Context:** Read [SKILL.md](../../skills/cro-content-writer/SKILL.md) and complete Phase 1 (Offer, ICP, Awareness Stage 1–5, Sophistication Level 1–5, Traffic Source, Primary Action + Guardrail).
2. **Extract VoC & Select Reference Playbooks:**
   - If customer reviews, call transcripts, or survey quotes are provided, read [02-voc-and-jtbd-mining.md](../../skills/cro-content-writer/references/02-voc-and-jtbd-mining.md) first and tag sticky phrases (`[PAIN]`, `[DESIRED OUTCOME]`, `[ANXIETY]`, `[AHA]`).
   - Read [04-copywriting-frameworks.md](../../skills/cro-content-writer/references/04-copywriting-frameworks.md) plus the 1 channel reference (`05`, `06`, `07`, or `08`) matching the asset.
   - For pages/PDPs, structure output using [wireframe-copy-deck.md](../../skills/cro-content-writer/templates/wireframe-copy-deck.md).
3. **Draft Zero-Slop Copy:** Enforce Rule of One, Feature -> Advantage -> Outcome (FAO) translations, bracketed `[INSERT: verified metric]` placeholders where real numbers are absent, and explicit `[PRIMARY CTA]` + `[CLICK TRIGGER]` microcopy.
4. **Run Deterministic Quality Gate Loop:**
   ```bash
   node scripts/cro-lint.mjs <draft-file> --audience <b2c|b2b|technical> --min-score 85
   ```
   - Fix every flagged AI-slop phrase, passive voice clause, pronoun imbalance, paragraph > 60 words, or generic CTA and re-run until score >= `85 / 100`.
5. **Package With 2–3 PXL A/B Hypotheses:** Conclude with concrete Control vs. Variant experiment cards from [ab-test-hypothesis-card.md](../../skills/cro-content-writer/templates/ab-test-hypothesis-card.md).
