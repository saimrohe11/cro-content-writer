# 02 — Voice-of-Customer (VoC) & Jobs-To-Be-Done (JTBD) Mining

High-converting copy is **assembled from customer evidence, not invented in a vacuum**. When you extract exact phrasing from real buyers, you bypass cognitive skepticism because the prospect reads their own internal monologue back on the page.

This manual operationalizes **CXL's ResearchXL** qualitative protocol and the **JTBD Four Forces of Progress**.

---

## 1. The JTBD Four Forces of Progress

Buyers never purchase software or physical goods in a vacuum—they "hire" a product to switch from a painful current state to a better future state. Conversion happens only when **(Push + Pull) > (Anxiety + Habit)**.

```text
   DRIVING FORCES (+)                         RESTRAINING FORCES (-)
┌───────────────────────────┐              ┌───────────────────────────┐
│ 1. PUSH OF CURRENT PAIN   │              │ 3. ANXIETY OF NEW SOLUTION│
│ "Our reports take 6 hrs   │              │ "Will migrating break our │
│  every Monday morning."   │              │  live Stripe webhooks?"   │
└─────────────┬─────────────┘              └─────────────┬─────────────┘
              │                                          │
              ▼                                          ▼
         [ CONVERSION ] ◄─── Switch Happens When (+) > (-) ───
              ▲                                          ▲
              │                                          │
┌─────────────┴─────────────┐              ┌─────────────┴─────────────┐
│ 2. PULL OF NEW SOLUTION   │              │ 4. HABIT OF STATUS QUO    │
│ "Automated Slack digest   │              │ "At least our messy Excel │
│  at 8 AM with zero CSVs." │              │  sheet already works."    │
└───────────────────────────┘              └───────────────────────────┘
```

### How Each Force Maps to Page Copy
| JTBD Force | Where It Belongs on the Page | Copy Objective |
| :--- | :--- | :--- |
| **Push (Pain)** | Hero Subhead / Agitation Section | Name the exact triggering event ("the straw that broke the camel's back") using raw customer verbs. |
| **Pull (Desired Outcome)** | H1 Value Proposition / Benefit Bullets | Describe the *life or workflow* after switching, not the tool's internal UI buttons. |
| **Anxiety (Risk/Fear)** | Click-Triggers, Guarantee Box, Objection FAQ | Acknowledge technical, financial, and career risk explicitly and prove mitigation. |
| **Habit (Inertia)** | Comparison Chart, Migration Proof, Onboarding Steps | Show why staying on spreadsheets/incumbents silently costs more—and prove switching takes minutes, not months. |

---

## 2. CXL ResearchXL Message-Mining Sources (Ranked by Signal Purity)

When user-supplied VoC data is available—or when instructing a team what to collect—prioritize sources by unfiltered honesty:

| Priority | Source | What Signal It Captures Best |
| :---: | :--- | :--- |
| **1** | **Post-Purchase / Cancellation Surveys** | Exact switching trigger (`"What almost stopped you from buying?"`) and unmet expectations. |
| **2** | **Sales Call & Demo Transcripts (Gong/Chorus)** | Verbatim buyer objections, budget pushback, and competitor comparisons in real time. |
| **3** | **3-Star & 4-Star Reviews (G2, Capterra, Amazon, Trustpilot)** | The goldmine: buyers who *like* the category enough to purchase, yet candidly expose hidden flaws, competitor disappointments, and trade-offs. (5-star reviews are often superficial; 1-star reviews are often shipping outliers). |
| **4** | **5-Star Reviews of Competitors (Sorted by "Most Helpful")** | Reveals what the market loves *and* what gaps you can steal positioning from. |
| **5** | **Reddit, Slack Communities, & Support Tickets** | Uncensored peer-to-peer slang, recurring error nightmares, and true emotional frustration (`"I'm ready to throw my laptop out the window over X"`). |

---

## 3. Sticky Phrase Extraction Rules

Never paraphrase emotional VoC language into polite corporate prose. Preserve **"Sticky Phrases"**—unexpected metaphors, visceral verbs, and hyperspecific details—verbatim.

### What to Tag During Mining
Extract every qualifying snippet into one of **5 Canonical VoC Tags**:

