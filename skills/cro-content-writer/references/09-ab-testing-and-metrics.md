# 09 — A/B Testing, PXL Prioritization & Experiment Metrics

Great CRO copywriters do not claim opinions as facts—they ship **testable hypotheses** ordered by expected revenue impact and protected by statistical guardrails.

---

## 1. Copy-Testing Order of Leverage (Highest to Lowest Impact)

Do not waste limited traffic testing button colors or single synonyms before validating the macro message. Follow the **CRO Leverage Hierarchy**:

| Priority Tier | Element Under Test | Typical Conversion Leverage | When to Test First |
| :---: | :--- | :---: | :--- |
| **1 (Highest)** | **Offer, Pricing Structure & Risk Reversal** | `20%–100%+` | High bounce on pricing/cart or weak trial-to-paid conversion. |
| **2** | **Hero Value Proposition & Awareness Framing** | `15%–50%` | Above-the-fold drop-off, paid ad mismatch, low scroll depth (`< 40%`). |
| **3** | **Page Architecture / Friction Removal** | `10%–35%` | High form start-to-abandonment rate, multi-step checkout leaks. |
| **4** | **Social Proof Specificity & Placement** | `5%–20%` | Skeptical Sophistication 4–5 buyers stalling before CTA. |
| **5 (Lowest)** | **CTA Button Microcopy & Click-Triggers** | `3%–12%` | High-traffic pages where macro positioning is already validated. |

---

## 2. Empirical Hypothesis Syntax

Every A/B test proposal must follow this falsifiable causal statement—never `"Let's test a shorter headline to see what happens"`:

```text
Because [OBSERVED EVIDENCE: VoC quote, heatmap leak, analytics drop-off, or heuristic gap],
changing [EXACT CONTROL ELEMENT] to [EXACT VARIANT ELEMENT]
for [TARGET TRAFFIC SEGMENT / PAGE]
will increase [PRIMARY KPI]
by [PSYCHOLOGICAL MECHANISM: e.g., clarifying value prop / reducing billing anxiety],
while holding [GUARDRAIL METRIC] flat or improved.
```

### Example Hypothesis
> *Because* 42% of exit-poll responses on `/pricing` cite `"unclear what happens if our usage spikes"`,
> *changing* the pricing FAQ placement from the bottom footer to an explicit 3-bullet `"Zero Overage Surprise"` callout directly beneath the Growth CTA
> *for* high-intent paid search visitors on `/pricing`
> *will increase* Trial-Start Conversion Rate
> *by* neutralizing hidden-cost billing anxiety (`MECLABS -2a`) at the point of decision,
> *while holding* 30-day chargeback/cancellation rate <= baseline (`<= 3.2%`).

---

## 3. CXL PXL Prioritization Framework

Replace subjective `ICE` gut scores with CXL's objective binary/tiered **PXL Scoring Rubric** (`Max = 11 pts`):

| Criterion | Scoring Rule | Points | Why It Matters |
| :--- | :--- | :---: | :--- |
| **Above the Fold?** | Visible immediately without scrolling? | `+1` | 100% of page visitors see ATF changes; only ~25% see footer edits. |
| **Noticeable in 5 Seconds?** | Immediately obvious change vs. subtle tweak? | `+2` (`0` if subtle) | Micro-tweaks rarely clear Minimum Detectable Effect (MDE) on normal traffic. |
| **Adding or Removing Element?** | Removes distraction or adds missing proof/clarity? | `+2` | Structural clarity outperforms cosmetic font/color shifts. |
| **Designed to Increase Motivation/Cut Anxiety?** | Targets high-weight MECLABS lever (`m`, `v`, `a`)? | `+1` | Aligns test with empirical conversion psychology. |
| **Backed by User Research / VoC?** | Supported by session recordings, surveys, or reviews? | `+2` | Grounded insights win ~2x more often than team brainstorms. |
| **Runs on High-Traffic Entry Page?** | Top 20% landing/checkout URL by weekly sessions? | `+1` | Reaches statistical power faster without 4-month waits. |
| **Ease of Implementation** | `< 4 hours` dev/CMS time (`+2`), `< 1 day` (`+1`), `> 1 day` (`0`). | `+2` / `+1` / `0` | Maximizes experiment velocity per engineering sprint. |

---

## 4. Statistical Rigor: Sample Size, MDE & Guardrails

