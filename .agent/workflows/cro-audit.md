---
description: Run a full empirical CRO diagnostic teardown and 0-100 copy lint audit on a landing page, pricing page, PDP, email, or ad draft.
---

# `/cro-audit` — Empirical Conversion Diagnostic Workflow

Execute these steps in exact order when the user invokes `/cro-audit`:

1. **Read Canonical Protocol:** Open [SKILL.md](../../skills/cro-content-writer/SKILL.md) and [01-conversion-science.md](../../skills/cro-content-writer/references/01-conversion-science.md).
2. **Load Matching Channel Reference & Audit Template:**
   - SaaS/Pricing -> [05-landing-and-pricing.md](../../skills/cro-content-writer/references/05-landing-and-pricing.md)
   - E-commerce/Checkout -> [06-ecommerce-and-checkout.md](../../skills/cro-content-writer/references/06-ecommerce-and-checkout.md)
   - Paid Ads -> [07-paid-ads-and-hooks.md](../../skills/cro-content-writer/references/07-paid-ads-and-hooks.md)
   - Lifecycle Email -> [08-email-and-lifecycle.md](../../skills/cro-content-writer/references/08-email-and-lifecycle.md)
   - Report structure -> [cro-audit-report.md](../../skills/cro-content-writer/templates/cro-audit-report.md)
3. **Diagnose Before Rewriting:** Lock all 6 Phase-1 variables (Offer, ICP/Pain, Schwartz Awareness 1–5, Market Sophistication 1–5, Traffic Source, Primary Conversion Action + Guardrail).
4. **Run Deterministic Baseline Lint:** Save or pipe the target copy through:
   ```bash
   node scripts/cro-lint.mjs <target-file> --audience <b2c|b2b|technical>
   ```
5. **Deliver Full Audit Report:** Populate every section of `cro-audit-report.md`, including exact MECLABS (`4m + 3v + 2(i-f) - 2a`) and LIFT scores, line-numbered AI-slop/friction defects, concrete replacement lines, and Top 3 PXL-ranked experiments.
