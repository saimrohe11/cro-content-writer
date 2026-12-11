# A/B Test Experiment Hypothesis Card (PXL Spec)

**Experiment ID:** `EXP-[001]`  
**Target URL / Funnel Step:** `[e.g., /pricing or /products/merino-hoodie]`  
**Target Traffic Segment:** `[All Traffic / Paid Search / Mobile First-Time Visitors]`  
**Owner (Copy / Design / Eng):** `[Names]`  

---

## 1. Falsifiable Hypothesis Statement

- **Because** `[observed evidence: VoC frequency, heatmap scroll drop-off, session recording, or heuristic gap]`,
- **Changing** `[exact Control element / copy]`
- **To** `[exact Variant element / copy]`
- **For** `[target visitor segment]`
- **Will increase** `[Primary KPI]`
- **By** `[psychological mechanism: MECLABS clarity, anxiety reduction, or motivation match]`,
- **While holding** `[Guardrail Metric]` flat or improved.

---

## 2. Exact Copy Diff (Control vs. Variant)

| Zone | Control (`A` — Current Live) | Variant (`B` — Proposed) |
| :--- | :--- | :--- |
| **`[Element / H1]`** | `"[Exact current live text]"` | `"[Exact proposed test text]"` |
| **`[Click-Trigger / Sub]`** | `"[Exact current text or None]"` | `"[Exact proposed reassurance copy]"` |

---

## 3. CXL PXL Prioritization Score (`[Total / 11]`)

| Criterion | Score (`0 / 1 / 2`) | Justification |
| :--- | :---: | :--- |
| Above the Fold (`+1`) | `[0 or 1]` | `[Visible at 1440x900 & 375x812 without scrolling?]` |
| Noticeable Within 5 Seconds (`+2`) | `[0 or 2]` | `[Clear contrast vs. minor wording tweak?]` |
| Adds or Removes Major Element (`+2`) | `[0 or 2]` | `[Removes distraction or adds proof/reassurance?]` |
| Targets High-Weight Motivation / Anxiety (`+1`) | `[0 or 1]` | `[MECLABS m, v, or a lever?]` |
| Backed by User Research / VoC (`+2`) | `[0 or 2]` | `[Linked survey, review, or analytics observation?]` |
| High-Traffic Page (`+1`) | `[0 or 1]` | `[Top 20% site entry URL?]` |
| Ease of Implementation (`+2` `<4h`, `+1` `<1d`, `0` `>1d`) | `[0, 1, or 2]` | `[Estimated engineering + QA effort]` |

---

## 4. Measurement & Statistical Guardrails

- **Primary Metric:** `[e.g., Trial Signup Rate / Completed Checkout Rate]`
- **Secondary Metric:** `[e.g., Pricing Page Click-Through / Add-to-Cart Rate]`
- **Guardrail Metric (Do-No-Harm):** `[e.g., Trial-to-Paid SQL % / 30-Day Refund Rate <= baseline]`
- **Traffic Split & Runtime Floor:** `50% / 50% • Minimum 14 Full Days • Minimum [N] Conversions/Variant (80% Power, p < 0.05)`
- **Pre-Launch QA Checks:** `[ ] Zero FOOC flicker  [ ] Mobile 375px wrap verified  [ ] SRM check scheduled  [ ] Variant events parity checked`