1. **`[PAIN / TRIGGER]`** — The breaking point or daily friction.
   - *Corporate Rewrite (Wrong):* `"Inefficient manual invoicing processes."`
   - *Sticky VoC Phrase (Keep):* `"Chasing unpaid clients on Friday nights while guessing my cash flow."`
2. **`[DESIRED OUTCOME]`** — What success looks or feels like emotionally and quantitatively.
   - *Corporate Rewrite (Wrong):* `"Enhanced operational visibility."`
   - *Sticky VoC Phrase (Keep):* `"Open Slack at 9 AM and know our exact net margin without touching a spreadsheet."`
3. **`[ANXIETY / OBJECTION]`** — Skepticism, switching fear, or hidden dealbreakers.
   - *Sticky VoC Phrase (Keep):* `"Last time we tried an ERP, implementation took 5 months and half the warehouse stopped using it."`
4. **`[VALUE / AHA MOMENT]`** — The moment the customer realized the product actually worked.
   - *Sticky VoC Phrase (Keep):* `"It flagged a duplicate $4,200 vendor charge in the first 10 minutes—paid for the whole year."`
5. **`[BUYER LEXICON]`** — Exact nouns, acronyms, and slang the buyer uses (vs. internal company jargon).
   - If customers say `"client handoff"` and your team says `"orchestrated workspace provisioning,"` use **`"client handoff"`** in every H1 and H2.

---

## 4. Before & After: Turning Raw VoC Into Hero Copy

### Raw Review Input (From G2 / Support Tickets)
> *"We tried three security compliance tools before this. Every single one claimed 'automated audits,' then dumped a 180-row spreadsheet of manual tasks on our DevOps lead two weeks before our enterprise renewal. Yours actually pulled AWS CloudTrail and Okta proofs automatically—we passed SOC 2 Type II in 19 days without slowing down sprint velocity."*

### Extraction Breakdown
- **Push:** Fake "automation" tools still dumping 180-row manual spreadsheets onto engineers right before enterprise renewals.
- **Buyer Lexicon:** `AWS CloudTrail`, `Okta proofs`, `SOC 2 Type II`, `sprint velocity`.
- **Anxiety:** Hidden manual labor disguised as automation; stalling product engineering sprints.
- **Aha / Pull:** Continuous real proof collection; `19 days` without breaking sprints.

### Resulting Copy Translation
- **H1:** `Pass SOC 2 Type II Without Dumping a 180-Task Spreadsheet on Your Engineers.`
- **Subhead:** `Connect AWS, Okta, and GitHub in 10 minutes. Continuous evidence collection runs in the background so your DevOps team ships product—while you close enterprise deals on schedule.`
- **Click-Trigger:** `Live read-only IAM scan • Zero production write access`

Notice zero AI buzzwords (`seamless`, `unleash`, `robust`), 100% grounded in authentic buyer pain and concrete operational mechanics.

---

## 5. Handling Missing VoC Data (Anti-Hallucination Protocol)

When the user provides **no customer interviews, reviews, or transcripts**:
1. **Do NOT fabricate fake quotes or invent exact survey percentages.**
2. **Hypothesize from Domain Mechanics:** Infer likely JTBD Push, Anxiety, and Habit forces based on the ICP's workflow and category competitors, and explicitly label them as `Inferred Hypotheses (Unvalidated by VoC)`.
3. **Provide 3 Targeted Discovery Questions** the user can send to 5 recent customers (e.g., *"What happened the day you decided you couldn't put up with your old process anymore?"* and *"What almost stopped you from signing up?"*) alongside [voc-extraction-matrix.md](../templates/voc-extraction-matrix.md).


---

## 6. Structured Interview & Survey Question Bank (Exact Scripts)

