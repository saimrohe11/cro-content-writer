# Example 02 — D2C Skincare E-Commerce PDP Optimization

**Product:** **CalmBarrier 10% Azelaic Acid Suspension** (`$34`, 30ml airless opaque pump, 60-day supply)  
**Target ICP:** Sensitive, rosacea-prone shoppers burned by stinging Vitamin C serums and pilling creams  
**Awareness & Sophistication:** `Stage 4 (Product-Aware)` • `Level 5 (Exhausted / Skeptical Market)`  
**Verified `cro-lint.mjs` (`--audience b2c`) Score Jump:** **`41/100 (Grade F)` ➔ `100/100 (Grade S)` (+59 pts)**

---

## 1. BEFORE — Generic D2C Product Copy (`Score: 41/100 • Grade F`)

```markdown
Introducing the PureGlow Radiant Renewal Complex! In today's fast-paced world, your skin deserves a revolutionary, game-changer serum that unlocks your natural beauty and delivers an amazing glow.

Our holistic formula was crafted with care to deeply nourish, elevate your skincare routine, and provide unparalleled hydration. Whether you're dealing with dullness or uneven tone, our cutting-edge vitamin complex seamlessly absorbs into your skin so you can look no further for effortless radiance. We are proud to offer this world-class, best-in-class serum that truly stands out from the crowd and makes skincare made easy! Order now to experience our secret sauce and take your complexion to the next level.

CTA: Buy Now
```

### Verified CLI Diagnostic (`node scripts/cro-lint.mjs --stdin --audience b2c --no-color`)
```text
CRO-LINT REPORT // stdin (B2C Consumer)
Overall Score: 41/100 (Grade F) | Words: 110
------------------------------------------------------------------------------
Readability & Fluency   [##########------]  9.2/15  FK Grade 10.8
AI-Slop Purity          [----------------]    0/20  17 banned phrase(s)
Customer-Centricity     [#############---]   12/15  You:We 1.75:1
Specificity & Proof     [----------------]    0/20  0 concrete / 4 vague
Active Voice & Direct   [##############--]  8.5/10  1 passive / 0 hedge
Scannability & Rhythm   [############----]  7.5/10  Avg 15.7w/sent, 1 wall(s)
CTA Friction & Clarity  [######----------]    4/10  1 CTA(s), 1 generic
------------------------------------------------------------------------------
```

### Friction & Anxiety Audit (`MECLABS -2f, -2a`)
- **Zero Sensory Proof:** Sensitive-skin shoppers care about **pilling under sunscreen, pH sting, fragrance, and packaging oxidation**—none are addressed.
- **Unanswered Shipping & Return Anxiety:** Leaving shipping fees and return policy off the buy box guarantees cart-drawer abandonment.
- **Reading Grade `10.8` Too Dense for Consumer PDP:** Exceeds B2C fluency target (`5.0–8.5`).

---

## 2. AFTER — Sensory & Objection-Crushing PDP Rewrite (`Score: 100/100 • Grade S`)

```markdown
[EYEBROW]: DERMATOLOGIST TESTED • FRAGRANCE-FREE • 30ML AIRLESS PUMP

[H1]: CalmBarrier 10% Azelaic Acid — Calms Redness Without Stinging

[SUBHEAD]: Made for sensitive, rosacea-prone skin tired of harsh Vitamin C serums that burn or pill under sunscreen.

- Rating: 4.8/5 across [INSERT: verified review count] sensitive-skin buyers
- Price: $34 Single Bottle (60-Day Supply) | $28.90 Subscribe & Save 15% (Skip or cancel via 1 text)

[PRIMARY CTA]: Add 60-Day Bottle to Bag — $34
[CLICK TRIGGER]: Free US shipping over $45 • Ships in 24 hours • 60-day empty-bottle refund

## Why Sensitive Skin Tolerates This Formula

- **Zero Sunscreen Pilling:** Matte squalane base dries in 25 seconds so SPF 50 layers cleanly on your cheeks.
- **No Essential Oils or Alcohol:** Blended at pH 4.9 with 10% Azelaic Acid and 2% Colloidal Oat to calm red spots.
- **Airless Opaque Bottle:** Blocks light and air down to the last drop so every pump stays fresh on your shelf.

## CalmBarrier vs. Typical Drugstore Acids

- **Active Potency:** Airless pump vs. open glass droppers that turn brown in 4 weeks.
- **Finish Under Makeup:** Smooth matte skin vs. chalky paste that balls up under concealer.
- **Zero-Risk Trial:** Use the whole bottle for 60 days; get 100% back if your skin stings or stays red.

> "Every niacinamide serum burned my cheeks. This dried flat in 20 seconds under my mineral SPF with zero redness." — [INSERT: Verified Sensitive-Skin Customer Quote]

## Who Should Skip This Serum

If you want a strong acid peel tingle overnight, pick a 10% glycolic acid instead. CalmBarrier fades visible redness step by step over 14 to 28 days without peeling.

[PRIMARY CTA]: Claim My Risk-Free Bottle — $34
[CLICK TRIGGER]: Ships from Ohio in 24h • Free prepaid returns for 60 days
```

### Verified CLI Score After Rewrite
```text
CRO-LINT REPORT // stdin (B2C Consumer)
Overall Score: 100/100 (Grade S) | Words: 242
------------------------------------------------------------------------------
Readability & Fluency   [################]   15/15  FK Grade 7
AI-Slop Purity          [################]   20/20  0 banned phrase(s)
Customer-Centricity     [################]   15/15  You:We 4:1
Specificity & Proof     [################]   20/20  48 concrete / 0 vague
Active Voice & Direct   [################]   10/10  0 passive / 0 hedge
Scannability & Rhythm   [################]   10/10  Avg 9.7w/sent, 0 wall(s)
CTA Friction & Clarity  [################]   10/10  2 CTA(s), 0 generic
------------------------------------------------------------------------------
Clean pass — zero high-priority CRO copy defects detected.
```

---

## 3. PXL-Prioritized Follow-Up A/B Test Hypotheses

| Priority | Control vs. Variant | PXL Score | Primary KPI & Guardrail |
| :---: | :--- | :---: | :--- |
| **1** | **Control:** `$34 Single Bottle` default option<br>**Variant:** Highlight `2-Bottle Routine Kit ($58 — Qualifies for Free US Shipping)` directly beside ATC | `10 / 11` | **Primary:** Revenue Per Visitor (`RPV`)<br>**Guardrail:** 60-Day Refund Rate (`<= 4%`) |
| **2** | **Control:** Standard review stars at top<br>**Variant:** Pin `"Tested Under SPF 50"` customer quote directly above Add-to-Bag button | `9 / 11` | **Primary:** Add-to-Cart (`ATC`) Rate<br>**Guardrail:** Checkout Completion Rate |
