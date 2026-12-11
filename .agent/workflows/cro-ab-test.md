---
description: Generate 5 PXL-prioritized, falsifiable A/B test hypotheses with exact Control vs. Variant copy and guardrail metrics.
---

# `/cro-ab-test` — PXL Experiment & Hypothesis Generator Workflow

Execute these steps in exact order when the user invokes `/cro-ab-test`:

1. **Load Experimentation Standards:** Read [09-ab-testing-and-metrics.md](../../skills/cro-content-writer/references/09-ab-testing-and-metrics.md) and [ab-test-hypothesis-card.md](../../skills/cro-content-writer/templates/ab-test-hypothesis-card.md).
2. **Identify Highest-Leverage Bottlenecks:** Prioritize Offer/Pricing, Hero Value Proposition, Page Friction, and Social Proof Placement before micro-tweaks (`button color`).
3. **Draft 5 Falsifiable Hypotheses:** Use strict causal grammar (`Because [evidence], changing [Control] to [Variant] for [segment] will increase [Primary KPI] by [mechanism], while holding [Guardrail] flat or improved`).
4. **Score Every Hypothesis Using CXL PXL (`0–11`):** Evaluate Above-the-Fold, 5-Second Noticeability, Add/Remove Element, Motivation/Anxiety lever, Research Backing, High-Traffic Page, and Ease of Implementation. Rank top-to-bottom.
5. **Supply Exact Variant Copy & Lint Check:** Write production-ready Control vs. Variant copy blocks verified against `node scripts/cro-lint.mjs`, plus MDE runtime/sample-size guidance and do-no-harm guardrail metrics.