### Never Peek Early or Run Underpowered Tests
1. **Minimum Detectable Effect (MDE):** If a page gets `1,500 visitors/month` at `3%` conversion (`45 conversions/mo`), testing a 1-word CTA swap expecting a `+5%` relative lift (`3.0% -> 3.15%`) requires **months** of traffic. Either test a **bold Offer/Value Prop swing** (`MDE >= 20–30%`) or ship directly via heuristic validation and monitor before/after cohorts.
2. **Full Business Cycles:** Run every A/B test for **at least 7–14 full days** (1–2 complete weekly cycles) to account for weekday vs. weekend B2B/B2C intent shifts—even if early significance crosses `95%`.
3. **Sample Ratio Mismatch (SRM):** Always verify traffic splits match expected allocation (e.g., `50.0% / 50.0%` within chi-square tolerance). If one variant gets `53%` vs. `47%`, instrumentation or flicker broke the test—discard results.

### Primary vs. Secondary vs. Guardrail Metrics
Never optimize top-of-funnel clicks while destroying downstream revenue:

| Test Surface | Primary KPI | Secondary KPI | Mandatory Guardrail Metric |
| :--- | :--- | :--- | :--- |
| **Paid Ad Hook** | Thumbstop / CTR + Cost per LP View | LP Bounce Rate | Downstream Cost-per-Qualified-Lead (`CPA`) |
| **SaaS Hero / LP** | Trial Signup / Demo Request Rate | Pricing Page Click-Through | Trial-to-Paid (`SQL`) Conversion Rate |
| **Pricing Page** | Checkout Initiation / Plan Selection | Annual Plan Mix (`%`) | 30-Day Refund / Churn Rate & ARPU |
| **E-Commerce PDP** | Add-to-Cart (`ATC`) & Checkout Complete | Revenue Per Visitor (`RPV`) | Return Rate & Gross Margin per Order |
| **Lifecycle Email** | Click-to-Conversion Rate | Reply Rate / Unsubscribe Rate | Spam Complaint Rate (`< 0.1%`) |


---

## 5. Pre-Launch QA Checklist & Post-Test Decision Matrix

### Pre-Launch Experiment Verification (Before Turning Traffic On)
1. **Flicker Check:** Does the variant flash original control copy for 300ms before swapping (FOOC)? Server-side or synchronous anti-flicker snippet verified.
2. **Mobile & Desktop Viewport Parity:** Does the new hero headline or CTA wrap awkwardly on a `375px` iPhone viewport, pushing the CTA below the fold?
3. **Event Firing Parity:** Do both Control (`A`) and Variant (`B`) fire identical downstream conversion events and revenue tracking?
4. **Minimum Runtime Set:** Calendar lock for `14 days` (or required sample size calculated at `80% statistical power`, `95% confidence` two-tailed, whichever comes **last**).

### Post-Test Result Decision Matrix

| Primary KPI Result | Guardrail Metric Result | Action to Take | Next Hypothesis Iteration |
| :--- | :--- | :--- | :--- |
| **Significant Win (`p < 0.05`)** | Flat or Improved | **Ship Variant (`100%`)** immediately. Document VoC insight in team playbook. | Test next highest leverage element (e.g., move winning hero claim into paid ads for message match). |
| **Significant Win (`p < 0.05`)** | **Degraded** (e.g., higher refunds / lower SQL %) | **DO NOT SHIP.** Variant acted as misleading clickbait (`false-positive optimization`). | Retain clarity element, add explicit qualifying copy (`Pratfall`), and re-test. |
| **Flat / Inconclusive** | Flat | **Do not declare a failure—diagnose MDE.** Was the copy swing too subtle (`5-word tweak`), or was traffic mismatched? | Double down on a bolder Offer, Mechanism, or Awareness-Stage swing (`Tier 1–2 Leverage`). |
| **Significant Loss (`p < 0.05`)** | Flat or Degraded | **Keep Control**, archive learning cleanly (`Why did buyers reject this framing?`). | Inspect session recordings/exit polls on Variant B to identify newly introduced anxiety (`-2a`). |

---

## 6. Copy Experiment Backlog Prioritization Example (PXL Scored)

