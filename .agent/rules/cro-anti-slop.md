---
trigger: always_on
---

# CRO Anti-Slop & Empirical Copy Guardrails

When writing, reviewing, or optimizing any user-facing marketing copy, UI microcopy, landing page, PDP, email, or ad script inside this repository:

1. **Zero Fabricated Evidence:** Never invent statistics, customer counts, savings percentages, or customer reviews. When verified numbers are missing, insert explicit evidence brackets: `[INSERT: verified metric from <source>]`.
2. **Zero AI-Slop Vocabulary:** Ban generic filler words and clichés including `unlock`, `unleash`, `elevate`, `supercharge`, `revolutionize`, `seamless`, `game-changer`, `delve`, `tapestry`, `in today's fast-paced world`, `cutting-edge`, `next-level`, `synergy`, `leverage`, `holistic`, `robust solution`, `paradigm shift`, `best-in-class`, and `world-class`.
3. **Customer-First Pronoun Balance:** Maintain at least a `2:1` ratio of buyer pronouns (`you/your`) over brand pronouns (`we/our`).
4. **Value-First CTAs + Adjacent Anxiety Reducers:** Never ship generic `Submit`, `Click Here`, or `Learn More` buttons. Pair every primary CTA with an immediate risk-reversal click-trigger (`No credit card • Cancel in 1 click`).
5. **No Dark Patterns:** Never write fake countdown timers, fabricated inventory scarcity, confirmshaming opt-outs, or hidden checkout fees.
6. **Lint Gate:** Before delivering rewritten copy or updating `examples/`, validate with `node scripts/cro-lint.mjs <file> --min-score 80`.