When gathering fresh VoC before a major rewrite, deploy these **5 high-signal questions** (based on Bob Moesta's JTBD Switch Interview & Sean Ellis / Peep Laja open-ended surveys). Never ask hypothetical future questions (`"Would you pay $50 for X?"` yields garbage data); always ask about **past concrete behavior**.

| Target Signal | Exact Question to Ask Real Customers | What to Extract From Answers |
| :--- | :--- | :--- |
| **Trigger Event (Push)** | `"Think back to the exact day you decided to look for a solution like ours—what happened that week that made staying on the old way unbearable?"` | Exact situational triggers to mirror in Cold Ads & Hero Subheads. |
| **Status Quo Workaround (Habit)** | `"Before finding us, what messy spreadsheet, agency, or competitor tool were you stitching together to get this done?"` | Exact words for your `"Old Way vs. New Way"` comparison section. |
| **Hesitation / Near-Abandon (Anxiety)** | `"What was the #1 thing that almost stopped you from signing up or buying during your evaluation?"` | Exact click-trigger reassurance bullets to place beside every CTA. |
| **Differentiator (Pull)** | `"After trying us, what was the single capability that made you realize 'okay, this is actually worth paying for'?"` | Core Value Proposition proof points & onboarding Aha-Moment focus. |
| **Outcome Metric (ROI)** | `"If a peer in your exact role asked what changed in your workflow after 30 days, what specific number or time change would you cite?"` | Real quantifiable case-study hooks (never invent if missing). |

---

## 7. Multi-Source VoC Synthesis Workflow (Turning 100 Reviews Into Copy)

Follow this deterministic 4-step synthesis loop so you don't cherry-pick outlier opinions:

1. **Collect 50–100 Verbatim Snippets:** Pull from 3-star/4-star G2/Amazon reviews, lost-deal CRM notes, and live support chat logs.
2. **Tag by JTBD Force + Awareness:** Assign every line one primary tag (`[PAIN]`, `[DESIRED OUTCOME]`, `[ANXIETY]`, `[AHA MOMENT]`, `[BUYER LEXICON]`).
3. **Frequency Count & Intensity Score:** Tally how many independent buyers repeat the same underlying issue. Weight **recurring specific pain** (mentioned by >= 20% of respondents) far higher than one clever outlier metaphor.
4. **Map Top 3 Frequency Clusters to Page Architecture:**
   - **Rank #1 Pain Cluster** -> Hero Headline (`H1`) + Section 2 Agitation.
   - **Rank #1 Aha Moment** -> Hero Subheadline + Mechanism Section (`How It Works`).
   - **Rank #1–#3 Anxiety Clusters** -> Click-Trigger beneath CTA + Pricing Guarantee + Top 3 FAQs.

---

## 8. Bad vs. Good: VoC Grounding Across Channels

### Example 1 — D2C Ergonomic Office Chair (Amazon 3-Star Competitor Mining)
- **Raw Mining Pattern (37% of 3-star reviews on rival chairs):** *"Mesh seat sagged after 4 months and the lumbar bar digs straight into your lower ribs unless you're 6'2"."*
- **Bad Generic Copy:** *"Ergonomic perfection designed for all-day comfort and superior posture support."*
- **Good VoC-Grounded Copy:** *"Zero-Sag High-Tension Elastomer Seat + 4-Inch Height-Adjustable Lumbar (Built for 5'2\" to 6'4\" Frames—No Hard Plastic Bar Digging Into Your Ribs)."*

### Example 2 — B2B Compliance SaaS (Lost-Deal Transcript Mining)
- **Raw Mining Pattern (Sales Call Objection):** *"Our security lead vetoed the last vendor because they demanded admin write permissions to our production Kubernetes cluster."*
- **Bad Generic Copy:** *"Enterprise-grade security you can trust."*
- **Good VoC-Grounded Copy:** *"Strict Read-Only IAM Permissions—Zero Write Access to Production Clusters. Inspect our exact 14-line Terraform policy before your free trial starts."*


### Example 3 — SaaS Churn Rescue (Post-Cancellation Exit Survey Mining)
- **Raw Exit Survey Cluster (41% of churned SMB accounts):** *"Great features, but nobody on my ops team had 3 days to learn how to set up custom webhooks."*
- **Bad Generic Copy:** *"Easy onboarding for growing businesses."*
- **Good VoC-Grounded Copy:** *"Go Live With Pre-Built Shopify, Stripe & HubSpot Recipes in 90 Seconds—Zero Custom Webhooks or Dev Tickets Required."*