| Experiment Idea | ATF (`+1`) | 5s Notice (`+2`) | Add/Rem (`+2`) | Motivation/Anx (`+1`) | Research (`+2`) | High-Traffic (`+1`) | Ease (`+2`) | **Total PXL** |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Replace vague H1 with VoC outcome + mechanism + remove nav links | `1` | `2` | `2` | `1` | `2` | `1` | `2` | **`11 / 11`** |
| Add "Zero Overage + 1-Click Cancel" box directly below Pricing CTA | `0` | `2` | `2` | `1` | `2` | `1` | `2` | **`10 / 11`** |
| Swap 4-star G2 snippet next to ATC for sizing-specific customer quote | `1` | `0` | `2` | `1` | `2` | `1` | `2` | **`9 / 11`** |
| Change button color from Indigo to Emerald Green | `1` | `0` | `0` | `0` | `0` | `1` | `2` | **`4 / 11`** *(Deprioritize)* |


---

## 7. Copy Velocity Cadence & Program Governance (Scaling Testing Without Chaos)

High-performing growth teams run **structured learning loops**, not disconnected random splits:

### Weekly / Monthly Experiment Operating Rhythm
1. **Diagnose (Week 1):** Review funnel drop-off analytics + 20 session replays + 10 recent exit polls/support chats to isolate the single highest-leak URL (`MECLABS 4m/3v/-2a`).
2. **Score & Spec (Week 1):** Draft 3 competing copy hypotheses in `ab-test-hypothesis-card.md`, score via PXL (`0–11`), and run all variant drafts through `node scripts/cro-lint.mjs` requiring `>= 80/100` before QA.
3. **Ship & Guard (Weeks 2–3):** Launch clean `50/50` split with pre-checked SRM, anti-flicker, mobile `375px` layout, and downstream SQL/refund guardrails.
4. **Archive & Compound (Week 4):** Whether a test wins, ties, or loses, log the verified **buyer insight** into your central VoC knowledge base so winning messages immediately propagate into Meta ads, email onboarding, and sales decks.

### When NOT to A/B Test (Ship Directly Instead)
Avoid wasting 6 weeks of split-test traffic on obvious defect repairs (**"Just Fix It" rule**):
- Broken mobile forms, unreadable light-gray contrast, hidden shipping fees, or blatant broken links.
- Removing obvious AI-slop clichés (`"unlock"`, `"seamless"`) and fixing grammatical confusion.
- Pages receiving under `30 conversions/month` per variant—instead, ship the ResearchXL + `cro-lint.mjs`-verified overhaul cleanly and monitor 30-day before/after cohort lift.


---

## 8. Sample Size Quick-Reference Table (Baseline vs. MDE)

Use this empirical planning table (95% confidence two-tailed, 80% statistical power) to decide whether a page has enough traffic to A/B test a subtle vs. bold copy swing:

| Baseline Conversion Rate | Required Visitors **Per Variant** for `20%` Relative Lift | Required Visitors **Per Variant** for `10%` Relative Lift | Required Visitors **Per Variant** for `5%` Relative Lift |
| :---: | :---: | :---: | :---: |
| **`1.0%`** | `~39,000` | `~156,000` | `~625,000` |
| **`2.5%`** | `~15,400` | `~61,500` | `~246,000` |
| **`5.0%`** | `~7,500` | `~30,000` | `~120,000` |
| **`10.0%`** | `~3,500` | `~14,000` | `~56,000` |
| **`20.0%`** | `~1,500` | `~6,000` | `~24,000` |

### Key Tactical Takeaway for Low-to-Medium Traffic Sites
If your landing page converts at `2.5%` and receives `3,000 visitors/month` (`1,500 per variant`), a `10%` copy tweak requires **41 months** to test reliably. Instead, stack multiple ResearchXL improvements (Hero H1 + VoC Proof + Friction Removal + Risk-Reversal CTA) into one **bold composite redesign (`30%–50%+ MDE`)** or validate via qualitative 5-second tests and pre/post cohort tracking.

---

## 9. Copy Experiment Documentation Card Checklist

Before closing any finished test, record these 5 permanent artifacts so institutional knowledge compounds:
- [ ] **Control & Variant Screenshots (Desktop + Mobile)** stored permanently.
- [ ] **Exact `cro-lint.mjs` Scores** logged for both Control and Variant copy.
- [ ] **Sample Size, Runtime Days, SRM Chi-Square Check & Confidence Interval** documented.
- [ ] **Downstream Guardrail Impact** (`SQL %`, `Refund Rate`, `RPV`) verified—never celebrate raw CTR alone.
- [ ] **Next Sequenced Iteration** queued into the PXL backlog.
